// A month grid of lessons. Choosing a day shows its lessons underneath (in Lessons.tsx).
import { day, onDate, today, type Lesson } from "./shared";

/** The first day shown and the day after the last, covering whole weeks from Sunday. */
export function gridRange(month: Date): [Date, Date] {
  const start = new Date(month.getFullYear(), month.getMonth(), 1 - month.getDay());
  const last = new Date(month.getFullYear(), month.getMonth() + 1, 0);
  const end = new Date(last.getFullYear(), last.getMonth(), last.getDate() + 7 - last.getDay());
  return [start, end];
}

const time = (iso: string) => new Date(iso).toLocaleTimeString("en-CA", { hour: "numeric", minute: "2-digit" });

export default function Calendar({
  month, lessons, selected, onMonth, onSelect, name,
}: {
  month: Date;
  lessons: Lesson[];
  selected: string;
  onMonth: (month: Date) => void;
  onSelect: (day: string) => void;
  name: (lesson: Lesson) => string;
}) {
  const [start, end] = gridRange(month);
  const days: Date[] = [];
  // stepping by date, not by 24 hours, stays right across daylight saving
  for (const d = new Date(start); d < end; d.setDate(d.getDate() + 1)) days.push(new Date(d));
  const move = (by: number) => onMonth(new Date(month.getFullYear(), month.getMonth() + by, 1));
  const title = month.toLocaleDateString("en-CA", { month: "long", year: "numeric" });

  return (
    <section aria-label={`Calendar, ${title}`}>
      <div className="apd-calbar">
        <h2>{title}</h2>
        <button className="apd-textbutton" onClick={() => move(-1)}>Previous</button>
        <button
          className="apd-textbutton"
          onClick={() => {
            const now = new Date();
            onMonth(new Date(now.getFullYear(), now.getMonth(), 1));
            onSelect(today());
          }}
        >
          Today
        </button>
        <button className="apd-textbutton" onClick={() => move(1)}>Next</button>
      </div>
      <div className="apd-cal">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => <div key={d} className="apd-weekday">{d}</div>)}
        {days.map((d) => {
          const key = day(d);
          const list = lessons.filter((l) => day(new Date(l.starts_at)) === key);
          const classes = ["apd-day", d.getMonth() !== month.getMonth() && "apd-outside", key === today() && "apd-today"];
          return (
            <button
              key={key}
              className={classes.filter(Boolean).join(" ")}
              aria-pressed={key === selected}
              aria-label={`${onDate(key)}, ${list.length} lesson${list.length === 1 ? "" : "s"}`}
              onClick={() => onSelect(key)}
            >
              <span className="apd-date">{d.getDate()}</span>
              {list.slice(0, 3).map((l) => (
                <span key={l.id} className={`apd-event apd-${l.status}`}>{time(l.starts_at)} {name(l)}</span>
              ))}
              {list.length > 3 && <span className="apd-more">+{list.length - 3} more</span>}
              {list.length > 0 && <span className="apd-count">{list.length}</span>}
            </button>
          );
        })}
      </div>
    </section>
  );
}
