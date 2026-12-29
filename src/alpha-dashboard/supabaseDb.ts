import { createClient } from "@supabase/supabase-js";
import type { Db, Query, Row } from "./db";

export function createSupabaseDb(url: string, key: string): Db {
  // its own storage key, so it never mixes with the stringing CRM's session
  const client = createClient(url, key, { auth: { storageKey: "alpha-prep-auth" } });
  const fail = (error: { message: string } | null) => {
    if (error) throw new Error(error.message);
  };
  return {
    async list<T>(table: string, q: Query = {}) {
      let query = client.from(table).select("*");
      for (const [column, value] of Object.entries(q.eq ?? {})) query = query.eq(column, value as string);
      if (q.gte) query = query.gte(q.gte[0], q.gte[1]);
      if (q.lt) query = query.lt(q.lt[0], q.lt[1]);
      if (q.order) query = query.order(q.order[0], { ascending: q.order[1] === "asc" });
      if (q.limit) query = query.limit(q.limit);
      const { data, error } = await query;
      fail(error);
      return (data ?? []) as T[];
    },
    async insert(table: string, row: Row) {
      // no .select(): visitors may send an inquiry but may not read it back
      fail((await client.from(table).insert(row)).error);
    },
    async update(table: string, match: Row, patch: Row) {
      const { data, error } = await client.from(table).update(patch).match(match).select();
      fail(error);
      if (!data?.length) throw new Error("Nothing was changed. You may not have permission.");
    },
    async remove(table: string, match: Row) {
      const { data, error } = await client.from(table).delete().match(match).select();
      fail(error);
      if (!data?.length) throw new Error("Nothing was deleted. You may not have permission.");
    },
    async rpc<T>(fn: string, args: Row = {}) {
      const { data, error } = await client.rpc(fn, args);
      fail(error);
      return data as T;
    },
    watchUser(onChange) {
      const { data } = client.auth.onAuthStateChange((_event, session) => {
        // Supabase warns against calling it again from inside this callback, so step out first
        setTimeout(() => onChange(session?.user.id ?? null), 0);
      });
      return () => data.subscription.unsubscribe();
    },
    async signIn(email, password) {
      fail((await client.auth.signInWithPassword({ email, password })).error);
    },
    async signOut() {
      fail((await client.auth.signOut()).error);
    },
    async setPassword(password) {
      fail((await client.auth.updateUser({ password })).error);
    },
  };
}
