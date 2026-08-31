import publications from '@/content/publications.json';
import site from '@/content/site.json';
import team from '@/content/team.json';

const primaryLink = (paper: (typeof publications)[number]) => paper.links[0];

export default function Home() {
  const principalInvestigator = team.find((person) => person.role === 'Principal investigator');
  const members = team.filter((person) => person.role !== 'Principal investigator');

  return (
    <>
      <header className="hero">
        <div className="hero-content page-width">
          <h1>{site.name}</h1>
          <p>{site.affiliation}</p>
        </div>
      </header>

      <nav className="main-nav" aria-label="Primary navigation">
        <div className="page-width nav-links">
          <a href="#research">Research</a>
          <a href="#publications">Publications</a>
          <a href="#team">Team</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main className="page-width main-content">
        <section className="welcome" aria-labelledby="welcome-title">
          <h2 id="welcome-title">{site.headline}</h2>
          <p>{site.description}</p>
          <p>{site.statement}</p>
        </section>

        <section id="research" aria-labelledby="research-title">
          <h2 id="research-title">Our Research</h2>
          <div className="research-grid">
            <article className="content-card">
              <h3>Benchmarks and data</h3>
              <p>
                We create carefully annotated datasets and evaluation standards for neurons,
                synapses, organelles, nuclei, and blood vessels in volume electron microscopy.
              </p>
            </article>
            <article className="content-card">
              <h3>Reconstruction models</h3>
              <p>
                We develop open tools for segmentation and reconstruction, with an emphasis on
                methods that can be tested, compared, and reused by other groups.
              </p>
            </article>
            <article className="content-card">
              <h3>Verification and discovery</h3>
              <p>
                We study human–AI proofreading and use verified reconstructions to support
                scientific discovery across brains, species, and imaging platforms.
              </p>
            </article>
          </div>
        </section>

        <section id="publications" aria-labelledby="publications-title">
          <h2 id="publications-title">Highlighted Publications</h2>
          <div className="content-card">
            <ul className="publication-list">
              {publications.map((paper) => (
                <li key={paper.title}>
                  <a href={primaryLink(paper).url} target="_blank" rel="noreferrer">
                    {paper.title}
                  </a>{' '}
                  <em>({paper.venue}, {paper.year})</em>
                  {paper.links.length > 1 && (
                    <span className="secondary-links">
                      {' · '}
                      {paper.links.slice(1).map((link, index) => (
                        <span key={link.label}>
                          {index > 0 && ' · '}
                          <a href={link.url} target="_blank" rel="noreferrer">{link.label}</a>
                        </span>
                      ))}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="team" aria-labelledby="team-title">
          <h2 id="team-title">Our Team</h2>
          <div className="content-card team-card">
            {principalInvestigator && (
              <div className="team-group">
                <h3>Principal Investigator</h3>
                <p>
                  <a href={principalInvestigator.url} target="_blank" rel="noreferrer">
                    {principalInvestigator.name}
                  </a>
                </p>
                <p className="muted">Associate Professor of Computer Science, Boston College</p>
              </div>
            )}
            <div className="team-group">
              <h3>Lab Members</h3>
              <ul className="team-list">
                {members.map((person) => (
                  <li key={person.name}>
                    <a href={person.url} target="_blank" rel="noreferrer">{person.name}</a>
                    <span> — {person.role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">Contact</h2>
          <div className="content-card contact-card">
            <p><strong>Donglai Wei</strong></p>
            <p>Department of Computer Science, Boston College</p>
            <p>245 Beacon Street, Chestnut Hill, MA</p>
            <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
          </div>
        </section>
      </main>

      <footer>
        <div className="page-width">© {new Date().getFullYear()} CBC · Boston College</div>
      </footer>
    </>
  );
}
