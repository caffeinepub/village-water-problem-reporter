import { Droplets, Mail, Phone } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  return (
    <footer className="bg-foreground text-primary-foreground mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Droplets className="w-5 h-5 text-secondary" />
              <span className="font-display font-bold text-lg">
                Village Water Reporter
              </span>
            </div>
            <p className="text-sm text-primary-foreground/70">
              Empowering communities to report and resolve water issues faster.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wide mb-3 text-primary-foreground/60">
              Contact
            </h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" /> water@villageportal.gov
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" /> 1800-WATER-HELP
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wide mb-3 text-primary-foreground/60">
              Emergency
            </h3>
            <p className="text-sm text-primary-foreground/80">
              For urgent water contamination or complete shortage, call the
              emergency helpline immediately.
            </p>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center text-xs text-primary-foreground/50">
          © {year}. Built with ❤️ using{" "}
          <a
            href={utmLink}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-primary-foreground/80"
          >
            caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
