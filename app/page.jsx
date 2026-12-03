import Link from "next/link";
import { SiteIcon } from "./components";

const principles = [
  ["01","Minimal foundation","Start with essential components and keep the base system lean."],
  ["02","Transparency","Prefer understandable tools, readable configuration, and open development."],
  ["03","User control","Give users clear choices over their systems and how they are configured."],
  ["04","Practical performance","Treat efficiency as an engineering goal, not a marketing slogan."]
];

export default function Home() {
  return <>
    <section className="welcome-box">
      <div className="welcome-copy">
        <p className="overline">AN INDEPENDENT LINUX DISTRIBUTION</p>
        <h1>BlueHat Linux — <em>Built with purpose.</em></h1>
        <p className="lead">BlueHat is an independent Linux distribution project with a simple goal: build a system that is understandable, efficient, and gives control back to its users.</p>
        <div className="button-row"><Link className="old-button gold" href="/about">Discover BlueHat »</Link><a className="old-button" href="https://github.com/BlueHatLabs/BlueHat">Source code »</a></div>
        <p className="release-line"><span className="status-label">EARLY DEVELOPMENT</span> The first public release is not available yet.</p>
      </div>
      <div className="welcome-image"><div className="text-center"><div className="text-6xl text-[#315d83] mb-2">▣</div><b className="text-[#345978]">BLUEHAT LINUX</b><div className="text-xs text-slate-500">A system built in the open</div></div></div>
    </section>
    <div className="section-heading"><h2><SiteIcon glyph="▤"/> Welcome to BlueHat</h2><Link href="/about">About the project »</Link></div>
    <div className="home-columns">
      <section className="text-panel">
        <p>BlueHat is being developed as an independent distribution, not as a re-skinned desktop or a collection of unnecessary extras. The project puts the foundations first: a clear system design, carefully selected components, and a small, maintainable base.</p>
        <p>We are working in the open and documenting the decisions along the way. BlueHat is still under active development; details may change before the first release.</p>
        <div className="section-heading"><h2><SiteIcon glyph="⚙"/> Project principles</h2><Link href="/features">All principles »</Link></div>
        <div className="principle-grid">{principles.map(([num,title,desc])=><article className="principle" key={num}><b>{num}</b><h3>{title}</h3><p>{desc}</p></article>)}</div>
      </section>
      <aside>
        <div className="sidebox"><h3><SiteIcon glyph="▣"/> Project information</h3><ul><li><b>Status:</b> Early development</li><li><b>Type:</b> Independent Linux distribution</li><li><b>Source:</b> <a href="https://github.com/BlueHatLabs/BlueHat">GitHub repository</a></li><li><b>Release:</b> Not published</li></ul></div>
        <div className="sidebox"><h3><SiteIcon glyph="▧"/> Explore BlueHat</h3><ul><li><Link href="/downloads">Download status »</Link></li><li><Link href="/documentation">Documentation »</Link></li><li><Link href="/development">Development »</Link></li><li><Link href="/news">News and announcements »</Link></li></ul></div>
      </aside>
    </div>
  </>;
}
