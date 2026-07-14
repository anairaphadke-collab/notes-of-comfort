export default function Footer() {
  return (
    <footer className="bg-primary text-white py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <div className="flex items-center justify-center md:justify-start gap-2.5 font-serif font-semibold text-2xl tracking-wide mb-2">
            <img
              src="/images/logo-icon.png"
              alt="Notes of Comfort logo"
              className="w-auto h-10 max-w-none object-contain shrink-0"
            />
            Notes of Comfort
          </div>
          <div className="font-sans font-light text-white/60 text-sm text-center md:text-left">
            Connecting generations through live music.
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center font-sans font-light text-sm tracking-widest normal-case">
          <button className="hover:text-accent transition-colors">Apply to Perform</button>
          <button className="hover:text-accent transition-colors">Host Us</button>
        </div>
      </div>
    </footer>
  );
}
