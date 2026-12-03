import "./globals.css";
import Link from "next/link";

export const metadata = {
  metadataBase: new URL("https://bluehatlabs.github.io"),
  title: { default: "BlueHat Linux", template: "%s — BlueHat Linux" },
  description: "BlueHat is an independent Linux distribution project focused on simplicity, performance, transparency and user control.",
  icons: { icon: "https://avatars.githubusercontent.com/u/364324752?s=200&v=4" },
  openGraph: { title: "BlueHat Linux", description: "An independent Linux distribution. Built in the open.", images: ["https://avatars.githubusercontent.com/u/364324752?s=200&v=4"] }
};

const nav = [
  ["Home", "/"], ["About", "/about"], ["Features", "/features"],
  ["Documentation", "/documentation"], ["Development", "/development"],
  ["News", "/news"], ["Downloads", "/downloads"]
];

function RetroIcon({ glyph, className = "" }) {
  return <span aria-hidden="true" className={`retro-icon ${className}`}>{glyph}</span>;
}

function Header() {
  return <>
    <div className="topline"><div className="site-width flex justify-between"><span>BLUEHAT LINUX PROJECT</span><span>Independent • Open Source • Community Driven</span></div></div>
    <header className="masthead"><div className="site-width masthead-inner">
      <Link href="/" className="brand"><img src="https://avatars.githubusercontent.com/u/364324752?s=200&v=4" alt="BlueHatLabs" width="72" height="72"/><span><strong>BlueHat</strong><small>LINUX DISTRIBUTION</small></span></Link>
      <div className="masthead-note"><b>Welcome to BlueHat</b><span>A Linux system built with purpose.</span></div>
    </div></header>
    <nav className="main-nav"><div className="site-width nav-inner">{nav.map(([label, href]) => <Link key={href} href={href} className={href === "/downloads" ? "nav-download" : ""}>{label}</Link>)}</div></nav>
    <div className="crumb-strip"><div className="site-width">You are here: <Link href="/">Home</Link> <span>»</span> The BlueHat Linux Project</div></div>
  </>;
}

function Footer() {
  return <footer className="site-footer"><div className="site-width footer-columns">
    <div><h3><RetroIcon glyph="▣"/> About BlueHat</h3><p>An independent Linux distribution project. Built in the open, with a focus on understandable foundations and user control.</p></div>
    <div><h3><RetroIcon glyph="▤"/> Project links</h3><ul><li><Link href="/about">About the project</Link></li><li><Link href="/documentation">Documentation</Link></li><li><Link href="/downloads">Download status</Link></li></ul></div>
    <div><h3><RetroIcon glyph="⚒"/> Get involved</h3><ul><li><a href="https://github.com/BlueHatLabs/BlueHat">Source repository</a></li><li><a href="https://github.com/BlueHatLabs/BlueHat/issues">Issue tracker</a></li><li><a href="https://github.com/BlueHatLabs">GitHub organization</a></li></ul></div>
  </div><div className="copyright"><div className="site-width flex justify-between"><span>Copyright © 2026 BlueHatLabs</span><span>BlueHat Linux — Independent distribution project</span></div></div></footer>;
}

export function SiteIcon({glyph, className}) { return <RetroIcon glyph={glyph} className={className}/>; }
export default function RootLayout({ children }) {
  return <html lang="en"><body><Header/><main className="site-width main-content">{children}</main><Footer/></body></html>;
}
