"use client";
import { useEffect, useRef, useState } from "react";
import { useLang } from "./LangProvider";
import { CONFIG, PROJECTS, Project } from "@/data/content";

export function About() {
  const { t } = useLang();
  return (
    <section id="about" className="alt about">
      <div className="wrap two">
        <div><h2>{t.a_h}</h2>{t.a_p.map((p) => <p key={p}>{p}</p>)}</div>
        <ul>{t.a_l.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
    </section>
  );
}

export function Experience() {
  const { t } = useLang();
  return (
    <section id="experience">
      <div className="wrap">
        <h2>{t.e_h}</h2>
        <p className="lead">{t.e_lead}</p>
        <div className="two">
          <div><div className="sub">{t.e_sub}</div><ul className="timeline">{t.e_l.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div>
            <div className="sub">{t.s_sub}</div>
            <div className="grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
              {t.sk.map((s) => <div className="card" key={s[0]}><h3>{s[0]}</h3><p>{s[1]}</p></div>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Modal({ p, onClose }: { p: Project; onClose: () => void }) {
  const { lang, t } = useLang();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { ref.current?.showModal(); }, []);
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}>
      <button className="x" aria-label="Close" onClick={() => ref.current?.close()}>×</button>
      <h3>{p.title[lang]}</h3>
      <div className="status">{p.status[lang]}</div>
      <p>{p.desc[lang]}</p>
      {p.images.length || p.video ? (
        <div className="gal">
          {p.images.map((s) => <img key={s} src={s} alt={p.title[lang]} loading="lazy" />)}
          {p.video && <video src={p.video} controls />}
        </div>
      ) : <div className="ph">{t.p_media}</div>}
      {p.facts && <ul className="facts">{p.facts[lang].map((x) => <li key={x}>{x}</li>)}</ul>}
      <div className="sub">{t.p_parts}</div>
      <div className="chips" style={{ marginBottom: 16 }}>{p.parts[lang].map((x) => <span className="chip" key={x}>{x}</span>)}</div>
      <div className="sub">{t.p_tech}</div>
      <div className="chips">{p.tech.map((x) => <span className="chip" key={x}>{x}</span>)}</div>
    </dialog>
  );
}

export function Projects() {
  const { lang, t } = useLang();
  const [open, setOpen] = useState<Project | null>(null);
  return (
    <section id="projects" className="alt">
      <div className="wrap">
        <h2>{t.p_h}</h2>
        <p className="lead">{t.p_lead}</p>
        <div className="grid">
          {PROJECTS.map((p) => (
            <button key={p.id} className="card proj" onClick={() => setOpen(p)}>
              {p.images[0] && <img className="cov" src={p.images[0]} alt="" loading="lazy" />}
              <h3>{p.title[lang]}</h3>
              <span className="status">{p.status[lang]}</span>
              <p>{p.desc[lang]}</p>
              <div className="chips">{p.tech.slice(0, 4).map((x) => <span className="chip" key={x}>{x}</span>)}</div>
              <span className="more">{t.p_more} {lang === "ar" ? "←" : "→"}</span>
            </button>
          ))}
        </div>
        {open && <Modal p={open} onClose={() => setOpen(null)} />}
      </div>
    </section>
  );
}

export function Education() {
  const { lang, t } = useLang();
  return (
    <section id="education" className="edu">
      <div className="wrap">
        <h2>{t.ed_h}</h2>
        <div className="card">
          <h3>{t.ed_deg}</h3>
          <p>{t.ed_yr}</p>
          <p style={{ marginTop: 10 }}>{CONFIG.institution[lang] || t.ed_inst}</p>
          <p>{t.ed_more}</p>
        </div>
      </div>
    </section>
  );
}

const icons: Record<string, string> = {
  email: "M3 6h18v12H3zM3 7l9 7 9-7",
  whatsapp: "M4 20l1.5-4.5A8 8 0 1 1 9 19z",
  linkedin: "M5 9v10M5 5v1M10 19v-10M10 13a4 4 0 0 1 8 0v6",
};

export function Contact() {
  const { t } = useLang();
  const [note, setNote] = useState("");
  const links = [
    { k: "email", href: CONFIG.email && `mailto:${CONFIG.email}`, label: CONFIG.email },
    { k: "whatsapp", href: CONFIG.whatsapp, label: "WhatsApp" },
    { k: "linkedin", href: CONFIG.linkedin, label: "LinkedIn" },
  ].filter((l) => l.href);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const g = (k: string) => String(f.get(k) || "").trim();
    if (!g("name") || !g("subject") || !g("message") || !/^\S+@\S+\.\S+$/.test(g("email"))) { setNote(t.f_err); return; }
    if (!CONFIG.email) { setNote(t.f_noemail); return; }
    const body = `${g("message")}\n\n— ${g("name")} (${g("email")})`;
    window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(g("subject"))}&body=${encodeURIComponent(body)}`;
    setNote(t.f_ok);
  }

  return (
    <section id="contact" className="alt">
      <div className="wrap two">
        <div>
          <h2>{t.c_h}</h2>
          <p className="lead">{t.c_lead}</p>
          <div className="links2">
            {links.length ? links.map((l) => (
              <a key={l.k} href={l.href} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[l.k]} /></svg><span>{l.label}</span>
              </a>
            )) : <p className="note">{t.c_none}</p>}
          </div>
        </div>
        <form onSubmit={onSubmit} noValidate>
          <label><span>{t.f_name}</span><input name="name" required autoComplete="name" /></label>
          <label><span>{t.f_email}</span><input name="email" type="email" required autoComplete="email" /></label>
          <label><span>{t.f_subj}</span><input name="subject" required /></label>
          <label><span>{t.f_msg}</span><textarea name="message" rows={5} required /></label>
          <button className="btn p" type="submit">{t.f_send}</button>
          <p className="note" role="status">{note}</p>
        </form>
      </div>
    </section>
  );
}
