import { navigation, site } from "@/lib/content";
import { Mark } from "@/components/Mark";

export function Spine() {
  return (
    <aside className="sticky top-0 hidden h-screen w-[4.75rem] shrink-0 flex-col items-center justify-between border-r border-line py-6 lg:flex">
      <a href="#top" aria-label={site.name} className="text-sage-deep">
        <Mark className="h-8 w-8" />
      </a>
      <p className="spine-label font-display text-[0.72rem] font-semibold text-ink">
        {site.name}
      </p>
      <nav aria-label="Primary">
        <ul className="flex flex-col items-center gap-5 text-[0.72rem] tracking-[0.16em] text-muted uppercase">
          {navigation.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="spine-label hover:text-ink">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
