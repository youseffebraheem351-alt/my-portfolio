import { useEffect, useState } from "react";

export default function Footer() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Africa/Cairo",
      }).format(new Date());

    setTime(format());
    const id = window.setInterval(() => setTime(format()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer className="pb-8 pt-2">
      <div className="shell flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
          © {new Date().getFullYear()} Youssef Ebraheem Ahmed
        </p>
        <div className="mono flex items-center gap-4 text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
          <span>Damietta, EG · {time}</span>
          <a href="#top" className="link-underline text-[var(--text)]">
            Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
