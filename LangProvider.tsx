"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { T, Lang } from "@/data/content";

type Dict = typeof T.en;
const Ctx = createContext<{ lang: Lang; t: Dict; toggle: () => void }>({ lang: "en", t: T.en, toggle: () => {} });
export const useLang = () => useContext(Ctx);

export default function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  useEffect(() => {
    try { const s = localStorage.getItem("lang"); if (s === "ar" || s === "en") setLang(s); } catch {}
  }, []);
  useEffect(() => {
    const h = document.documentElement;
    h.lang = lang; h.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = lang === "ar" ? "ياسين عبده – مهندس ميكاترونكس" : "Yassin Abdo – Mechatronics Engineer";
  }, [lang]);
  const toggle = () => {
    const n: Lang = lang === "en" ? "ar" : "en";
    setLang(n);
    try { localStorage.setItem("lang", n); } catch {}
  };
  return <Ctx.Provider value={{ lang, t: T[lang] as unknown as Dict, toggle }}>{children}</Ctx.Provider>;
}
