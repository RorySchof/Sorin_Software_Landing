import { navigation, site } from "@/lib/content";
import { Mark } from "@/components/Mark";

export function Header() {
  return (
    <header className="bg-dark text-paper lg:hidden">
      <div className="flex items-center justify-between gap-4 px-5 py-4">
        <a href="#top" className="flex items-center gap-3 text-paper no-underline">
          <Mark className="h-7 w-7 text-sage" />
          <span className="font-display text-[0.72rem] font-semibold tracking-[0.12em] whitespace-nowrap uppercase sm:text-sm">
            {site.name}
          </span>
        </a>
        <nav aria-label="Primary">
          <ul className="flex gap-4 text-sm text-paper/75">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-paper">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
