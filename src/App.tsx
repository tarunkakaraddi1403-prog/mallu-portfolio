import { useState, type FormEvent } from "react";

const academic = [
  {
    level: "SSLC",
    school: "Government High School",
    place: "Ingalagi, Karnataka",
    marks: "554 / 625",
    percentage: "88.64%",
    year: "School education",
    number: "01",
  },
  {
    level: "PUC — Science",
    school: "Tejas International Science & Commerce PU College",
    place: "Bagalkot, Karnataka",
    marks: "551 / 600",
    percentage: "91.83%",
    year: "Pre-university education",
    number: "02",
  },
  {
    level: "Bachelor of Engineering",
    school: "KLS Gogte Institute of Technology",
    place: "Belagavi, Karnataka",
    marks: "Civil Engineering",
    percentage: "First semester",
    year: "Currently pursuing",
    number: "03",
  },
];

const achievements = [
  {
    number: "01",
    category: "ACADEMIC",
    title: "SSLC Achievement",
    description: "Completed SSLC with 554 out of 625 marks.",
    detail: "88.64%",
  },
  {
    number: "02",
    category: "ACADEMIC",
    title: "PUC Science",
    description: "Completed pre-university science education with 551 out of 600 marks.",
    detail: "91.83%",
  },
  {
    number: "03",
    category: "MILESTONE",
    title: "Engineering Journey",
    description: "Started a Bachelor of Engineering in Civil Engineering at GIT, Belagavi.",
    detail: "Civil Engineering",
  },
  {
    number: "04",
    category: "TECHNOLOGY",
    title: "Essentials of IT",
    description: "Personal website project developed as part of an exploration of information technology.",
    detail: "Personal project",
  },
];

const skillGroups = [
  {
    title: "CIVIL ENGINEERING",
    subtitle: "Building the foundation",
    skills: [
      "Structural engineering fundamentals",
      "Construction technology",
      "Infrastructure awareness",
      "Sustainable construction",
      "Civil engineering software exploration",
    ],
  },
  {
    title: "TECHNOLOGY",
    subtitle: "Exploring the digital world",
    skills: [
      "Computer fundamentals",
      "IT skills",
      "Web development",
      "AI tools",
      "Programming",
    ],
  },
  {
    title: "PERSONAL DEVELOPMENT",
    subtitle: "Growing beyond the classroom",
    skills: [
      "Communication",
      "Teamwork",
      "Problem-solving",
      "Creativity",
      "Learning adaptability",
    ],
  },
];

const projects = [
  {
    number: "01",
    category: "TECHNOLOGY / WEB",
    title: "Essentials of IT — Personal Website",
    description:
      "A personal website project exploring digital identity, web design and the fundamentals of building for the web.",
    status: "Personal project",
    tags: ["Web design", "IT", "Learning"],
  },
];

const goals = [
  {
    period: "NOW",
    title: "Strengthen engineering fundamentals",
    description: "Build a strong foundation in mathematics and core Civil Engineering subjects.",
  },
  {
    period: "NEXT",
    title: "Develop technical skills",
    description: "Explore programming, web development, AI tools and digital engineering.",
  },
  {
    period: "FUTURE",
    title: "Build meaningful projects",
    description: "Participate in technical competitions, research and practical engineering work.",
  },
];

const quotes = [
  "Every great structure begins with a vision.",
  "Don't just imagine the future. Engineer it.",
  "Dream beyond boundaries. Build beyond expectations.",
  "Great foundations create extraordinary futures.",
  "Think boldly. Design intelligently. Build responsibly.",
];

const interests = [
  ["01", "Civil structures", "The science and creativity behind infrastructure."],
  ["02", "Modern construction", "Discovering how the built environment evolves."],
  ["03", "AI and technology", "Exploring tools that can shape tomorrow."],
  ["04", "Cricket", "A passion for the game."],
  ["05", "Kabaddi", "Energy, teamwork and strategy."],
  ["06", "Kannada music", "A connection to music and culture."],
  ["07", "Travel", "Exploring North Karnataka and beyond."],
  ["08", "Technical videos", "Learning through curiosity and discovery."],
];

const activities = [
  {
    title: "Swachh Bharat volunteering",
    text: "School-level volunteering at Ingalagi.",
    status: "COMPLETED",
  },
  {
    title: "Tree plantation",
    text: "Participation in tree plantation activities.",
    status: "COMPLETED",
  },
  {
    title: "Cultural activities",
    text: "Helping organise cultural activities and college fests at Tejas.",
    status: "COMPLETED",
  },
  {
    title: "NSS and Youth Red Cross",
    text: "An interest in joining these student initiatives at GIT.",
    status: "FUTURE INTEREST",
  },
];

const css = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&display=swap');

:root {
  font-family: 'DM Sans', sans-serif;
  color: #f4f5ef;
  background: #0b1720;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  scroll-behavior: smooth;
}
* { box-sizing: border-box; }
body { margin: 0; min-width: 320px; }
button, input, textarea { font: inherit; }
button, a { -webkit-tap-highlight-color: transparent; }
a { color: inherit; text-decoration: none; }
button { cursor: pointer; }
::selection { background: #b9d3c1; color: #102d2a; }

.site {
  --bg: #0b1720;
  --panel: #10232b;
  --panel2: #142b31;
  --text: #f4f5ef;
  --muted: #a9b7b2;
  --green: #b9d3c1;
  --gold: #d5b879;
  --line: rgba(185,211,193,.17);
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
  overflow: hidden;
  transition: background .3s, color .3s;
}
.site.light {
  --bg: #f4f5ef;
  --panel: #ffffff;
  --panel2: #e9eee8;
  --text: #102d2a;
  --muted: #53665f;
  --green: #285d4c;
  --gold: #94753c;
  --line: rgba(16,45,42,.16);
}
.container { width: min(1160px, calc(100% - 48px)); margin: auto; }
.nav {
  position: fixed; z-index: 20; top: 0; left: 0; right: 0;
  background: color-mix(in srgb, var(--bg) 88%, transparent);
  border-bottom: 1px solid var(--line);
  backdrop-filter: blur(18px);
}
.nav-inner { min-height: 76px; display:flex; align-items:center; justify-content:space-between; gap:20px; }
.brand { font: 800 17px 'Manrope', sans-serif; letter-spacing: .12em; }
.brand span { color: var(--gold); }
.nav-links { display:flex; align-items:center; gap:22px; }
.nav-links a { font-size:11px; color:var(--muted); letter-spacing:.1em; text-transform:uppercase; transition:color .2s; }
.nav-links a:hover { color:var(--green); }
.nav-actions { display:flex; gap:9px; align-items:center; }
.icon-btn, .menu-btn {
  width:39px; height:39px; border:1px solid var(--line); background:transparent;
  color:var(--text); border-radius:50%; font-size:16px;
}
.menu-btn { display:none; }
.hero {
  min-height: 790px; display:flex; align-items:center; position:relative;
  padding: 150px 0 110px;
  background:
    radial-gradient(ellipse at 80% 42%, rgba(48,105,82,.23), transparent 42%),
    linear-gradient(135deg, var(--bg), color-mix(in srgb, var(--bg) 78%, #173b36));
}
.hero:before {
  content:''; position:absolute; inset:0; pointer-events:none; opacity:.2;
  background-image:linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px);
  background-size:58px 58px;
  mask-image:linear-gradient(to bottom,black,transparent 92%);
}
.hero-content { position:relative; z-index:1; max-width:850px; }
.eyebrow { color:var(--gold); font-size:11px; letter-spacing:.25em; font-weight:700; }
.hero h1 {
  font:800 clamp(46px,8.5vw,108px)/1.03 'Manrope',sans-serif;
  letter-spacing:-.065em; margin:27px 0 15px; max-width:1000px;
}
.hero h1 span { color:var(--green); display:block; }
.hero-kicker { font:italic 500 clamp(17px,2.5vw,25px) 'Playfair Display',serif; color:var(--gold); }
.hero-copy { max-width:620px; color:var(--muted); font-size:16px; line-height:1.9; margin:25px 0 32px; }
.actions { display:flex; flex-wrap:wrap; gap:12px; }
.btn {
  display:inline-flex; justify-content:center; align-items:center; gap:10px;
  padding:14px 20px; border:1px solid var(--line); border-radius:3px;
  font-size:11px; font-weight:700; letter-spacing:.1em; text-transform:uppercase;
  transition:transform .2s, background .2s, border-color .2s;
}
.btn:hover { transform:translateY(-3px); border-color:var(--gold); }
.btn.primary { background:var(--green); color:#102d2a; border-color:var(--green); }
.btn.secondary { color:var(--text); background:transparent; }
.hero-bottom { margin-top:75px; padding-top:22px; border-top:1px solid var(--line); display:flex; gap:30px; flex-wrap:wrap; color:var(--muted); font-size:11px; letter-spacing:.12em; text-transform:uppercase; }
.hero-bottom b { color:var(--green); font-weight:600; }
.hero-mark {
  position:absolute; right:8%; top:28%; width:230px; height:230px;
  border:1px solid rgba(213,184,121,.28); transform:rotate(45deg);
  opacity:.6;
}
.hero-mark:before,.hero-mark:after { content:''; position:absolute; inset:24px; border:1px solid rgba(185,211,193,.25); }
.hero-mark:after { inset:48px; }
.section { padding:105px 0; border-top:1px solid var(--line); }
.section-heading { display:flex; justify-content:space-between; align-items:end; gap:30px; margin-bottom:48px; }
.section-index { color:var(--gold); font-size:11px; letter-spacing:.2em; }
.section h2 { font:700 clamp(32px,5vw,55px)/1.1 'Manrope',sans-serif; letter-spacing:-.05em; margin:14px 0 0; }
.section-intro { color:var(--muted); max-width:440px; line-height:1.8; font-size:14px; }
.about-grid { display:grid; grid-template-columns: .8fr 1.2fr; gap:70px; align-items:start; }
.profile-card {
  background:linear-gradient(145deg,var(--panel2),var(--panel));
  border:1px solid var(--line); padding:30px; min-height:330px; position:relative;
}
.profile-monogram {
  width:100px; height:100px; border:1px solid var(--gold); color:var(--green);
  display:grid; place-items:center; font:600 38px 'Playfair Display',serif; margin-bottom:28px;
}
.profile-card small { color:var(--gold); letter-spacing:.18em; font-size:10px; }
.profile-card h3 { font:700 24px 'Manrope',sans-serif; margin:12px 0; }
.profile-card p { color:var(--muted); line-height:1.7; font-size:13px; }
.about-copy { color:var(--muted); line-height:2; font-size:15px; }
.about-copy strong { color:var(--text); }
.value-list { display:flex; flex-wrap:wrap; gap:9px; margin-top:25px; }
.pill { border:1px solid var(--line); color:var(--green); padding:9px 12px; font-size:10px; letter-spacing:.1em; text-transform:uppercase; }
.timeline { display:grid; gap:14px; }
.timeline-card {
  display:grid; grid-template-columns:70px 1fr auto; gap:20px; align-items:center;
  background:var(--panel); border:1px solid var(--line); padding:25px;
}
.timeline-number { color:var(--gold); font:500 22px 'Playfair Display',serif; }
.timeline-card h3 { margin:0 0 8px; font:700 18px 'Manrope',sans-serif; }
.timeline-card p { color:var(--muted); margin:0; font-size:13px; line-height:1.7; }
.timeline-meta { text-align:right; }
.timeline-meta strong { display:block; color:var(--green); font:700 21px 'Manrope',sans-serif; }
.timeline-meta span { color:var(--muted); font-size:10px; }
.cards { display:grid; grid-template-columns:repeat(2,1fr); gap:16px; }
.card { background:var(--panel); border:1px solid var(--line); padding:27px; transition:transform .25s,border-color .25s; }
.card:hover { transform:translateY(-4px); border-color:var(--gold); }
.card-top { display:flex; justify-content:space-between; gap:15px; color:var(--gold); font-size:10px; letter-spacing:.16em; }
.card h3 { font:700 21px 'Manrope',sans-serif; margin:24px 0 10px; }
.card p { color:var(--muted); line-height:1.8; font-size:13px; }
.card-detail { color:var(--green); font:600 13px 'Manrope',sans-serif; margin-top:20px; }
.skills-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:16px; }
.skill-card { background:var(--panel); border:1px solid var(--line); padding:25px; }
.skill-card h3 { color:var(--gold); font-size:11px; letter-spacing:.16em; }
.skill-card .subtitle { color:var(--muted); font:italic 16px 'Playfair Display',serif; margin-bottom:25px; }
.skill-item { padding:12px 0; border-top:1px solid var(--line); display:flex; justify-content:space-between; gap:12px; font-size:12px; }
.skill-item span:last-child { color:var(--green); font-size:10px; white-space:nowrap; }
.project-card { background:linear-gradient(120deg,var(--panel2),var(--panel)); border:1px solid var(--line); padding:38px; }
.project-card h3 { font:700 clamp(24px,4vw,38px) 'Manrope',sans-serif; margin:22px 0 12px; }
.project-card p { color:var(--muted); line-height:1.9; max-width:700px; }
.tags { display:flex; gap:8px; flex-wrap:wrap; margin-top:22px; }
.tag { border:1px solid var(--line); padding:7px 10px; color:var(--green); font-size:10px; }
.empty-note { color:var(--muted); border:1px dashed var(--line); padding:22px; font-size:13px; line-height:1.8; }
.activity-list { display:grid; gap:12px; }
.activity { display:flex; justify-content:space-between; gap:20px; padding:22px; background:var(--panel); border:1px solid var(--line); }
.activity h3 { margin:0 0 7px; font:600 16px 'Manrope',sans-serif; }
.activity p { margin:0; color:var(--muted); font-size:13px; line-height:1.7; }
.activity span { color:var(--green); font-size:9px; letter-spacing:.12em; white-space:nowrap; }
.goal-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:15px; }
.goal { border-top:2px solid var(--gold); background:var(--panel); padding:25px; }
.goal small { color:var(--gold); letter-spacing:.2em; }
.goal h3 { font:700 19px 'Manrope',sans-serif; line-height:1.4; }
.goal p { color:var(--muted); font-size:13px; line-height:1.8; }
.interest-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:12px; }
.interest { background:var(--panel); border:1px solid var(--line); padding:20px; min-height:150px; }
.interest small { color:var(--gold); }
.interest h3 { font:600 15px 'Manrope',sans-serif; margin:18px 0 7px; }
.interest p { color:var(--muted); font-size:11px; line-height:1.7; }
.quote-section { text-align:center; background:linear-gradient(120deg,#102d2a,#142b31); padding:85px 20px; }
.quote-section .quote { font:italic 500 clamp(24px,4vw,42px)/1.4 'Playfair Display',serif; max-width:850px; margin:25px auto; color:#f4f5ef; }
.quote-section button { border:1px solid rgba(213,184,121,.5); background:transparent; color:#d5b879; padding:11px 16px; font-size:11px; }
.review-grid { display:grid; grid-template-columns:1fr 1fr; gap:30px; }
.review-form { background:var(--panel); padding:27px; border:1px solid var(--line); }
.review-form label { display:block; font-size:11px; color:var(--green); margin:16px 0 8px; }
.review-form input,.review-form textarea {
  width:100%; padding:13px; border:1px solid var(--line); background:var(--bg);
  color:var(--text); outline:none; border-radius:2px;
}
.review-form textarea { min-height:110px; resize:vertical; }
.review-form input:focus,.review-form textarea:focus { border-color:var(--gold); }
.review-form button { margin-top:17px; }
.stars { display:flex; gap:7px; }
.stars button { border:0; background:transparent; color:var(--gold); font-size:25px; padding:0; margin:0; }
.form-note { color:var(--muted); font-size:11px; line-height:1.7; }
.contact-grid { display:grid; grid-template-columns:1fr 1fr; gap:35px; }
.contact-email { color:var(--green); font:600 clamp(17px,3vw,25px) 'Manrope',sans-serif; overflow-wrap:anywhere; }
.contact-copy { color:var(--muted); line-height:1.9; }
.footer { border-top:1px solid var(--line); padding:35px 0; color:var(--muted); font-size:11px; }
.footer-inner { display:flex; justify-content:space-between; gap:20px; flex-wrap:wrap; }
.top-link { color:var(--gold); }
.mobile-menu { display:none; }
@media(max-width:900px) {
  .nav-links { display:none; }
  .menu-btn { display:block; }
  .mobile-menu { display:flex; flex-direction:column; position:absolute; top:76px; left:0; right:0; padding:18px 24px; background:var(--bg); border-bottom:1px solid var(--line); gap:17px; }
  .mobile-menu a { color:var(--muted); font-size:12px; text-transform:uppercase; letter-spacing:.1em; }
  .about-grid { grid-template-columns:1fr; gap:25px; }
  .skills-grid { grid-template-columns:1fr 1fr; }
  .interest-grid { grid-template-columns:repeat(2,1fr); }
  .hero-mark { right:-80px; opacity:.25; }
}
@media(max-width:600px) {
  .container { width:calc(100% - 34px); }
  .hero { min-height:720px; padding:130px 0 70px; }
  .hero h1 { font-size:clamp(43px,13vw,68px); }
  .hero-bottom { margin-top:50px; gap:15px; }
  .section { padding:75px 0; }
  .section-heading { display:block; margin-bottom:30px; }
  .section-intro { margin-top:17px; }
  .timeline-card { grid-template-columns:38px 1fr; padding:19px; gap:12px; }
  .timeline-meta { grid-column:2; text-align:left; }
  .cards,.skills-grid,.goal-grid,.review-grid,.contact-grid { grid-template-columns:1fr; }
  .interest-grid { grid-template-columns:1fr 1fr; }
  .activity { flex-direction:column; }
  .project-card { padding:25px; }
}
@media(prefers-reduced-motion:reduce) {
  *,*::before,*::after { scroll-behavior:auto!important; animation:none!important; transition:none!important; }
}
`;

function SectionTitle({
  index,
  title,
  intro,
}: {
  index: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <div className="section-index">{index} / THE JOURNEY</div>
        <h2>{title}</h2>
      </div>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}

function App() {
  const [light, setLight] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [ratings, setRatings] = useState([0, 0, 0]);
  const [reviewName, setReviewName] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [reviewSent, setReviewSent] = useState(false);

  const navItems = [
    ["About", "#about"],
    ["Academics", "#academics"],
    ["Achievements", "#achievements"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Vision", "#vision"],
    ["Contact", "#contact"],
  ];

  function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (ratings.some((rating) => rating === 0) || reviewText.trim().length < 10) {
      alert("Please select all three ratings and write at least 10 characters.");
      return;
    }
    // Frontend demonstration only. This does not send or publish a review.
    setReviewSent(true);
  }

  function copyQuote() {
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(quotes[quoteIndex]);
    }
  }

  return (
    <div className={`site ${light ? "light" : ""}`}>
      <style>{css}</style>

      <header className="nav">
        <div className="container nav-inner">
          <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
            MY<span>.</span>
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            {navItems.map(([label, href]) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              className="icon-btn"
              aria-label="Switch colour theme"
              onClick={() => setLight(!light)}
            >
              {light ? "☾" : "☼"}
            </button>
            <button
              className="menu-btn"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? "×" : "☰"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="mobile-menu" aria-label="Mobile navigation">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-mark" aria-hidden="true" />
          <div className="container hero-content">
            <div className="eyebrow">A PERSONAL ENGINEERING PORTFOLIO · BELAGAVI, INDIA</div>
            <h1>MALLU <span>YANKANCHI.</span></h1>
            <div className="hero-kicker">Beyond the Blueprint.</div>
            <p className="hero-copy">
              BUILDING IDEAS. ENGINEERING POSSIBILITIES.
              <br /><br />
              An aspiring Civil Engineer exploring the intersection of
              infrastructure, innovation, technology and sustainable development.
            </p>
            <div className="actions">
              <a className="btn primary" href="#about">Explore my journey ↗</a>
              <a className="btn secondary" href="#projects">View my projects</a>
              <a className="btn secondary" href="#contact">Connect with me</a>
            </div>
            <div className="hero-bottom">
              <span>Currently exploring</span>
              <b>Civil Engineering</b>
              <b>Technology</b>
              <b>Innovation</b>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container">
            <SectionTitle
              index="01"
              title="The person behind the plans."
              intro="A student, a learner and an aspiring engineer — building a foundation for the future, one idea at a time."
            />
            <div className="about-grid">
              <div className="profile-card">
                <div className="profile-monogram">MY</div>
                <small>THE BUILDER IN PROGRESS</small>
                <h3>Mallu Yankanchi</h3>
                <p>
                  First-year Civil Engineering student at KLS Gogte Institute
                  of Technology, Belagavi.
                </p>
                <div className="value-list">
                  <span className="pill">Curiosity</span>
                  <span className="pill">Learning</span>
                  <span className="pill">Innovation</span>
                </div>
              </div>
              <div className="about-copy">
                <p>
                  Hello, I'm <strong>Mallu Yankanchi</strong>, a Civil Engineering
                  student from Karnataka. I am interested in understanding how
                  structures, infrastructure and technology shape the world around us.
                </p>
                <p>
                  My journey is at the beginning. Alongside my engineering studies,
                  I am exploring information technology, web development and emerging
                  digital tools. I believe that a strong future is built through
                  consistent learning, practical experience and responsible ideas.
                </p>
                <p>
                  This portfolio is my evolving record of education, projects,
                  interests and the goals I am working towards.
                </p>
                <div className="value-list">
                  <span className="pill">Civil Engineering</span>
                  <span className="pill">Sustainable development</span>
                  <span className="pill">Technology</span>
                  <span className="pill">North Karnataka</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="academics">
          <div className="container">
            <SectionTitle
              index="02"
              title="An academic foundation."
              intro="Every milestone is a layer in the foundation. Here is the educational journey so far."
            />
            <div className="timeline">
              {academic.map((item) => (
                <article className="timeline-card" key={item.number}>
                  <div className="timeline-number">{item.number}</div>
                  <div>
                    <h3>{item.level}</h3>
                    <p><strong>{item.school}</strong></p>
                    <p>{item.place} · {item.year}</p>
                    <p>{item.marks}</p>
                  </div>
                  <div className="timeline-meta">
                    <strong>{item.percentage}</strong>
                    <span>{item.number === "03" ? "CURRENT" : "RESULT"}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="achievements">
          <div className="container">
            <SectionTitle
              index="03"
              title="Milestones, not finish lines."
              intro="A record of academic progress and personal milestones. The journey is still being written."
            />
            <div className="cards">
              {achievements.map((item) => (
                <article className="card" key={item.number}>
                  <div className="card-top">
                    <span>{item.category}</span>
                    <span>{item.number}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="card-detail">{item.detail}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="container">
            <SectionTitle
              index="04"
              title="A growing skill set."
              intro="An honest snapshot of areas being explored and developed. No unverified proficiency scores."
            />
            <div className="skills-grid">
              {skillGroups.map((group) => (
                <article className="skill-card" key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="subtitle">{group.subtitle}</div>
                  {group.skills.map((skill) => (
                    <div className="skill-item" key={skill}>
                      <span>{skill}</span>
                      <span>Exploring</span>
                    </div>
                  ))}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="container">
            <SectionTitle
              index="05"
              title="The project lab."
              intro="Ideas become meaningful when they are explored, designed and built. This is where projects take shape."
            />
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="card-top">
                  <span>{project.category}</span>
                  <span>{project.number} / FEATURED</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                </div>
                <p className="card-detail">{project.status}</p>
              </article>
            ))}
            <p className="empty-note" style={{ marginTop: 16 }}>
              More project entries, engineering drawings, photographs and demonstrations
              can be added as they are completed. No unfinished project is presented as
              a completed engineering achievement.
            </p>
          </div>
        </section>

        <section className="section" id="contribution">
          <div className="container">
            <SectionTitle
              index="06"
              title="Beyond engineering."
              intro="Engineering is also about people, communities and the environment we share."
            />
            <div className="activity-list">
              {activities.map((activity) => (
                <article className="activity" key={activity.title}>
                  <div>
                    <h3>{activity.title}</h3>
                    <p>{activity.text}</p>
                  </div>
                  <span>{activity.status}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="vision">
          <div className="container">
            <SectionTitle
              index="07"
              title="A vision under construction."
              intro="The future is not a finished blueprint. It is a direction shaped by learning and action."
            />
            <div className="goal-grid">
              {goals.map((goal) => (
                <article className="goal" key={goal.period}>
                  <small>{goal.period}</small>
                  <h3>{goal.title}</h3>
                  <p>{goal.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="interests">
          <div className="container">
            <SectionTitle
              index="08"
              title="Curiosity beyond the classroom."
              intro="Interests that inspire new perspectives, new questions and new ideas."
            />
            <div className="interest-grid">
              {interests.map(([number, title, description]) => (
                <article className="interest" key={number}>
                  <small>{number}</small>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="quote-section">
          <div className="eyebrow">A THOUGHT TO BUILD BY</div>
          <div className="quote">“{quotes[quoteIndex]}”</div>
          <button onClick={() => setQuoteIndex((quoteIndex + 1) % quotes.length)}>
            Discover another thought ↗
          </button>
          <button style={{ marginLeft: 10 }} onClick={copyQuote}>
            Copy quotation
          </button>
        </section>

        <section className="section" id="reviews">
          <div className="container">
            <SectionTitle
              index="09"
              title="Your perspective matters."
              intro="Feedback can help improve this portfolio as it grows."
            />
            <div className="review-grid">
              <div>
                <h3 style={{ fontFamily: "Manrope" }}>Help improve the experience.</h3>
                <p className="contact-copy">
                  Share your thoughts about the design, content and overall experience.
                  This frontend demonstration does not transmit or publish submissions.
                </p>
                <p className="form-note">
                  Backend review storage, moderation and public review display still
                  need to be connected to a secure database.
                </p>
              </div>
              <form className="review-form" onSubmit={submitReview}>
                {reviewSent ? (
                  <>
                    <h3>Thank you for your feedback.</h3>
                    <p className="form-note">
                      This was a local demonstration only. Your review has not been
                      sent to Mallu or stored in a database.
                    </p>
                    <button className="btn secondary" type="button" onClick={() => {
                      setReviewSent(false);
                      setRatings([0, 0, 0]);
                      setReviewText("");
                      setReviewName("");
                    }}>Write another review</button>
                  </>
                ) : (
                  <>
                    <h3 style={{ marginTop: 0 }}>Share your feedback</h3>
                    {["Website design", "Content quality", "Overall experience"].map((label, index) => (
                      <div key={label}>
                        <label>{label} — {ratings[index] || "Not rated"}</label>
                        <div className="stars" role="group" aria-label={`${label} rating`}>
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              type="button"
                              key={star}
                              aria-label={`${star} stars`}
                              aria-pressed={ratings[index] === star}
                              onClick={() => setRatings((old) => old.map((value, i) => i === index ? star : value))}
                              style={{ opacity: ratings[index] >= star ? 1 : .35 }}
                            >★</button>
                          ))}
                        </div>
                      </div>
                    ))}
                    <label htmlFor="review-name">Name (optional)</label>
                    <input id="review-name" value={reviewName} onChange={(e) => setReviewName(e.target.value)} placeholder="Your name" />
                    <label htmlFor="review-text">Your review</label>
                    <textarea id="review-text" value={reviewText} maxLength={500} onChange={(e) => setReviewText(e.target.value)} placeholder="What did you think of the portfolio?" required />
                    <p className="form-note">{reviewText.length}/500 characters · Demo only</p>
                    <button className="btn primary" type="submit">Preview submission ↗</button>
                  </>
                )}
              </form>
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="container">
            <SectionTitle
              index="10"
              title="Let's connect."
              intro="For conversations, collaboration, learning opportunities and meaningful ideas."
            />
            <div className="contact-grid">
              <div>
                <div className="eyebrow">EMAIL</div>
                <p className="contact-email">
                  <a href="mailto:malluyankachi4@gmail.com">malluyankachi4@gmail.com</a>
                </p>
                <p className="contact-copy">
                  Based in Karnataka, India. Academic journey at KLS Gogte Institute
                  of Technology, Belagavi.
                </p>
                <a className="btn primary" href="mailto:malluyankachi4@gmail.com?subject=Hello%20Mallu">
                  Send an email ↗
                </a>
              </div>
              <div className="profile-card">
                <small>THE BRAND STATEMENT</small>
                <h3 style={{ font: "italic 500 27px 'Playfair Display'", lineHeight: 1.5 }}>
                  “Every great structure begins with a vision. Every extraordinary
                  future begins with the courage to build.”
                </h3>
                <p>MALLU YANKANCHI · BEYOND THE BLUEPRINT</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} MALLU YANKANCHI</span>
          <span>BEYOND THE BLUEPRINT.</span>
          <a className="top-link" href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default App;