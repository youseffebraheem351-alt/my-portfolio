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
    <footer className="border-t border-line py-8">
      <div className="shell flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-soft">
          © {new Date().getFullYear()} Youssef Ebraheem Ahmed
        </p>
        <div className="flex items-center gap-5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-soft">
          <span>Damietta, EG · {time}</span>
          <a href="#top" className="link-underline text-ink">
            Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
