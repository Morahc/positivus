import Logo from "@/assets/Logo";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const nav = [
  {
    label: "Home",
    href: "#home",
  },
  {
    label: "Services",
    href: "#services",
  },
  {
    label: "Team",
    href: "#team",
  },
  {
    label: "Testimonials",
    href: "#testimonials",
  },
  {
    label: "Contact",
    href: "#contact",
  },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-md z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-4 lg:px-8">
        <h1 className="flex items-center gap-1 lg:gap-3">
          <Logo className="bg-black size-6 lg:size-10" />
          Positivus
        </h1>

        <nav className="hidden lg:block">
          <ul className="flex items-center gap-10 text-xl">
            {nav.map((item) => (
              <li className="py-4" key={item.label}>
                <a className="flex" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <Button variant="outline">Request a quote</Button>
            </li>
          </ul>
        </nav>

        {/* Mobile nav */}
        <nav
          className={cn(
            "fixed top-0 left-0 w-full h-screen overflow-hidden bg-white z-50 p-4 transition-transform duration-300 transform flex flex-col gap-8 lg:hidden",
            open ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="flex items-center justify-between w-full">
            <h1 className="flex items-center gap-1 lg:gap-3">
              <Logo className="bg-black size-6 lg:size-10" />
              Positivus
            </h1>
            <Button variant="link" onClick={() => setOpen(false)}>
              <X className="text-black size-5" />
            </Button>
          </div>
          <ul className="w-full text-lg divide-y-2 divide-dark">
            {nav.map((item) => (
              <li className="py-4" key={item.label} onClick={() => setOpen(false)}>
                <a className="flex" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <Button onClick={() => setOpen(false)}>Book a consultation</Button>
        </nav>

        <Button className="lg:hidden" variant="link" onClick={() => setOpen((open) => !open)}>
          <Menu className="size-8 text-black" />
        </Button>
      </div>
    </header>
  );
}
