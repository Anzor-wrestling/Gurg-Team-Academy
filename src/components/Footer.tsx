import { projects } from "./Projects";

const Footer = () => {
  const links = projects.filter((p) => p.url);

  return (
    <footer className="py-12 bg-card border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="font-heading text-lg uppercase tracking-wider">GURG TEAM</span>
          </div>

          {/* Other Gurg Team sites */}
          {links.length > 0 && (
            <nav aria-label="Другие сайты Gurg Team" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {links.map((p) => (
                <a
                  key={p.title}
                  href={p.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-heading uppercase tracking-wider text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {p.label}: {p.domain}
                </a>
              ))}
            </nav>
          )}

          {/* Copyright */}
          <p className="text-muted-foreground text-sm">© {new Date().getFullYear()} Все права защищены</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
