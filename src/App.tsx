import { useState } from "react";
import "./App.css";

type Member = {
  name: string;
  role: string;
  initials: string;
  bio: string;
  photo: string;
  linkedinUrl: string;
};

const services = [
  {
    number: "01",
    title: "Healthcare Technology",
    description:
      "Building useful digital experiences for healthcare, pharmacy, and education.",
    icon: "✚",
  },
  {
    number: "02",
    title: "Web & App Development",
    description:
      "Creating modern websites and applications with thoughtful design.",
    icon: "⌘",
  },
  {
    number: "03",
    title: "AI & Innovation",
    description:
      "Exploring how emerging technology can help solve real world problems.",
    icon: "✳",
  },
];

const projects = [
  {
    name: "PharmDVerse",
    category: "Student learning platform",
    description:
      "A digital hub concept for PharmD students to access learning resources.",
    symbol: "P",
  },
  {
    name: "Project in Progress",
    category: "Healthcare innovation",
    description:
      "A new idea taking shape through research, collaboration, and experimentation.",
    symbol: "✚",
  },
  {
    name: "More Coming Soon",
    category: "Team Squirrel",
    description:
      "We’re always exploring ideas that can become useful digital projects.",
    symbol: "✳",
  },
];


const members: Member[] = [
  {
    name: "Mirza Saad",
    role: "Founder / Developer",
    initials: "MS",
    bio: "A PharmD student and founder of Team Squirrel, with one year of experience in frontend development. Passionate about building innovative web solutions and exploring AI applications in healthcare.",
    photo: "/team/mirza-saad.jpg",
    linkedinUrl: "https://www.linkedin.com/in/mirza-saad-a96687393?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    name: "Dr. Keerthana Reddy",
    role: "Co-founder / Developer",
    initials: "KR",
    bio: "A PharmD intern at Sindhu Hospitals.",
    photo: "/team/keerthana-reddy.jpg",
    linkedinUrl: "https://www.linkedin.com/in/keerthana-reddy-danam-4049533a6?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    name: "Syed Salman",
    role: "Developer",
    initials: "SS",
    bio: "A PharmD student with a strong interest in pharmacotherapeutics.",
    photo: "/team/syed-salman.jpg",
    linkedinUrl: "https://www.linkedin.com/in/salman-zafar-3b2b33452?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    name: "Shivani Reddy",
    role: "Developer",
    initials: "SR",
    bio: "A PharmD student with a strong interest in pharmaceutics and pharmacognosy.",
    photo: "/team/shivani-reddy.jpg",
    linkedinUrl: "https://www.linkedin.com/in/singoori-shivani-reddy-9584723ab?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    name: "Shaik Aswiya",
    role: "Developer",
    initials: "SR",
    bio: "A PharmD student with a strong interest in pharmacotherapeutics and pharmacology.",
    photo: "/team/shivani-reddy.jpg",
    linkedinUrl: "https://www.linkedin.com/in/shaik-aswiya-1826a4405?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    name: "E.Akhila",
    role: "Developer",
    initials: "SR",
    bio: "A PharmD student with a strong interest in microbiology and pharmacology.",
    photo: "/team/shivani-reddy.jpg",
    linkedinUrl: "https://www.linkedin.com/in/enakathala-akhila-284984420?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
];

function App() {
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <main>
      <nav className="navbar">
        <a className="brand" href="#home">
          <img
  className="brand-icon"
  src="/team-squirrel-logo.png"
  alt="Team Squirrel logo"
/>
          <span>
            TEAM <strong>SQUIRREL</strong>
          </span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#services">What We Do</a>
          <a href="#projects">Projects</a>
          <a href="#team">Our Team</a>
        </div>

        <a className="nav-button" href="#contact">
          Get in touch <span>↗</span>
        </a>
      </nav>

      <section className="hero section" id="home">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            A student led technology team
          </div>

          <h1>
            Better ideas.
            <br />
            <span>Healthier</span>
            <br />
            possibilities.
          </h1>

          <p className="hero-description">
            We are Team Squirrel a curious team exploring healthcare,
            technology, and creative ways to make useful things happen.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore our work <span>↗</span>
            </a>
            <a className="button button-secondary" href="#about">
              Meet the team
            </a>
          </div>

          <div className="hero-footnote">
            Learn together,Build with purpose.
          </div>
        </div>

        <div
          className="hero-scene"
          aria-label="Abstract 3D healthcare and technology illustration"
        >
          <div className="scene-glow" />
          <div className="scene-ring ring-one" />
          <div className="scene-ring ring-two" />

          <div className="floating-chip chip-top">
            <span>✚</span>
            <div>
              <b>Healthcare</b>
              <small>Technology</small>
            </div>
          </div>

          <div className="glass-platform">
            <div className="platform-top" />
            <div className="platform-side" />
          </div>

          <div className="capsule">
            <div className="capsule-half" />
            <div className="capsule-shine" />
          </div>

          <div className="dna">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>

          <div className="floating-chip chip-bottom">
            <span>✳</span>
            <div>
              <b>Ideas in progress</b>
              <small>Research · Design · Build</small>
            </div>
          </div>

          <div className="scene-caption">
            SCIENCE × TECHNOLOGY × CREATIVITY
          </div>
        </div>

        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE</span>
          
          <span>01 / 05</span>
        </div>
      </section>

      <section className="about section" id="about">
        <div className="section-heading">
          <span className="section-label">01 ABOUT TEAM SQUIRREL</span>
          <h2>
            Curious minds.
            <br />
            <span>Useful creations.</span>
          </h2>
        </div>

        <div className="about-copy">
          <p className="about-lead">
            We are a student led team bringing together creativity,
            collaboration, and a passion for technology.
          </p>
          <p className="muted">
            We learn by building projects, sharing knowledge, and exploring
            ideas across healthcare and digital technology. Our goal is to
            create work that is thoughtful, accessible, and useful.
          </p>

          <div className="value-list">
            <div>
              <span>✳</span>
              <b>Explore</b>
              <small>Stay curious and keep learning.</small>
            </div>
            <div>
              <span>↗</span>
              <b>Collaborate</b>
              <small>Build better things together.</small>
            </div>
            <div>
              <span>◎</span>
              <b>Create</b>
              <small>Turn ideas into useful projects.</small>
            </div>
          </div>
        </div>
      </section>

      <section className="services section" id="services">
        <div className="section-topline">
          <div>
            <span className="section-label">02 WHAT WE DO</span>
            <h2>
              Technology with <span>purpose.</span>
            </h2>
          </div>
          <p className="muted section-intro">
            We explore different tools and disciplines to create digital
            experiences and learn through real projects.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-card-top">
                <span>{service.number}</span>
                <span className="service-icon">{service.icon}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#contact" aria-label={`Ask about ${service.title}`}>
                ↗
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="projects section" id="projects">
        <div className="section-topline">
          <div>
            <span className="section-label">03 OUR WORK</span>
            <h2>
              Ideas becoming <span>real.</span>
            </h2>
          </div>
          <span className="project-note">A growing collection</span>
        </div>

        <div className="project-grid">
          {projects.map((project, index) => {
            const projectContent = (
              <>
                <div className="project-art">
                  <span className="project-number">0{index + 1}</span>
                  <div className="project-orb">
                    <span>{project.symbol}</span>
                  </div>
                  <span className="project-category">
                    {project.category}
                  </span>
                </div>

                <div className="project-info">
                  <div>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                  </div>
                  <span className="project-arrow">↗</span>
                </div>
              </>
            );

            return project.name === "PharmDVerse" ? (
              <a
                className={`project-card project-${index + 1}`}
                key={project.name}
                href="https://pharmdverse.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {projectContent}
              </a>
            ) : (
              <article
                className={`project-card project-${index + 1}`}
                key={project.name}
              >
                {projectContent}
              </article>
            );
          })}
        </div>
      </section>

      <section className="team section" id="team">
        <div className="section-topline">
          <div>
            <span className="section-label">04 THE PEOPLE</span>
            <h2>
              Better when we <span>build together.</span>
            </h2>
          </div>
          <p className="muted section-intro">
            A growing group of students learning, sharing skills, and making
            ideas happen.
          </p>
        </div>

        <div className="team-grid">
          {members.map((member, index) => (
            <button
              type="button"
              className="team-card team-card-button"
              key={member.name}
              onClick={() => setSelectedMember(member)}
              aria-label={`View ${member.name}'s bio`}
            >
              <div className={`member-avatar avatar-${index + 1}`}>
                <img
                  src={member.photo}
                  alt={`${member.name}`}
                  className="member-photo"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
                <span className="member-initials">{member.initials}</span>
                <i>✳</i>
              </div>
              <div className="team-card-info">
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
              <span className="member-arrow">↗</span>
            </button>
          ))}
        </div>

        <p className="team-note">
          Want to build with us? <a href="#contact">Say hello ↗</a>
        </p>
      </section>

      <section className="contact section" id="contact">
        <div className="contact-panel">
          <div className="contact-decoration" />
          <span className="section-label">05 LET’S CONNECT</span>
          <h2>
            Have an idea?
            <br />
            <span>Let’s make it happen.</span>
          </h2>
          <p>
            Interested in collaborating, joining the team, or sharing a
            project idea? We’d love to hear from you.
          </p>

          <button
            type="button"
            className="button button-light"
            onClick={() => setContactOpen((isOpen) => !isOpen)}
            aria-expanded={contactOpen}
            aria-controls="contact-options"
          >
            Contact Team Squirrel <span>↗</span>
          </button>

          {contactOpen && (
            <div className="contact-options" id="contact-options">
              <a
                href="https://www.linkedin.com/company/team-squirrel/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <span>↗</span>
              </a>
              <a href="mailto:teamsquirrel.official@gmail.com">
                Gmail <span>↗</span>
              </a>
            </div>
          )}
        </div>
      </section>

      <footer className="footer section">
        
        
        <a href="#home">Back to top ↑</a>
        <small>© {new Date().getFullYear()} Team Squirrel</small>
      </footer>

      {selectedMember && (
        <div
          className="bio-overlay"
          onClick={() => setSelectedMember(null)}
          role="presentation"
        >
          <section
            className="bio-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="bio-name"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="bio-close"
              onClick={() => setSelectedMember(null)}
              aria-label="Close bio"
            >
              ×
            </button>

            <div className="bio-avatar">
              <img
                src={selectedMember.photo}
                alt={selectedMember.name}
                className="bio-photo"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
              <span>{selectedMember.initials}</span>
            </div>
            <span className="section-label">TEAM SQUIRREL MEMBER</span>
            <h2 id="bio-name">{selectedMember.name}</h2>
            <p className="bio-role">{selectedMember.role}</p>
            <p className="bio-text">{selectedMember.bio}</p>

            {selectedMember.linkedinUrl.trim() !== "" && (
              <a
                className="bio-linkedin"
                href={selectedMember.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View LinkedIn profile ↗
              </a>
            )}
          </section>
        </div>
      )}
    </main>
  );
}

export default App;