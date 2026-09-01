import publications from '@/content/publications.json';
import site from '@/content/site.json';
import team from '@/content/team.json';

const assetBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

function assetUrl(path: string) {
  return `${assetBasePath}${path}`;
}

const principalInvestigator = team[0];
const members = team.slice(1);
const years = [...new Set(publications.map((paper) => paper.year))].sort((a, b) => b - a);

function paperUrl(paper: (typeof publications)[number]) {
  return paper.links.find((link) => link.label.toLowerCase() === 'paper')?.url ?? paper.links[0]?.url;
}

export default function Home() {
  return (
    <>
      <header
        className="hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgb(6 8 13 / 90%) 0%, rgb(6 8 13 / 55%) 52%, rgb(6 8 13 / 14%) 100%), url('${assetUrl('/hero-connectome.jpg')}')`,
        }}
      >
        <div className="hero-content page-width">
          <h1>{site.name}</h1>
          <p>{site.affiliation}</p>
        </div>
      </header>

      <nav className="main-nav" aria-label="Primary navigation">
        <div className="page-width nav-links">
          <a href="#research">Research</a>
          <a href="#team">Team</a>
          <a href="#publications">Publications</a>
        </div>
      </nav>

      <main className="page-width main-content">
        <section className="welcome" aria-labelledby="welcome-title">
          <h2 id="welcome-title">{site.headline}</h2>
          <p>{site.description}</p>
        </section>

        <section id="research" aria-labelledby="research-title">
          <h2 id="research-title">Research</h2>
          <div className="research-grid">
            <article className="research-item">
              <h3>Benchmarks and data</h3>
              <p>
                Carefully annotated datasets and evaluation standards for neurons, synapses,
                organelles, nuclei, and blood vessels in volume electron microscopy.
              </p>
            </article>
            <article className="research-item">
              <h3>Reconstruction models</h3>
              <p>
                Open methods for segmentation and reconstruction that can be tested, compared,
                and reused across imaging projects.
              </p>
            </article>
            <article className="research-item">
              <h3>Verification and discovery</h3>
              <p>
                Human–AI proofreading and verified reconstructions that support neuroscience
                across brains, species, and imaging platforms.
              </p>
            </article>
          </div>
        </section>

        <section id="team" className="team-section" aria-labelledby="team-title">
          <h2 id="team-title" className="ruled-heading"><span>Principal Investigator</span></h2>
          <div className="pi-profile">
            <a href={principalInvestigator.url} target="_blank" rel="noreferrer" className="pi-photo-link">
              <img src={assetUrl(principalInvestigator.image)} alt={`Portrait of ${principalInvestigator.name}`} />
            </a>
            <div className="pi-summary">
              <h3><a href={principalInvestigator.url} target="_blank" rel="noreferrer">{principalInvestigator.name}</a></h3>
              <p className="role">{principalInvestigator.role}</p>
              <p>{principalInvestigator.bio}</p>
            </div>
          </div>

          <h2 className="ruled-heading members-heading"><span>Members</span></h2>
          <div className="people-grid">
            {members.map((person) => (
              <article className="person" key={person.name}>
                <a href={person.url} target="_blank" rel="noreferrer" className="person-photo-link">
                  <img src={assetUrl(person.image)} alt={`Portrait of ${person.name}`} loading="lazy" />
                </a>
                <h3><a href={person.url} target="_blank" rel="noreferrer">{person.name}</a></h3>
                <p className="role">{person.role}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="publications" className="publications-section" aria-labelledby="publications-title">
          <h2 id="publications-title" className="ruled-heading"><span>Publications</span></h2>
          <p className="publication-note">AI [data + modeling + discovery] and neuroscience</p>
          {years.map((year) => (
            <div className="publication-year" key={year}>
              <h3>{year}</h3>
              <div className="publication-list">
                {publications.filter((paper) => paper.year === year).map((paper) => {
                  const primaryUrl = paperUrl(paper);
                  return (
                    <article className="publication" key={`${paper.year}-${paper.title}`}>
                      <div className="publication-image">
                        <img src={assetUrl(paper.image)} alt="" loading="lazy" />
                      </div>
                      <div className="publication-details">
                        <span className={`publication-type type-${paper.type.toLowerCase()}`}>{paper.type}</span>
                        <h4>
                          {primaryUrl ? (
                            <a href={primaryUrl} target="_blank" rel="noreferrer">{paper.title}</a>
                          ) : paper.title}
                        </h4>
                        <p className="authors">{paper.authors}</p>
                        <p className="venue"><em>{paper.venue}</em></p>
                        <div className="publication-links">
                          {paper.links.map((link) => (
                            <a href={link.url} key={`${link.label}-${link.url}`} target="_blank" rel="noreferrer">
                              {link.label}
                            </a>
                          ))}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </section>
      </main>

      <footer>
        <div className="page-width">© {new Date().getFullYear()} {site.name}</div>
      </footer>
    </>
  );
}
