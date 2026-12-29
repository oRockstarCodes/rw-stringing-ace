// The one door to the data. In production it is Supabase; on your own computer, with no
// Supabase keys set, it is a demo database running in the browser with made-up data.

export type Row = Record<string, unknown>;

export interface Query {
  eq?: Row;
  gte?: [string, string];
  lt?: [string, string];
  order?: [string, "asc" | "desc"];
  limit?: number;
}

export interface Db {
  list<T>(table: string, query?: Query): Promise<T[]>;
  insert(table: string, row: Row): Promise<void>;
  update(table: string, match: Row, patch: Row): Promise<void>;
  remove(table: string, match: Row): Promise<void>;
  rpc<T>(fn: string, args?: Row): Promise<T>;
  /** The signed-in user's id, now and whenever it changes. */
  watchUser(onChange: (userId: string | null) => void): () => void;
  signIn(email: string, password: string): Promise<void>;
  signOut(): Promise<void>;
  setPassword(password: string): Promise<void>;
  /** Demo only: the made-up accounts you can switch between. */
  demoUsers?: { id: string; label: string }[];
}

const url = import.meta.env.VITE_AP_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_AP_SUPABASE_ANON_KEY as string | undefined;
const hasKeys = Boolean(url && key);

/** False on a production build with no keys: the form and dashboard are then switched off. */
export const dbAvailable = hasKeys || import.meta.env.DEV;

let loading: Promise<Db> | null = null;

export function getDb(): Promise<Db> {
  loading ??= (async () => {
    if (hasKeys) return (await import("./supabaseDb")).createSupabaseDb(url!, key!);
    // this branch is removed from production builds, and the demo database with it
    if (import.meta.env.DEV) return (await import("./demoDb")).createDemoDb();
    throw new Error("The database is not set up yet.");
  })();
  return loading;
}
