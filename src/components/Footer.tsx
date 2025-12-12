"use client";

import { Github, Linkedin, Twitter } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';

const Footer = () => {
  const { dictionary } = useLanguage();
  const socialLinks = [
    { icon: Github, href: '#', name: 'GitHub' },
    { icon: Linkedin, href: '#', name: 'LinkedIn' },
    { icon: Twitter, href: '#', name: 'Twitter' },
  ];

  return (
    <footer id="contact" className="bg-background/30 backdrop-blur-lg border-t border-white/10 mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex space-x-6">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <link.icon className="h-6 w-6" />
                <span className="sr-only">{link.name}</span>
              </a>
            ))}
          </div>
          <p className="text-muted-foreground text-center md:text-right">
            {dictionary.footer.copy}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
