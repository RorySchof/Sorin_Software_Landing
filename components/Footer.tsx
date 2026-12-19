import { site, urls } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="flex flex-col gap-4 px-5 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <p>
          {site.name}
          <span className="text-quiet"> · {site.founder}</span>
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a href={urls.linkedin} rel="noreferrer" target="_blank">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={urls.github} rel="noreferrer" target="_blank">
              GitHub
            </a>
          </li>
          <li>© {new Date().getFullYear()}</li>
        </ul>
      </div>
    </footer>
  );
}
