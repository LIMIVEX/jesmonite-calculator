import { FTC_ORANGE } from '@/SiteHeader';

const PRODUCT_ITEMS = [
  { label: 'AC100 Eco-Resin', href: 'https://www.ftc-pro.com/ac100ecoresin' },
  { label: 'AC730 Micro-Concrete', href: 'https://www.ftc-pro.com/ac730microconcrete' },
];

const NAV_ITEMS = [
  { label: 'Products', href: 'https://www.ftc-pro.com/products' },
  { label: 'About', href: 'https://www.ftc-pro.com/about' },
  { label: 'Contact', href: 'https://www.ftc-pro.com/contact' },
  { label: 'Blog', href: 'https://www.ftc-pro.com/blog' },
  { label: 'Calculator', href: 'https://www.ftc-pro.com/calculator' },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border mt-20 bg-background">
      <div className="max-w-7xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-4 text-sm">
        <div className="space-y-3 md:col-span-1">
          <p className="font-display text-3xl text-foreground leading-[0.85]">
            FTC<br />PRO
          </p>
          <p className="text-muted-foreground leading-relaxed pt-2">
            The official U.S. distribution hub of Jesmonite eco-resin and micro-concrete materials.
          </p>
        </div>

        <div className="space-y-2 text-muted-foreground">
          <p className="text-foreground font-semibold mb-3">Visit / Contact</p>
          <p>20 42nd St NE, Suite C</p>
          <p>Auburn, WA 98002</p>
          <p>
            <a href="tel:8008548242" className="hover:text-foreground">
              (800) 854-8242
            </a>
          </p>
          <p className="pt-3" style={{ color: FTC_ORANGE }}>
            2025 Industry Choice Award
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-foreground font-semibold mb-3">Products</p>
          <ul className="space-y-2">
            {PRODUCT_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <p className="text-foreground font-semibold mb-3">Explore</p>
          <ul className="space-y-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-5 text-xs text-muted-foreground flex flex-col sm:flex-row gap-2 sm:gap-0 sm:justify-between">
          <p>© {new Date().getFullYear()} FTC Pro. All rights reserved.</p>
          <p>The official U.S. distribution hub of Jesmonite.</p>
        </div>
      </div>
    </footer>
  );
}
