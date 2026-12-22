import { useEffect, useState } from "react";

export default function Footer() {
  const [time, setTime] = useState("");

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
    <footer className="shell pb-10">
      <div className="flex flex-col gap-2 text-[12px] tracking-[-0.01em] text-[var(--faint)] sm:flex-row sm:items-center sm:justify-between">
        <p>Damietta, Egypt{time ? ` · ${time}` : ""}</p>
        <a href="#top" className="transition-colors duration-300 hover:text-[var(--ink)]">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
