import type { Certification } from "../../lib/portfolio-content";

export default function Certifications({
  records,
}: {
  records: Certification[];
}) {
  return (
    <section
      className="section"
      id="certifications"
      aria-labelledby="certifications-title"
    >
      <div className="container">
        <div className="section-head">
          <h2 id="certifications-title">Certifications</h2>
        </div>
        {records.length > 0 && (
          <ul className="certification-list">
            {records.map((record) => (
              <li className="certification-item" key={record.id}>
                <time className="certification-date" dateTime={record.date}>
                  {new Intl.DateTimeFormat("en", {
                    month: "short",
                    year: "numeric",
                  }).format(
                    new Date(
                      Number(record.date.slice(0, 4)),
                      Number(record.date.slice(5, 7)) - 1,
                    ),
                  )}
                </time>
                <h3>{record.name.replace(" - ", "\u00a0- ")}</h3>
                <p className="meta">{record.issuer}</p>
                {record.credentialUrl && (
                  <a
                    href={record.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Credential link for ${record.name} (opens in a new tab)`}
                  >
                    Credential
                  </a>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
