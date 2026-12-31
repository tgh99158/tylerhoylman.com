export default function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <div className="flex items-center gap-3 font-mono text-[0.72rem] tracking-[0.2em] uppercase">
          <span className="relative flex h-5 w-5 items-center justify-center">
            <span className="absolute inset-0 rounded-full border border-line-bright" />
            <span className="h-1 w-1 rounded-full bg-signal" />
          </span>
          <span className="text-ink-dim">Tyler Hoylman</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[0.68rem] tracking-[0.16em] text-ink-faint uppercase">
          <span className="text-signal">A</span>
          <span>udit</span>
          <span className="text-signal">A</span>
          <span>nalytics</span>
          <span className="text-signal">A</span>
          <span>utomation</span>
          <span className="text-signal">A</span>
          <span>I</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[0.7rem] text-ink-faint">
          <a href="/portfolio" className="transition-colors hover:text-signal">
            Portfolio
          </a>
          <a href="/projects" className="transition-colors hover:text-signal">
            Projects
          </a>
          <a
            href="https://github.com/tgh99158"
            className="transition-colors hover:text-signal"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/tylerhoylman"
            className="transition-colors hover:text-signal"
          >
            LinkedIn
          </a>
          <a
            href="mailto:tyler@tylerhoylman.com"
            className="transition-colors hover:text-signal"
          >
            Email
          </a>
          <a
            href="tel:+16783736033"
            className="transition-colors hover:text-signal"
          >
            678.373.6033
          </a>
        </div>
      </div>
    </footer>
  );
}
