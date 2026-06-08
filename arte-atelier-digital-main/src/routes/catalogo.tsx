import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteShell } from "@/components/SiteShell";
import { PieceCard } from "@/components/PieceCard";
import { pieces } from "@/data/pieces";

export const Route = createFileRoute("/catalogo")({
  head: () => ({
    meta: [
      { title: "Catálogo — Arte a 8" },
      { name: "description", content: "Vasos, utensílios e peças em fusing glass do atelier Arte a 8." },
      { property: "og:title", content: "Catálogo — Arte a 8" },
      { property: "og:description", content: "Cerâmica e fusing glass em pequenas séries, modelados à mão." },
    ],
  }),
  component: CatalogoPage,
});

const filters = [
  { id: "todos", label: "todos" },
  { id: "vaso", label: "vasos" },
  { id: "utensilio", label: "utensílios" },
  { id: "fusing", label: "fusing glass" },
] as const;

function CatalogoPage() {
  const [active, setActive] = useState<string>("todos");
  const filtered = active === "todos" ? pieces : pieces.filter((p) => p.category === active);

  return (
    <SiteShell>
      <section className="mx-auto max-w-7xl px-6 sm:px-10 pt-16 pb-12">
        <span className="chip">catálogo</span>
        <h1 className="mt-5 font-display text-6xl lg:text-7xl text-petrol">peças do atelier</h1>
        <p className="mt-5 max-w-2xl font-serif text-xl text-petrol/75 leading-snug">
          Pequenas séries assinadas pelos quatro. Cada peça é única — pequenas variações de tom
          e forma fazem parte do feito-à-mão.
        </p>

        <div className="mt-10 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActive(f.id)}
              className={`px-5 py-2 rounded-full text-sm transition-all border ${
                active === f.id
                  ? "bg-petrol text-clay border-petrol"
                  : "bg-transparent text-petrol border-petrol/30 hover:border-petrol"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 sm:px-10 pb-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((p) => <PieceCard key={p.id} piece={p} />)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 sm:px-10 pb-24">
        <div className="card-clay p-10 text-center bg-lilac/15">
          <h2 className="font-display text-4xl text-petrol">é artista? compre em biscoito.</h2>
          <p className="mt-3 max-w-xl mx-auto text-petrol/75">
            Vendemos peças em ponto de biscoito (cerâmica queimada uma vez, sem esmalte) para
            quem deseja pintar e esmaltar em seu próprio atelier.
          </p>
          <Link to="/biscoito" className="btn-primary mt-6">Ver peças em biscoito →</Link>
        </div>
      </section>
    </SiteShell>
  );
}
