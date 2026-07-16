import Link from "next/link";
import { Users, Camera, MessageCircle, Mail, Phone, MapPin } from "lucide-react";
import { NewsletterForm } from "@/components/molecules/NewsletterForm";
import { FOOTER_NAV } from "@/constants/nav";
import { SITE_CONFIG } from "@/constants/site";
import { ROUTES } from "@/constants/routes";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-card">
      <div className="container-page section-y">
        <div className="grid gap-10 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <Link href={ROUTES.home} className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary font-bold text-primary-foreground">
                H
              </span>
              <span className="text-lg font-semibold text-foreground">{SITE_CONFIG.name}</span>
            </Link>
            <p className="max-w-sm text-sm text-muted-foreground">{SITE_CONFIG.description}</p>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Mail className="size-4" /> {SITE_CONFIG.supportEmail}
              </span>
              <span className="flex items-center gap-2">
                <Phone className="size-4" /> +1 (555) 010-2030
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="size-4" /> 500 Market Street, San Francisco, CA
              </span>
            </div>
            <div className="flex gap-3">
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noreferrer"
                className="flex size-9 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                aria-label="Facebook"
              >
                <Users className="size-4" />
              </a>
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex size-9 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                aria-label="Instagram"
              >
                <Camera className="size-4" />
              </a>
              <a
                href={SITE_CONFIG.social.twitter}
                target="_blank"
                rel="noreferrer"
                className="flex size-9 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                aria-label="Twitter"
              >
                <MessageCircle className="size-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Shop</h3>
            <ul className="flex flex-col gap-2.5">
              {FOOTER_NAV.shop.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Company</h3>
            <ul className="flex flex-col gap-2.5">
              {FOOTER_NAV.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-foreground">Stay in the loop</h3>
            <p className="mb-4 text-sm text-muted-foreground">
              Get exclusive offers and updates delivered to your inbox.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex gap-4">
            {FOOTER_NAV.legal.map((link) => (
              <Link key={link.href} href={link.href} className="text-xs text-muted-foreground hover:text-foreground">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
