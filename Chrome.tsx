"use client";
import { useEffect, useState } from "react";
import { useLang } from "./LangProvider";

export function Header() {
  const { lang, t, toggle } = useLang();
  const links: [string, string][] = [["about", t.n_about], ["experience", t.n_exp], ["projects", t.n_proj], ["education", t.n_edu], ["contact", t.n_contact]];
  return (
    <header>
      <nav className="wrap">
        <a className="logo" href="#home">Yassin <b>Abdo</b></a>
        <div className="links">{links.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</div>
        <button className="lang" onClick={toggle} aria-label="Switch language">{lang === "ar" ? "English" : "العربية"}</button>
      </nav>
    </header>
  );
}

export function Footer() {
  const { t } = useLang();
  return <footer><div className="wrap">© {new Date().getFullYear()} Yassin Abdo · {t.foot}</div></footer>;
}

export function BackToTop() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const f = () => setOn(window.scrollY > 500);
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return <button id="top" className={on ? "on" : ""} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0 })}>↑</button>;
}
