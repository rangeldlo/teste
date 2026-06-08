import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { PieceCard } from "@/components/PieceCard";
import { biscoitoPieces } from "@/data/pieces";

export const Route = createFileRoute("/biscoito")({
  head: () => ({
    meta: [
      { title: "Venda de biscoito — Arte a 8" },
      { name: "description", content: "Peças em ponto de biscoito (cerâmica queimada uma vez) prontas para pintura e esmaltação." },
      { property: "og:title", content: "Venda de biscoito — Arte a 8" },
      { property: "og:description", content: "Cerâmica em ponto de biscoito para artistas pintarem e esmaltarem." },
    ],
  }),
  component: BiscoitoPage,
});

function BiscoitoPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-7xl px-6 sm:px-10 pt-16 pb-12">
        <span className="chip">para artistas</span>
        <h1 className="mt-5 font-display text-6xl lg:text-7xl text-petrol">cerâmica em <span className="text-lilac">biscoito</span></h1>
        <p className="mt-6 max-w-2xl font-serif text-xl text-petrol/75 leading-snug">
          Peças torneadas e modeladas por nós, queimadas uma única vez. Chegam em sua mão prontas
          para receber sua pintura e segunda queima.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 sm:px-10 pb-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {biscoitoPieces.map((p) => <PieceCard key={p.id} piece={p} />)}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 sm:px-10 pb-24">
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { n: "01", t: "Encomende", d: "Combinamos formato e quantidade por mensagem ou e-mail." },
            { n: "02", t: "Modelamos", d: "Torneamos ou modelamos sua peça em até 15 dias." },
            { n: "03", t: "Retire ou enviamos", d: "Bem embalada, pronta para sua pintura e esmalte." },
          ].map((s) => (
            <div key={s.n} className="card-clay p-6">
              <div className="font-display text-5xl text-rose">{s.n}</div>
              <h3 className="mt-3 font-serif text-2xl text-petrol">{s.t}</h3>
              <p className="mt-2 text-sm text-petrol/70 leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
