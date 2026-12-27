import type { ExperienceRecord } from "../../lib/portfolio-content";

function dateOrder(value: string) {
  return value;
}

function displayDate(value: string) {
  const [year, month] = value.split("-");
  return new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
  }).format(new Date(Number(year), Number(month) - 1));
}

export default function Experience({
  records,
}: {
  records: ExperienceRecord[];
}) {
  const newestFirst = [...records].sort((first, second) =>
    dateOrder(second.startDate).localeCompare(dateOrder(first.startDate)),
  );

  return (
    <section
      className="section well"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="container experience-layout">
        <h2 id="experience-title">Experience</h2>
        {newestFirst.length > 0 && (
          <ol className="experience-list">
            {newestFirst.map((record) => (
              <li className="experience-item" key={record.id}>
                <div>
                  <h3>{record.title}</h3>
                  <p className="meta">
                    {displayDate(record.startDate)} to{" "}
                    {record.endDate ? displayDate(record.endDate) : "Present"}
                  </p>
                </div>
                <div>
                  <p className="experience-employer">{record.employer}</p>
                  <p className="meta">{record.location}</p>
                  <p className="experience-description">{record.description}</p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
