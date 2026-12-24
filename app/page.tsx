import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MoveUpRight,
  Terminal,
} from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import {
  educationAndCertificates,
  experience,
  languages,
  profile,
  projects,
  skills,
} from "@/data/portfolio";

export default function Home() {
  const featured = projects.filter((project) => project.featured);
  const other = projects.filter((project) => !project.featured);
  return (
    <main>
      <nav className="nav shell">
        <a className="wordmark" href="#top">
          <span className="mark">
            M<span>.</span>
          </span>
          <span>MUHAMMAD ABUJHEISHA</span>
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="nav-cta" href={profile.cv} download>
          Download CV <ArrowUpRight size={15} />
        </a>
      </nav>

      <section className="hero shell" id="top">
        <div className="hero-gridline" />
        <div className="hero-copy">
          <div className="availability">
            <span className="pulse" /> OPEN TO OPPORTUNITIES{" "}
            <span className="availability-line" />
          </div>
          <p className="hero-kicker">FULL-STACK MOBILE & WEB DEVELOPER</p>
          <h1>
            Turning ideas
            <br />
            into <em>real products.</em>
          </h1>
          <p className="hero-intro">
            I’m {profile.shortName}. I build complete digital experiences — from
            mobile interfaces and backend systems to integrations, databases,
            and deployment.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore my work <ArrowRight size={17} />
            </a>
            <a className="text-link" href="#contact">
              Let’s talk <MoveUpRight size={16} />
            </a>
          </div>
          <div className="hero-meta">
            <span>
              <MapPin size={14} /> {profile.location}
            </span>
            <span>
              <Terminal size={14} /> Product-minded engineering
            </span>
          </div>
        </div>
        <div className="hero-aside" aria-label="Developer profile graphic">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit-core">
            <span>BUILD</span>
            <strong>↗</strong>
            <span>SHIP</span>
          </div>
          <div className="code-float code-top">
            <span className="code-dots">● ● ●</span>
            <code>
              const idea = <b>&quot;yours&quot;</b>;
            </code>
          </div>
          <div className="code-float code-bottom">
            <span className="code-label">turning concepts into products</span>
            <code>
              <i>build</i>(idea); <b>deploy()</b>;
            </code>
          </div>
          <span className="hero-index">PALESTINE · 2026</span>
        </div>
        <a className="scroll-cue" href="#work">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={14} />
        </a>
      </section>

      <section className="proof-strip">
        <div className="shell proof-inner">
          <span>WHAT I BRING</span>
          <strong>End-to-end ownership</strong>
          <i />
          <strong>Quality mindset</strong>
          <i />
          <strong>Bilingual products</strong>
          <i />
          <strong>Curiosity to keep learning</strong>
        </div>
      </section>

      <section className="section shell" id="work">
        <div className="section-heading">
          <div>
            <p className="section-index">01 / SELECTED WORK</p>
            <h2>
              Things I’ve <em>built.</em>
            </h2>
          </div>
          <p className="section-note">
            A selection of products and technical work — from early ideas to
            deployed applications.
          </p>
        </div>
        <div className="projects-grid">
          {featured.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
        <div className="subsection-heading">
          <span>MORE PROJECTS & PRACTICE</span>
          <div />
        </div>
        <div className="projects-grid projects-grid-small">
          {other.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index + featured.length}
            />
          ))}
        </div>
      </section>

      <section className="about-band" id="about">
        <div className="shell about-layout">
          <div>
            <p className="section-index">02 / A LITTLE ABOUT ME</p>
            <h2>
              Curious by nature.
              <br />
              <em>Builder by choice.</em>
            </h2>
          </div>
          <div className="about-copy">
            <p>
              I’m a full-stack developer who enjoys taking ownership of a
              product across its lifecycle. I’m comfortable moving between
              mobile interfaces, API design, database work, integrations, and
              deployment.
            </p>
            <p>
              My QA experience also shapes how I build: I pay attention to edge
              cases, consistency, and the details that make software dependable.
              I’m especially interested in creating useful products for real
              people, including bilingual Arabic and English experiences.
            </p>
            <a
              className="text-link"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              More about my journey <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="section shell" id="skills">
        <div className="section-heading">
          <div>
            <p className="section-index">03 / TOOLKIT</p>
            <h2>
              Tools of the <em>trade.</em>
            </h2>
          </div>
          <p className="section-note">
            A growing toolkit for designing, building, testing, and shipping
            software.
          </p>
        </div>
        <div className="skills-grid">
          {skills.map((group, index) => (
            <div className="skill-group" key={group.category}>
              <span className="skill-index">0{index + 1}</span>
              <h3>{group.category}</h3>
              <div className="tag-list">
                {group.items.map((skill) => (
                  <span className="tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="experience-section">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="section-index">04 / EXPERIENCE</p>
              <h2>
                Learning through <em>doing.</em>
              </h2>
            </div>
            <p className="section-note">
              Practical experience, collaboration, and a commitment to improving
              the quality of every build.
            </p>
          </div>
          <div className="timeline">
            {experience.map((item) => (
              <article className="timeline-item" key={item.role}>
                <div className="timeline-date">{item.period}</div>
                <div className="timeline-content">
                  <h3>{item.role}</h3>
                  <p className="timeline-company">{item.company}</p>
                  <ul>
                    {item.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <div className="certificate-row">
            <div>
              <p className="section-index">CERTIFICATION</p>
              <h3>{educationAndCertificates[0].name}</h3>
              <p>
                {educationAndCertificates[0].issuer} ·{" "}
                {educationAndCertificates[0].period}
              </p>
              <span>{educationAndCertificates[0].detail}</span>
                <a
                  className="text-link"
                  href="https://drive.google.com/file/d/1jAJ5Z1A7sjjinPJzMbmJu9u29szL_7BT/view"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View certificate <ArrowUpRight size={15} />
                </a>
            </div>
            <span className="certificate-hours">
              60 <small>HOURS</small>
            </span>
          </div>
          <div className="language-row">
            <span>LANGUAGES</span>
            {languages.map((language) => (
              <strong key={language}>{language}</strong>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="shell contact-layout">
          <div>
            <p className="section-index">05 / GET IN TOUCH</p>
            <h2>
              Have a good idea?
              <br />
              <em>Let’s build it.</em>
            </h2>
            <p className="contact-intro">
              I’m open to freelance, remote, part-time, and full-time
              opportunities across the stack.
            </p>
            <a
              className="button button-primary"
              href={`mailto:${profile.email}`}
            >
              Start a conversation <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`}>
              <span>
                <Mail size={17} /> EMAIL
              </span>
              <strong>{profile.email}</strong>
              <ArrowUpRight size={17} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <span>
                <Linkedin size={17} /> LINKEDIN
              </span>
              <strong>Connect professionally</strong>
              <ArrowUpRight size={17} />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <span>
                <Github size={17} /> GITHUB
              </span>
              <strong>Explore my code</strong>
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <footer className="footer shell">
        <a className="wordmark" href="#top">
          <span className="mark">
            M<span>.</span>
          </span>
          <span>MUHAMMAD ABUJHEISHA</span>
        </a>
        <span>Designed to grow. Built with care.</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
