import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { PieceCard } from "@/components/PieceCard";
import { pieces } from "@/data/pieces";
import hero from "@/assets/hero-pottery.jpg";
import students from "@/assets/students-1.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Arte a 8 — Atelier de cerâmica modelada a oito mãos" },
      { name: "description", content: "Atelier coletivo de cerâmica e fusing glass. Peças únicas, biscoito para artistas, workshops e aulas regulares." },
      { property: "og:title", content: "Arte a 8 — Atelier de cerâmica modelada a oito mãos" },
      { property: "og:description", content: "Quatro artistas, oito mãos, uma argila. Peças, biscoito, workshops e aulas." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteShell>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 pt-12 pb-24 lg:pt-20 lg:pb-32 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 relative z-10">
            <span className="chip">
              <Sparkles size={14} /> ateliê de cerâmica · desde 2018
            </span>
            <h1 className="mt-6 text-[3.4rem] sm:text-7xl lg:text-[5.5rem] text-petrol leading-[0.95]" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 600 }}>
              venha
              <br />
              <span className="text-rose">sentir</span>
            </h1>
            <p className="mt-7 max-w-xl font-serif text-xl text-petrol/80 leading-relaxed">
              Entre o toque e a terra, o estresse se dissolve. Aqui no
              <em className="font-serif-i"> Ateliê Arteaoito</em>, cada peça é
              um manifesto de presença — e um pedaço da nossa alma.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/catalogo" className="btn-primary">
                Ver catálogo <ArrowRight size={16} />
              </Link>
              <Link to="/workshops" className="btn-secondary">
                Quero aprender
              </Link>
            </div>

          </div>

          <div className="lg:col-span-5 relative">
            <div className="absolute -top-10 -left-10 w-72 h-72 blob bg-lilac/30 -z-10" aria-hidden />
            <div className="absolute -bottom-10 -right-6 w-80 h-80 blob bg-rose/30 -z-10" aria-hidden />
            <div className="relative rounded-[2rem] overflow-hidden ring-1 ring-petrol/15 shadow-2xl">
              <img
                src={hero}
                alt="Mãos modelando argila no torno"
                width={1600}
                height={1200}
                className="w-full h-[32rem] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 card-clay px-5 py-4 shadow-xl max-w-[14rem]">
              <p className="font-serif italic text-petrol leading-snug text-sm">
                "O barro lembra de cada toque."
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-petrol/60">— do nosso caderno</p>
            </div>
          </div>
        </div>
      </section>

      {/* MANIFESTO STRIP */}
      <section className="bg-petrol text-clay py-20">
        <div className="mx-auto max-w-5xl px-6 sm:px-10 text-center">
          <p className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight">
            argila & fogo
            <br />
            <span className="text-rose-soft">em tempo lento.</span>
          </p>
          <p className="mt-8 max-w-2xl mx-auto font-serif text-lg text-clay/80">
            Trabalhamos em pequenas séries. Reaproveitamos sobras, esmaltamos sem chumbo e
            assinamos cada peça com as iniciais de quem a tocou primeiro.
          </p>
        </div>
      </section>

      {/* CATÁLOGO PREVIEW */}
      <section className="mx-auto max-w-7xl px-6 sm:px-10 py-24">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <div>
            <span className="chip">peças</span>
            <h2 className="mt-4 font-display text-5xl lg:text-6xl text-petrol">do nosso atelier</h2>
          </div>
          <Link to="/catalogo" className="text-petrol underline underline-offset-4 decoration-rose decoration-2 hover:text-rose">
            Ver todas as peças →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pieces.slice(0, 4).map((p) => <PieceCard key={p.id} piece={p} />)}
        </div>
      </section>

      {/* CTA Aulas */}
      <section className="mx-auto max-w-7xl px-6 sm:px-10 pb-24">
        <div className="grid lg:grid-cols-2 gap-10 items-center card-clay overflow-hidden">
          <div className="aspect-[4/3] lg:aspect-auto lg:h-full">
            <img src={students} alt="Aula de cerâmica no atelier" loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div className="p-8 lg:p-12">
            <span className="chip">venha aprender</span>
            <h2 className="mt-4 font-display text-4xl lg:text-5xl text-petrol">um lugar para errar com afeto.</h2>
            <p className="mt-5 text-petrol/75 leading-relaxed">
              Aulas regulares de cerâmica e artesanato em turmas pequenas. Bancada, ferramentas
              de torno e plaqueira inclusos. Comece em qualquer semana do mês.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/horarios" className="btn-primary">Ver horários</Link>
              <Link to="/workshops" className="btn-secondary">Workshops pontuais</Link>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
