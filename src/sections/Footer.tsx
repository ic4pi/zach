import { Heart } from 'lucide-react';
import { useSiteSettings } from '@/hooks/useSiteData';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { settings } = useSiteSettings();

  const footerLinks = [
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Accessibility', href: '#' },
    { label: 'Contact', href: `mailto:${settings.contactEmail || 'tourettesinc@gmail.com'}` },
  ];

  const socials = [
    { label: 'Patreon', url: settings.patreonUrl },
    { label: 'Instagram', url: settings.instagramUrl },
    { label: 'TikTok', url: settings.tiktokUrl },
    { label: 'YouTube', url: settings.youtubeUrl },
    { label: 'Twitch', url: settings.twitchUrl },
  ].filter((s): s is { label: string; url: string } => Boolean(s.url));

  return (
    <footer className="border-t border-border py-8 z-70">
      <div className="w-full px-6 lg:px-16 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-primary fill-primary" />
            <span>by Zachariah Tippett</span>
          </div>
        </div>

        {socials.length > 0 && (
          <div className="flex flex-wrap justify-center gap-6 mt-6 pt-6 border-t border-border">
            {socials.map((soc) => (
              <a
                key={soc.label}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
              >
                {soc.label}
              </a>
            ))}
          </div>
        )}

        <div className="mt-6 pt-6 border-t border-border text-center space-y-1">
          <p className="text-xs text-muted-foreground">
            © {currentYear} Zachariah Tippett. All rights reserved.
          </p>
          {settings.location && (
            <p className="text-xs text-muted-foreground">{settings.location}</p>
          )}
        </div>
      </div>
    </footer>
  );
}
