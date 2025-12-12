"use client";

import { useState, useEffect } from "react";
import { Globe, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguage } from "@/contexts/language-context";
import { Language, dictionaries } from "@/lib/dictionaries";
import clsx from "clsx";

interface HeaderProps {
  onNavClick: (id: string) => void;
}

const navIds = ["home", "about", "skills", "projects"];

const Header: React.FC<HeaderProps> = ({ onNavClick }) => {
  const { language, setLanguage, dictionary } = useLanguage();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  const navItems = navIds.map((id) => ({
    id,
    label: dictionary.header[id as keyof typeof dictionary.header],
  }));

  const neonClass =
    "animate-[neonPulseNav_2s_ease-in-out_infinite,hueShift_20s_linear_infinite] transition-all duration-300 ease-in-out hover:[text-shadow:0_0_6px_#fff,0_0_10px_#fff,0_0_15px_#fff,0_0_21px_#0fa,0_0_30px_#0fa,0_0_40px_#0fa]";

  const activeClass = 
    "text-accent [text-shadow:0_0_4px_#fff,0_0_8px_#fff,0_0_12px_#fff,0_0_16px_#0fa,0_0_24px_#0fa,0_0_32px_#0fa] bg-accent/10";

  useEffect(() => {
    const handleObserver = (entries: IntersectionObserverEntry[]) => {
      let maxRatio = 0;
      let newActiveId = activeId;
      entries.forEach((entry) => {
        if (entry.intersectionRatio > maxRatio) {
          maxRatio = entry.intersectionRatio;
          newActiveId = entry.target.id;
        }
      });
      if (maxRatio > 0) {
        setActiveId(newActiveId);
      }
    };

    const observer = new IntersectionObserver(handleObserver, {
      root: null,
      rootMargin: "0px",
      threshold: [0, 0.25, 0.5, 0.75, 1],
    });

    navIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/40 backdrop-blur-xl border-b border-border/30 shadow-md">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavClick("home");
            }}
            className={clsx(
              "text-3xl font-extrabold font-headline text-primary tracking-tight",
              "animate-[neonPulse_2s_ease-in-out_infinite,hueShift_20s_linear_infinite]",
              "hover:[text-shadow:0_0_5px_#fff,0_0_10px_#fff,0_0_15px_#fff,0_0_20px_#0fa,0_0_30px_#0fa,0_0_40px_#0fa,0_0_50px_#0fa] transition-all duration-300 ease-in-out",
              activeId === "home" && activeClass
            )}
          >
            JH
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Button
                variant="ghost"
                key={item.id}
                onClick={() => onNavClick(item.id)}
                className={clsx(
                  neonClass,
                  "text-base font-medium hover:bg-accent/10 rounded-lg px-3 py-2",
                  item.id === activeId && activeClass
                )}
              >
                {item.label}
              </Button>
            ))}
          </div>

          {/* Right Controls */}
          <div className="flex items-center space-x-3 md:space-x-4">
            {/* Language Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="rounded-full border-border/50 hover:bg-accent/10"
                >
                  <Globe className="h-4 w-4" />
                  <span className="sr-only">Change language</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-32">
                {Object.keys(dictionaries).map((lang) => (
                  <DropdownMenuItem
                    key={lang}
                    onClick={() => setLanguage(lang as Language)}
                    disabled={language === lang}
                    className="justify-center text-center font-medium"
                  >
                    {lang.toUpperCase()}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden rounded-full hover:bg-accent/10"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
            >
              {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              <span className="sr-only">Toggle menu</span>
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={clsx(
          "md:hidden absolute top-full left-0 w-full bg-background/95 backdrop-blur-md border-b border-border/50 shadow-lg overflow-hidden transition-all duration-300 ease-in-out",
          isMobileOpen ? "max-h-screen opacity-100 py-4" : "max-h-0 opacity-0"
        )}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <li key={item.id}>
                <Button
                  variant="ghost"
                  className={clsx(
                    "w-full justify-start text-left text-base font-medium",
                    neonClass,
                    "hover:bg-accent/10 rounded-lg px-4 py-3",
                    item.id === activeId && activeClass
                  )}
                  onClick={() => {
                    onNavClick(item.id);
                    setIsMobileOpen(false);
                  }}
                >
                  {item.label}
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Header;