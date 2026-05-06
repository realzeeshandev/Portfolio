import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 px-6 py-8 text-sm text-slate-500 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React, Tailwind CSS, and Framer Motion.</p>
        <a href="#home" className="font-medium text-slate-300 transition hover:text-white">
          Back to top
        </a>
      </div>
    </footer>
  );
}