import { useState, type FormEvent } from "react";
import { courseGroups } from "@/data/alpha-prep";
import { getDb } from "@/alpha-dashboard/db";

const InquiryForm = () => {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    // a field people never see; only bots fill it in
    if (data.get("website")) return setState("sent");
    const text = (name: string) => String(data.get(name) ?? "").trim() || null;
    setState("sending");
    try {
      await (await getDb()).insert("inquiries", {
        parent_name: text("parent_name"),
        email: text("email"),
        phone: text("phone"),
        student_name: text("student_name"),
        grade: text("grade"),
        courses: data.getAll("courses").map(String),
        message: text("message"),
        consent: data.get("consent") === "on",
      });
      setState("sent");
    } catch {
      setState("failed");
    }
  };

  if (state === "sent")
    return (
      <p className="alpha-sent" role="status">
        Thanks, your request was sent.
      </p>
    );

  return (
    <form className="alpha-form" onSubmit={submit}>
      <label>
        Parent or guardian name
        <input name="parent_name" required maxLength={120} autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required minLength={5} maxLength={200} autoComplete="email" />
      </label>
      <label>
        Phone (optional)
        <input name="phone" type="tel" maxLength={40} autoComplete="tel" />
      </label>
      <label>
        Student's first name
        <input name="student_name" maxLength={120} />
      </label>
      <label>
        Grade
        <select name="grade" defaultValue="">
          <option value="">Choose a grade</option>
          {["9", "10", "11", "12", "Other"].map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>
      </label>
      <fieldset className="alpha-wide">
        <legend>Courses</legend>
        {courseGroups
          .flatMap((g) => g.courses)
          .map((c) => (
            <label key={c.code} className="alpha-check">
              <input type="checkbox" name="courses" value={c.code} />
              {c.name}
            </label>
          ))}
      </fieldset>
      <label className="alpha-wide">
        What would you like help with? (optional)
        <textarea name="message" rows={4} maxLength={2000} />
      </label>
      <input name="website" className="alpha-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="alpha-check alpha-wide">
        <input type="checkbox" name="consent" required />
        I am the student's parent or guardian, or I am 18 or older, and Alpha Prep may use these details to
        contact me about tutoring.
      </label>
      <div className="alpha-wide">
        <button type="submit" className="alpha-button" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Send request"}
        </button>
        {state === "failed" && (
          <p role="alert" className="alpha-error">
            That did not send. Please email us instead.
          </p>
        )}
      </div>
    </form>
  );
};

export default InquiryForm;
