import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-night text-white/80">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-3 text-sm">Bamyan Basketball Federation. Growing the game in the heart of Afghanistan.</p>
        </div>
        <div>
          <h3 className="mb-2 font-semibold text-white">Contact</h3>
          <p className="text-sm">Bamyan, Afghanistan</p>
          <p className="text-sm">info@example.com (placeholder)</p>
        </div>
        <div>
          <h3 className="mb-2 font-semibold text-white">Follow us</h3>
          <p className="text-sm">Facebook · Instagram · Telegram (links coming soon)</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs">
        © {new Date().getFullYear()} Bamyan Basketball Federation. All rights reserved.
      </div>
    </footer>
  );
}