import Image from "next/image";
import ProjectsTyping from "./components/ProjectsTyping";

interface Project { name: string; url?: string; description: string; label?: string }
const projects: Project[] = [
  { name: "HORN", url: "https://horn.rs", description: "Affiliate marketplace for hunting gear — React, Postgres, Node." },
  { name: "3D Courts Designer", url: "https://design.courtsurfacespecialists.com", description: "3D visualization and design tool using Three.js." },
  { name: "Cotton Castle", url: "https://nextjs-cc-public.vercel.app/", description: "Print-on-demand T-shirt store with dynamic mockups and order flows." },
  { name: "DIY CA", url: "https://diycourt.ca", description: "Canadian ecommerce site built on Shopify (courts & accessories)." },
  { name: "City Hoops", url: "https://cityhoops.com", description: "US ecommerce site built on Shopify focused on basketball." },
  { name: "Court Surface Specialists", url: "https://courtsurfacespecialists.com", description: "Canadian construction company presence site built on Squarespace." },
];

export default function Page() {
  return (
    <main className="cv-wrapper">
      <div className="cv-shell">
        <aside className="cv-pane">
          <div className="cv-avatar">
            <Image style={{
              objectFit: "cover",
              width: "166px !important",
              height: "166px !important"
            }}src="https://urth1g.github.io/d0f105ffe3f49928e7f9ca227fa70fee.png" alt="Profile" width={166} height={166} className="rounded-[100%] h-[150px] hacker-portrait border border-foreground/30" />
          </div>
          <h1 className="cv-title">Djordje</h1>
          <p className="cv-role">Full Stack Developer</p>
          <p className="cv-blurb dim">Systems, scraping and tooling specialist delivering lean, reliable web products.</p>
          <section className="cv-block">
            <h2>Contact</h2>
            <ul className="cv-list">
              <li><span>Email</span><a href="mailto:jevremovicdjordje97@gmail.com">jevremovicdjordje97@gmail.com</a></li>
              <li><span>DOB</span><a>1997-02-11</a></li>
              <li><span>LinkedIn</span><a href="https://linkedin.com/in/djordje-jevremovic-b09a94175/" target="_blank" rel="noopener noreferrer">/in/djordje-jevremovic-b09a94175</a></li>
              <li><span>GitHub</span><a href="https://github.com/urth1gg" target="_blank" rel="noopener noreferrer">github.com/urth1gg</a></li>
            </ul>
          </section>
          <section className="cv-block">
            <h2>Skills</h2>
            <ul className="cv-tags">
              {['React','Next.js','TypeScript','Node.js','Rust','Go','Three.js','SQL'].map(tag => <li key={tag}>{tag}</li>)}
            </ul>
          </section>
        </aside>
        <section className="cv-main">
          <ProjectsTyping
            summary={`Full-Stack Developer with 7+ years of freelance experience and a 100% success rate across 25 projects. Delivered systems in Rust (anti-cheat, scraping), Go (task runners), JavaScript/TypeScript (search engines, admin panels), and Three.js (3D tools). Built full product platforms end-to-end, from backend architecture to frontend UI and infrastructure. Also experienced in WordPress and Shopify development, including custom (unpublished) plugins. Strong background in scripting with SourcePawn (CS:GO modding language similar to C), used for gameplay mechanics and server-side logic.`}
            projects={projects}
          />

          <div className="cv-block mt-8">
            <h2>Projects for Learning</h2>
            <div className="projects">
              <article className="proj">
                <header className="proj-header">
                  <h3>Advanced React Playground</h3>
                  <a className="proj-link" href="https://react-advanced-git-main-djordje-jevremvoics-projects.vercel.app/" target="_blank" rel="noopener noreferrer">Live</a>
                </header>
                <p className="proj-desc dim">Exploring features and patterns beyond everyday usage, with a focus on learning and showcasing best practices. Includes Suspense, lazy loading, concurrent rendering, custom hooks, context/reducer patterns, portals, compound components, and ref forwarding.</p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

