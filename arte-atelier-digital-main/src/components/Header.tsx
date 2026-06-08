import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { to: "/", label: "Início" },
  { to: "/catalogo", label: "Catálogo" },
  { to: "/biscoito", label: "Biscoito" },
  { to: "/alunos", label: "Alunos" },
  { to: "/workshops", label: "Workshops" },
  { to: "/horarios", label: "Horários" },
  { to: "/contato", label: "Contato" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const { location } = useRouterState();

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-clay/70 border-b border-petrol/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-4 flex items-center justify-between">
        <Link to="/" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => {
            const active = location.pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`px-4 py-2 rounded-full text-sm transition-colors ${
                  active
                    ? "bg-petrol text-clay"
                    : "text-petrol hover:bg-petrol/10"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <Link to="/workshops" className="hidden lg:inline-flex btn-primary !py-2 !px-5">
          Matricular
        </Link>
        <button
          aria-label="Menu"
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 rounded-full bg-petrol/10 text-petrol"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <nav className="lg:hidden border-t border-petrol/10 bg-clay/95 px-5 py-4 flex flex-col gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="px-3 py-3 rounded-lg text-petrol hover:bg-petrol/10"
            >
              {l.label}
            </Link>
          ))}
          <Link to="/workshops" onClick={() => setOpen(false)} className="btn-primary mt-2">
            Matricular
          </Link>
        </nav>
      )}
    </header>
  );
}
