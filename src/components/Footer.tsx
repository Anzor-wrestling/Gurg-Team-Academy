const Footer = () => {
  return (
    <footer className="bg-background border-t border-border">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <span className="font-display text-2xl">
          GURG <span className="text-primary">TEAM</span>
          <span className="block md:inline md:ml-3 font-heading text-xs tracking-[0.3em] text-muted-foreground">
            ANZOR RADZHABOV
          </span>
        </span>
        <p className="text-muted-foreground text-sm">© {new Date().getFullYear()} Gurg Team Academy · Астана</p>
      </div>
    </footer>
  );
};

export default Footer;
