import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUp,
  Calculator,
  ChevronDown,
  Menu,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";

import pageHeroBackground from "@/assets/roopa-page-hero-bg.jpg";
import { WhatsAppStickyButton } from "@/components/whatsapp-sticky-button";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { loanProducts } from "@/data/wawa-finance-data";
import { createSmoothScrollController, type SmoothScrollController } from "@/lib/smooth-scroll";

const primaryPages = [
  { label: "Home", to: "/" as const },
  { label: "Products", to: "/products" as const },
  { label: "Calculators", to: "/tools" as const },
  { label: "Credit Score", to: "/credit-score" as const },
  { label: "About Us", to: "/about" as const },
  { label: "Insights", to: "/insights" as const },
  { label: "Contact", to: "/contact" as const },
];

export function BrandMark({
  light = false,
  showTagline = false,
}: {
  light?: boolean;
  showTagline?: boolean;
}) {
  return (
    <Link
      aria-label="Wawa Finance home"
      className="inline-flex shrink-0 items-center gap-2.5"
      to="/"
    >
      <span
        className={`wawa-gradient grid size-9 place-items-center rounded-xl font-display text-sm font-extrabold text-white shadow-xs ${
          light ? "ring-1 ring-white/20" : ""
        }`}
      >
        W
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-base font-extrabold tracking-tight sm:text-lg">
          <span className={light ? "text-white" : "text-[#5B0E2D]"}>WAWA</span>{" "}
          <span className={light ? "text-[#FF9E64]" : "text-[#EC742B]"}>FINANCE</span>
        </span>
        {showTagline ? (
          <span
            className={`mt-0.5 text-xs font-medium italic ${
              light ? "text-white/75" : "text-muted-foreground"
            }`}
          >
            It&apos;s All About Clarity
          </span>
        ) : null}
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const lastScrollYRef = useRef(0);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    setNavVisible(true);
    setMenuOpen(false);
    lastScrollYRef.current = typeof window !== "undefined" ? window.scrollY : 0;
  }, [pathname]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    lastScrollYRef.current = window.scrollY;

    function handleScroll() {
      const currentY = Math.max(0, window.scrollY);
      if (currentY <= 56) {
        setNavVisible(true);
        lastScrollYRef.current = currentY;
        return;
      }

      const delta = currentY - lastScrollYRef.current;
      if (delta > 6) {
        setNavVisible(false);
        setMenuOpen(false);
        lastScrollYRef.current = currentY;
      } else if (delta < -6) {
        setNavVisible(true);
        lastScrollYRef.current = currentY;
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isToolsActive = pathname === "/tools" || pathname === "/credit-score";
  const isAboutActive = pathname === "/about";
  const isGuidesActive = pathname === "/insights" || pathname === "/credit-score";

  return (
    <header
      className={`pointer-events-none fixed left-0 right-0 top-0 z-40 px-4 pt-3.5 transition-[translate,transform,opacity] duration-300 ease-out sm:px-6 lg:px-8 ${
        navVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
      }`}
    >
      <div
        className={`${
          navVisible ? "pointer-events-auto" : "pointer-events-none"
        } mx-auto flex min-h-[62px] max-w-6xl items-center justify-between gap-4 rounded-full border border-border/80 bg-white px-5 py-2 shadow-[0_8px_30px_rgb(91,14,45,0.09)] sm:px-7`}
      >
        <BrandMark />

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 text-sm font-medium lg:flex xl:gap-6"
        >
          <Link
            className={`transition-colors ${
              pathname === "/"
                ? "font-semibold text-[#EC742B]"
                : "text-foreground/85 hover:text-[#5B0E2D]"
            }`}
            to="/"
          >
            Home
          </Link>
          <Link
            className={`transition-colors ${
              pathname === "/products"
                ? "font-semibold text-[#EC742B]"
                : "text-foreground/85 hover:text-[#5B0E2D]"
            }`}
            to="/products"
          >
            Products
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger
              className={`inline-flex cursor-pointer items-center gap-1 outline-hidden transition-colors ${
                isToolsActive
                  ? "font-semibold text-[#EC742B]"
                  : "text-foreground/85 hover:text-[#5B0E2D]"
              }`}
            >
              <span>Tools</span>
              <ChevronDown aria-hidden="true" className="size-3.5 opacity-75" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" className="w-52 rounded-xl p-1.5">
              <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                <Link to="/tools">EMI Calculator</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                <Link search={{ mode: "budget" }} to="/tools">
                  Budget Loan Planner
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                <Link search={{ mode: "eligibility" }} to="/tools">
                  Eligibility Estimator
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                <Link to="/credit-score">Credit Score Readiness</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger
              className={`inline-flex cursor-pointer items-center gap-1 outline-hidden transition-colors ${
                isAboutActive
                  ? "font-semibold text-[#EC742B]"
                  : "text-foreground/85 hover:text-[#5B0E2D]"
              }`}
            >
              <span>About Us</span>
              <ChevronDown aria-hidden="true" className="size-3.5 opacity-75" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" className="w-52 rounded-xl p-1.5">
              <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                <Link to="/about">About Wawa Finance</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                <Link hash="how-it-works" to="/about">
                  How It Works
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                <Link hash="comparison" to="/about">
                  Comparison Principles
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger
              className={`inline-flex cursor-pointer items-center gap-1 outline-hidden transition-colors ${
                isGuidesActive
                  ? "font-semibold text-[#EC742B]"
                  : "text-foreground/85 hover:text-[#5B0E2D]"
              }`}
            >
              <span>Guides</span>
              <ChevronDown aria-hidden="true" className="size-3.5 opacity-75" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" className="w-52 rounded-xl p-1.5">
              <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                <Link to="/credit-score">Credit Score Tiers</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                <Link hash="beyond-borrowing" to="/products">
                  Insurance &amp; Banking
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                <Link hash="faq" to="/insights">
                  Common Questions
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link
            className={`transition-colors ${
              pathname === "/insights"
                ? "font-semibold text-[#EC742B]"
                : "text-foreground/85 hover:text-[#5B0E2D]"
            }`}
            to="/insights"
          >
            Blog
          </Link>
          <Link
            className={`transition-colors ${
              pathname === "/contact"
                ? "font-semibold text-[#EC742B]"
                : "text-foreground/85 hover:text-[#5B0E2D]"
            }`}
            to="/contact"
          >
            Contact
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            asChild
            className="wawa-gradient wawa-gradient-hover ui-btn-bounce hidden h-10 rounded-full border-0 px-6 text-xs font-extrabold tracking-wider uppercase text-white shadow-sm lg:inline-flex"
          >
            <Link to="/tools">Compare Loans</Link>
          </Button>
          <Button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className="rounded-full lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            size="icon"
            type="button"
            variant="outline"
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="pointer-events-auto mx-auto mt-2 max-w-6xl rounded-2xl border border-border bg-white p-4 shadow-xl lg:hidden"
        >
          <div className="grid gap-1">
            {primaryPages.map((item) => (
              <Link
                className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  pathname === item.to
                    ? "bg-brand-tint font-semibold text-primary"
                    : "text-foreground hover:bg-brand-tint hover:text-primary"
                }`}
                key={item.to}
                onClick={() => setMenuOpen(false)}
                to={item.to}
              >
                {item.label}
              </Link>
            ))}
            <Button
              asChild
              className="wawa-gradient wawa-gradient-hover mt-2 h-11 rounded-full border-0 text-xs font-extrabold tracking-wider uppercase text-white"
            >
              <Link onClick={() => setMenuOpen(false)} to="/tools">
                Compare Loans <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#340618] via-[#4A0A24] to-[#5B0E2D] pb-16 text-white sm:pb-0">
      <div aria-hidden="true" className="wawa-gradient h-1 w-full" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(circle,rgba(236,116,43,0.16)_0%,transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-7 sm:px-8 lg:px-10">
        <div className="grid gap-7 md:grid-cols-[minmax(0,1.25fr)_1fr_0.95fr] md:items-start lg:gap-10">
          <div className="max-w-md">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <BrandMark light showTagline />
              <Button
                asChild
                className="h-9 rounded-full border-0 bg-[#EC742B] px-4 text-xs font-bold tracking-wide uppercase text-white shadow-sm hover:bg-[#dc641d]"
              >
                <Link to="/tools">
                  Calculators <ArrowRight aria-hidden="true" className="size-3.5" />
                </Link>
              </Button>
            </div>

            <p className="mt-3 text-sm leading-6 text-white/80">
              Explore loan options, calculate EMIs and income eligibility privately in your browser,
              and compare lender terms with confidence.
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-semibold text-white/90">
                <ShieldCheck aria-hidden="true" className="size-3.5 text-[#FF9E64]" />
                100% Browser-Local
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-semibold text-white/90">
                <Calculator aria-hidden="true" className="size-3.5 text-[#FF9E64]" />
                Zero Data Collected
              </span>
            </div>
          </div>

          <nav aria-label="Footer loan shortcuts">
            <p className="font-display text-xs font-bold tracking-wider uppercase text-[#FFB07D]">
              Loan Calculators
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
              {loanProducts.map((product) => (
                <Link
                  className="inline-flex items-center gap-1.5 text-left text-white/80 transition-colors hover:text-[#FF9E64]"
                  key={product.name}
                  search={{ product: product.name }}
                  to="/tools"
                >
                  <ArrowRight aria-hidden="true" className="size-3 shrink-0 opacity-60" />
                  <span className="truncate">{product.name}</span>
                </Link>
              ))}
            </div>
          </nav>

          <nav aria-label="Footer navigation">
            <p className="font-display text-xs font-bold tracking-wider uppercase text-[#FFB07D]">
              Explore
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
              {primaryPages.map((item) => (
                <Link
                  className="text-white/80 transition-colors hover:text-[#FF9E64]"
                  key={item.to}
                  to={item.to}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </div>

        <p className="mt-5 rounded-lg border border-white/10 bg-black/20 px-3.5 py-2 text-xs leading-5 text-white/75">
          <span className="font-semibold text-white/90">Disclaimer:</span> Calculator figures and
          indicative rate ranges are for general planning only—not financial advice or a loan offer.
          Rates and approval are set by the lender.
        </p>
      </div>

      <div className="border-t border-white/12">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-3 text-xs text-white/75 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
          <span>© {new Date().getFullYear()} Wawa Finance. All rights reserved.</span>
          <span className="font-medium text-white/85">Clear choices. Confident next steps.</span>
        </div>
      </div>
    </footer>
  );
}

export function PageBanner({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/15 bg-[#2A0615] pb-12 pt-28 text-white sm:pb-14 sm:pt-32">
      <img
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center select-none"
        src={pageHeroBackground}
      />
      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8 lg:px-10" key={title}>
        <p className="ui-enter text-xs font-bold tracking-wider uppercase text-[#FFB07D]">
          {eyebrow}
        </p>
        <h1 className="ui-enter mx-auto mt-2.5 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="ui-enter-delayed mx-auto mt-4 max-w-2xl text-base leading-7 text-white/90 sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const scrollControllerRef = useRef<SmoothScrollController | null>(null);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    const controller = createSmoothScrollController((progress, scrollY) => {
      setScrollProgress(progress);
      setShowBackToTop(scrollY > 420);
    });
    scrollControllerRef.current = controller;
    return () => {
      controller.destroy();
      scrollControllerRef.current = null;
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <div
        aria-hidden="true"
        className="wawa-gradient pointer-events-none fixed left-0 right-0 top-0 z-50 h-[3px] origin-left transform-gpu transition-transform duration-75"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-3 focus:text-foreground"
        href="#main"
      >
        Skip to content
      </a>
      <SiteHeader />
      <WhatsAppStickyButton />
      <Link
        className="wawa-gradient wawa-gradient-hover ui-btn-bounce fixed right-0 top-1/2 z-30 hidden -translate-y-1/2 transform-gpu items-center gap-2 rounded-l-xl px-4 py-2.5 text-xs font-bold text-white shadow-lg md:inline-flex"
        to="/tools"
      >
        <Send aria-hidden="true" className="size-3.5" />
        <span>Quick EMI</span>
      </Link>
      <button
        aria-label="Scroll back to top"
        className={`wawa-gradient wawa-gradient-hover ui-btn-bounce fixed bottom-5 right-5 z-40 grid size-11 cursor-pointer place-items-center rounded-full text-white shadow-lg transition-all duration-300 transform-gpu ${
          showBackToTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
        onClick={() => scrollControllerRef.current?.scrollToY(0)}
        type="button"
      >
        <ArrowUp aria-hidden="true" className="size-5" />
      </button>
      <main className="flex-1" id="main">
        <div className="ui-page-enter" key={pathname}>
          {children}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
