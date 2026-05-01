import { useState } from 'react';
import { Menu, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const LOGO_URL =
  'https://images.squarespace-cdn.com/content/v1/672847c04912e646aba22523/762a6f56-91de-4dda-a651-3e7b18d23178/FTC+PRO+logo+K.jpg';

export const FTC_ORANGE = '#E55B27';

const PRODUCT_ITEMS = [
  { label: 'AC100 Eco-Resin', href: 'https://www.ftc-pro.com/ac100ecoresin' },
  { label: 'AC730 Micro-Concrete', href: 'https://www.ftc-pro.com/ac730microconcrete' },
];

const NAV_ITEMS: { label: string; href: string; current?: boolean }[] = [
  { label: 'About', href: 'https://www.ftc-pro.com/about' },
  { label: 'Contact', href: 'https://www.ftc-pro.com/contact' },
  { label: 'Blog', href: 'https://www.ftc-pro.com/blog' },
  { label: 'Calculator', href: 'https://www.ftc-pro.com/calculator', current: true },
];

function Wordmark() {
  return (
    <div className="font-display leading-[0.85] text-3xl">
      <div>FTC</div>
      <div>PRO</div>
    </div>
  );
}

function Logo() {
  const [failed, setFailed] = useState(false);
  if (failed) return <Wordmark />;
  return (
    <img
      src={LOGO_URL}
      alt="FTC PRO"
      className="h-14 w-auto"
      onError={() => setFailed(true)}
    />
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Award banner */}
      <div
        className="text-white text-center text-sm py-2.5 px-4"
        style={{ backgroundColor: FTC_ORANGE }}
      >
        Proud Recipient of the 2025 Industry Choice Award for Innovation in Decorative Concrete.{' '}
        <a
          href="https://www.ftc-pro.com/about"
          className="underline underline-offset-4 font-medium"
        >
          Learn more HERE
        </a>
      </div>

      <header className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between gap-6">
          <a href="https://www.ftc-pro.com/" className="flex items-center" aria-label="FTC Pro home">
            <Logo />
          </a>

          <nav className="hidden md:flex items-center gap-8 text-base">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1 hover:opacity-70 transition-opacity">
                  Products <ChevronDown className="w-4 h-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="min-w-56">
                {PRODUCT_ITEMS.map((p) => (
                  <DropdownMenuItem key={p.href} asChild>
                    <a href={p.href} className="cursor-pointer">
                      {p.label}
                    </a>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={item.current ? 'page' : undefined}
                className={`hover:opacity-70 transition-opacity ${
                  item.current ? 'font-semibold' : ''
                }`}
                style={item.current ? { color: FTC_ORANGE } : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle>
                  <span className="font-display text-xl">FTC PRO</span>
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col px-4 pb-6">
                <p className="py-3 text-xs uppercase tracking-[0.15em] text-muted-foreground border-b border-border">
                  Products
                </p>
                {PRODUCT_ITEMS.map((p) => (
                  <SheetClose asChild key={p.href}>
                    <a
                      href={p.href}
                      className="py-3 pl-4 text-sm border-b border-border text-muted-foreground hover:text-foreground"
                    >
                      {p.label}
                    </a>
                  </SheetClose>
                ))}
                {NAV_ITEMS.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <a
                      href={item.href}
                      aria-current={item.current ? 'page' : undefined}
                      className="py-3 text-sm border-b border-border hover:text-foreground"
                      style={
                        item.current
                          ? { color: FTC_ORANGE, fontWeight: 600 }
                          : { color: 'hsl(var(--muted-foreground))' }
                      }
                    >
                      {item.label}
                    </a>
                  </SheetClose>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>
    </>
  );
}
