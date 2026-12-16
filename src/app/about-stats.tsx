import type { Stat } from "../sanity/pages";

export default function AboutStats({ stats }: { stats: Stat[] }) {
  return (
    <section className="about-stats" aria-label="Dolmen at a glance">
      <div className="about-stats-grid">
        {stats.map((stat) => (
          <article className="dolmen-number about-stat" key={stat.key}>
            <strong>{stat.value}</strong>
            <h3>{stat.title}</h3>
            <p>{stat.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
