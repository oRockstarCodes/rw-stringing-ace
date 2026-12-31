import { courseGroups, pricing } from "@/data/alpha-prep";

type Row = { name: string; detail?: string; save?: string; prices: string[] };

const PriceTable = ({ title, note, columns, groups }: {
  title: string;
  note?: string;
  columns: string[];
  groups: { label?: string; rows: Row[] }[];
}) => (
  <div>
    <h3>{title}</h3>
    {note && <p className="alpha-price-note">{note}</p>}
    <table>
      <thead>
        <tr>
          <td />
          {columns.map((column) => (
            <th key={column} scope="col">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      {groups.map((group) => (
        <tbody key={group.label ?? title}>
          {group.label && (
            <tr>
              <th className="alpha-price-group" colSpan={columns.length + 1} scope="rowgroup">
                {group.label}
              </th>
            </tr>
          )}
          {group.rows.map((row) => (
            <tr key={row.name}>
              <th scope="row">
                {row.name}
                {row.save && <span className="alpha-save">Save {row.save}</span>}
                {row.detail && <small>{row.detail}</small>}
              </th>
              {row.prices.map((price, i) => (
                <td key={columns[i]}>{price}</td>
              ))}
            </tr>
          ))}
        </tbody>
      ))}
    </table>
  </div>
);

const courseRows = (courses: (typeof courseGroups)[number]["courses"]): Row[] =>
  courses.map((course) => {
    const rate = pricing.hourly[course.grade];
    // A returning student keeps the rate of the grade they just finished.
    const returning = pricing.hourly[course.grade - 1]?.solo ?? "—";
    return { name: course.name, detail: course.code, prices: [rate.solo, returning, rate.group] };
  });

const Pricing = () => (
  <section id="pricing" className="alpha-pricing">
    <div className="alpha-wrap">
      <h2>Pricing</h2>
      <p className="alpha-price-note">
        All lessons are online. Prices are per hour; group is per student, for 2–3 students. Returning is the 1-on-1 rate if you took lessons with us last school year.
      </p>
      <div className="alpha-prices alpha-rates">
        {courseGroups.map((group) => (
          <PriceTable
            key={group.subject}
            title={group.subject}
            columns={["1-on-1", "Returning", "Group"]}
            groups={[{ rows: courseRows(group.courses) }]}
          />
        ))}
      </div>
      <p className="alpha-more">
        Classes of 4 or more, in any subject, are per student per hour: {pricing.classRate.junior} for Grades 9–10 and {pricing.classRate.senior} for Grades 11–12.
      </p>
      <h3 className="alpha-deals-title">Discounts and rewards</h3>
      <ul className="alpha-deals">
        {pricing.discounts.map((d) => (
          <li key={d.name}>
            <h4>{d.name}</h4>
            <p className="alpha-deal">{d.headline}</p>
            <p>{d.detail}</p>
          </li>
        ))}
      </ul>
      <p className="alpha-price-note">One discount at a time: you get whichever saves you the most.</p>
      <div className="alpha-prices">
        <PriceTable
          title="Group bundles"
          note="10 two-hour sessions. Per student."
          columns={["Price"]}
          groups={[{ rows: pricing.bundles.map((r) => ({ name: r.name, detail: r.detail, save: r.save, prices: [r.price] })) }]}
        />
      </div>
      <p>Every session includes: {pricing.included.join(", ").toLowerCase().replace("ontario", "Ontario")}.</p>
      <p>
        Another course? <a href="#contact">Ask us for a rate.</a>
      </p>
    </div>
  </section>
);

export default Pricing;
