import { Phone } from "lucide-react";
import { navLinks, site } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-iron/10 bg-white">
      <Container className="flex h-[76px] items-center justify-between gap-4 md:h-[84px]">
        <a href="#top" aria-label="CS Septic & Services, back to top">
          <Logo
            variant="ink"
            height={64}
            sizes={Math.round((72 * 720) / 372)}
            className="md:h-[72px] md:w-auto"
          />
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm font-semibold">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="py-2 text-iron/80 underline-offset-8 transition-colors hover:text-iron hover:underline hover:decoration-amber hover:decoration-4"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Below lg: one amber call button that carries the number. */}
        <Button href={site.phoneHref} className="lg:hidden">
          <Phone size={18} strokeWidth={2.5} aria-hidden="true" />
          <span className="sm:hidden">Call</span>
          <span className="hidden sm:inline">Call {site.phoneDisplay}</span>
        </Button>

        {/* lg and up: the number as plain, readable text beside the estimate button. */}
        <div className="hidden items-center gap-6 lg:flex">
          <a
            href={site.phoneHref}
            className="group flex flex-col items-end leading-none"
          >
            <span className="text-[0.7rem] font-bold tracking-[0.14em] text-steel-dark uppercase">
              Call us
            </span>
            <span className="display-type mt-1 text-[1.65rem] transition-colors group-hover:text-steel-dark">
              {site.phoneDisplay}
            </span>
          </a>
          <Button href="#estimate">Request an estimate</Button>
        </div>
      </Container>
    </header>
  );
}
