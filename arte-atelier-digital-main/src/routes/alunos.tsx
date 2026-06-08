import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import s1 from "@/assets/students-1.jpg";
import s2 from "@/assets/students-2.jpg";
import s3 from "@/assets/students-3.jpg";

export const Route = createFileRoute("/alunos")({
  head: () => ({
    meta: [
      { title: "Espaço do aluno — Arte a 8" },
      { name: "description", content: "Galeria de peças feitas por alunos e depoimentos da nossa escola de cerâmica." },
      { property: "og:title", content: "Espaço do aluno — Arte a 8" },
      { property: "og:description", content: "Peças e histórias de quem aprende cerâmica conosco." },
    ],
  }),
  component: AlunosPage,
});

const gallery = [s1, s2, s3, s2, s1, s3];

const testimonials = [
  { name: "Mariana V.", text: "Entrei achando que ia aprender uma técnica. Saí com um respiro. O atelier virou meu lugar da semana.", since: "aluna desde 2022" },
  { name: "Pedro H.", text: "A Bruna tem uma paciência de barro. Errei muito, sorri mais. Hoje minha cozinha tem só peças minhas.", since: "aluno desde 2023" },
  { name: "Lia & Tomás", text: "Fizemos o curso para casais. Levamos para casa um jogo de pratos e uma história nossa.", since: "alunos desde 2024" },
  { name: "Carolina S.", text: "É raro um lugar onde quatro professores ensinam como se fossem um só. Aqui se aprende a olhar.", since: "aluna desde 2021" },
];

function AlunosPage() {
  const [i, setI] = useState(0);
  const t = testimonials[i];

  return (
    <SiteShell>
      <section className="mx-auto max-w-7xl px-6 sm:px-10 pt-16 pb-10">
        <span className="chip">espaço do aluno</span>
        <h1 className="mt-5 font-display text-6xl lg:text-7xl text-petrol">o que <span className="text-rose">florescemos</span> juntos</h1>
        <p className="mt-6 max-w-2xl font-serif text-xl text-petrol/75 leading-snug">
          Cada turma deixa marca no atelier. Estas são algumas peças e palavras que ficaram.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 sm:px-10 pb-20">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {gallery.map((src, idx) => (
            <div
              key={idx}
              className={`overflow-hidden rounded-2xl ring-1 ring-petrol/10 ${
                idx === 0 ? "lg:row-span-2 lg:col-span-2" : ""
              }`}
            >
              <img
                src={src}
                alt={`Peça de aluno ${idx + 1}`}
                loading="lazy"
                className="w-full h-full object-cover aspect-square hover:scale-105 transition-transform duration-700"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-rose/15 py-24">
        <div className="mx-auto max-w-4xl px-6 sm:px-10 text-center">
          <Quote className="mx-auto text-rose" size={40} />
          <blockquote className="mt-6 font-serif italic text-2xl sm:text-3xl text-petrol leading-snug">
            "{t.text}"
          </blockquote>
          <div className="mt-8">
            <p className="font-display text-3xl text-rose">{t.name}</p>
            <p className="text-xs uppercase tracking-[0.25em] text-petrol/60 mt-1">{t.since}</p>
          </div>
          <div className="mt-10 flex items-center justify-center gap-3">
            <button
              aria-label="Anterior"
              onClick={() => setI((i - 1 + testimonials.length) % testimonials.length)}
              className="p-3 rounded-full bg-clay hover:bg-petrol hover:text-clay transition-colors text-petrol"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-1.5">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  aria-label={`Depoimento ${idx + 1}`}
                  onClick={() => setI(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === i ? "w-8 bg-petrol" : "w-2 bg-petrol/30"
                  }`}
                />
              ))}
            </div>
            <button
              aria-label="Próximo"
              onClick={() => setI((i + 1) % testimonials.length)}
              className="p-3 rounded-full bg-clay hover:bg-petrol hover:text-clay transition-colors text-petrol"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
