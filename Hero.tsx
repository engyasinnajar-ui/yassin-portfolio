"use client";
import { useLang } from "./LangProvider";

export default function Hero() {
  const { t } = useLang();
  return (
    <section className="hero">
      <div className="wrap">
        <div>
          <h1>{t.h_name}</h1>
          <div className="role">{t.h_role}</div>
          <p className="tag">{t.h_tag}</p>
          <p className="d">{t.h_desc}</p>
          <div className="btns flex flex-wrap gap-3">
            <a className="btn p" href="#projects">{t.b_proj}</a>
            <a className="btn s" href="#contact">{t.b_contact}</a>
          </div>
        </div>
        <svg className="diagram" viewBox="0 0 440 360" role="img" aria-label="Off-grid solar system: panels, charge controller, battery, inverter, loads">
<rect className="box" x="20" y="20" width="120" height="80" rx="10"/><path className="ic" d="M50 78l12-34h56l-12 34zM56 61h56M70 44l-6 34M92 44l-3 34"/><text x="80" y="118">Solar array</text>
<rect className="box" x="300" y="20" width="120" height="80" rx="10"/><path className="ic" d="M330 40h60v40h-60zM345 52l12 8-12 8M365 70h14"/><text x="360" y="118">Charge controller</text>
<rect className="box" x="300" y="200" width="120" height="80" rx="10"/><path className="ic" d="M335 232h50v26h-50zM385 240h8v10h-8zM348 238l-4 14h8l-4 12"/><text x="360" y="298">Battery bank</text>
<rect className="box" x="20" y="200" width="120" height="80" rx="10"/><path className="ic" d="M50 258v-24h60v24zM58 246q7-12 14 0t14 0t14 0"/><text x="80" y="298">Inverter</text>
<path className="flow" d="M140 60H300"/><path className="flow" d="M360 100V200"/><path className="flow" d="M300 240H140"/>
<path className="flow" d="M80 280V330H360"/><text x="220" y="350">Home loads</text>
</svg>
      </div>
    </section>
  );
}
