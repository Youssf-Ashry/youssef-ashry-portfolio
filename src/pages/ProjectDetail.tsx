import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Code2 as Github } from "lucide-react";
import { projects } from "../data/projects";
import { ImageFallback } from "../components/ImageFallback";
export default function ProjectDetail() {
  const { slug } = useParams();
  const p = projects.find((x) => x.slug === slug);
  if (!p)
    return (
      <main className="notfound">
        <h1>Project not found.</h1>
        <Link to="/">Return home</Link>
      </main>
    );
  return (
    <main className="project-page">
      <Link className="back" to="/">
        <ArrowLeft /> Back to portfolio
      </Link>
      <p className="eyebrow">
        {p.category} · {p.year || "In review"}
      </p>
      <h1>{p.title}</h1>
      <p className="project-intro">{p.longDescription}</p>
      <div className="detail-image">
        <ImageFallback src={p.image} alt={`${p.title} preview`} />
      </div>
      <div className="detail-grid">
        <aside>
          <p>Role</p>
          <strong>{p.role}</strong>
          {p.team && (
            <>
              <p>Team</p>
              <strong>{p.team}</strong>
            </>
          )}
          <p>Stack</p>
          <div className="tags">
            {p.technologies.length ? (
              p.technologies.map((x) => <span key={x}>{x}</span>)
            ) : (
              <span>To be confirmed</span>
            )}
          </div>
          {p.github && (
            <a
              className="text-link"
              href={p.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub <Github />
            </a>
          )}
        </aside>
        <article>
          <h2>Overview</h2>
          <p>{p.description}</p>
          {p.problem && (
            <>
              <h2>The problem</h2>
              <p>{p.problem}</p>
            </>
          )}
          {p.solution && (
            <>
              <h2>Approach</h2>
              <p>{p.solution}</p>
            </>
          )}
          {p.contributions && (
            <>
              <h2>Key contributions</h2>
              <ul>
                {p.contributions.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </>
          )}
          {p.features.length > 0 && (
            <>
              <h2>Confirmed scope</h2>
              <ul>
                {p.features.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </>
          )}
          {p.learnings && (
            <>
              <h2>What I learned</h2>
              <ul>
                {p.learnings.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </>
          )}{" "}
          {!p.features.length && (
            <p className="note">
              Repository details are awaiting verification. Update this entry in{" "}
              <code>src/data/projects.ts</code> before presenting project
              specifics.
            </p>
          )}
        </article>
      </div>
    </main>
  );
}
