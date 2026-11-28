import * as React from "react";
import { Menu, ArrowUpRight } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetDescription } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export type ResolvedNavItem = { label: string; href: string; desc?: string; children?: ResolvedNavItem[] };

type Props = {
  items: ResolvedNavItem[];
  currentPath: string;
  labels: { menu: string; close: string; join: string; switchTo: string; switchHref: string; switchLang: string };
  joinHref: string;
};

const isActive = (href: string, current: string) => (href === "/" || href === "/de/" ? current === href : current.startsWith(href));

/** Desktop navigation with dropdown panels. */
export function DesktopNav({ items, currentPath }: Pick<Props, "items" | "currentPath">) {
  return (
    <NavigationMenu viewport={false} className="hidden lg:flex">
      <NavigationMenuList className="gap-0.5">
        {items.map((item) =>
          item.children ? (
            <NavigationMenuItem key={item.href}>
              <NavigationMenuTrigger
                className={cn(
                  "h-9 bg-transparent px-3 text-[0.95rem] font-medium text-foreground/80 hover:text-foreground data-[state=open]:bg-accent/70",
                  item.children.some((c) => isActive(c.href, currentPath)) && "text-foreground",
                )}
              >
                {item.label}
              </NavigationMenuTrigger>
              <NavigationMenuContent className="!rounded-xl !border-border !p-2 shadow-[0_18px_40px_-18px_rgba(49,26,37,0.35)]">
                <ul className="grid w-[24rem] gap-0.5">
                  {item.children.map((c) => (
                    <li key={c.href}>
                      <NavigationMenuLink asChild>
                        <a
                          href={c.href}
                          aria-current={currentPath === c.href ? "page" : undefined}
                          className="group block rounded-lg px-3 py-2.5 hover:bg-accent focus-visible:bg-accent aria-[current=page]:bg-accent/60"
                        >
                          <span className="block text-[0.95rem] font-semibold text-foreground">{c.label}</span>
                          {c.desc && <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">{c.desc}</span>}
                        </a>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          ) : (
            <NavigationMenuItem key={item.href}>
              <NavigationMenuLink asChild>
                <a
                  href={item.href}
                  aria-current={isActive(item.href, currentPath) ? "page" : undefined}
                  className="relative inline-flex h-9 items-center rounded-md px-3 text-[0.95rem] font-medium text-foreground/80 hover:bg-accent/60 hover:text-foreground aria-[current=page]:text-foreground aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-3 aria-[current=page]:after:-bottom-[0.9rem] aria-[current=page]:after:h-0.5 aria-[current=page]:after:bg-primary"
                >
                  {item.label}
                </a>
              </NavigationMenuLink>
            </NavigationMenuItem>
          ),
        )}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

/** Mobile navigation in a sheet. */
export function MobileNav({ items, currentPath, labels, joinHref }: Props) {
  const [open, setOpen] = React.useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className="inline-flex size-10 items-center justify-center rounded-md text-foreground hover:bg-accent lg:hidden"
        aria-label={labels.menu}
      >
        <Menu className="size-5" />
      </SheetTrigger>
      <SheetContent side="right" className="w-[min(22rem,100vw)] overflow-y-auto p-0">
        <SheetHeader className="border-b px-5 py-4">
          <SheetTitle className="text-left text-base font-semibold">{labels.menu}</SheetTitle>
          <SheetDescription className="sr-only">{labels.menu}</SheetDescription>
        </SheetHeader>
        <nav className="px-3 py-3">
          <ul className="grid gap-1">
            {items.map((item) => (
              <li key={item.href}>
                {item.children ? (
                  <div className="py-1">
                    <p className="px-3 pt-2 pb-1 text-sm font-semibold text-muted-foreground">{item.label}</p>
                    <ul>
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <a
                            href={c.href}
                            onClick={() => setOpen(false)}
                            aria-current={currentPath === c.href ? "page" : undefined}
                            className="block rounded-md px-3 py-2 text-[1.02rem] hover:bg-accent aria-[current=page]:font-semibold aria-[current=page]:text-primary"
                          >
                            {c.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(item.href, currentPath) ? "page" : undefined}
                    className="block rounded-md px-3 py-2 text-[1.02rem] font-medium hover:bg-accent aria-[current=page]:text-primary"
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-4 grid gap-2 border-t px-3 pt-4">
            <a href={joinHref} className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-4 font-semibold text-primary-foreground hover:bg-berry">
              {labels.join}
            </a>
            <a href={labels.switchHref} hrefLang={labels.switchLang} lang={labels.switchLang} className="inline-flex h-11 items-center justify-center gap-1 rounded-md border px-4 font-medium hover:bg-accent">
              {labels.switchTo}
              <ArrowUpRight className="size-4 opacity-0" aria-hidden />
            </a>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
