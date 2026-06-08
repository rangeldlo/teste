import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";

export const Route = createFileRoute("/horarios")({
  head: () => ({
    meta: [
      { title: "Horários das aulas — Arte a 8" },
      { name: "description", content: "Turnos disponíveis para aulas regulares de cerâmica e artesanato." },
      { property: "og:title", content: "Horários das aulas — Arte a 8" },
      { property: "og:description", content: "Manhã, tarde e noite — escolha o turno que cabe na sua semana." },
    ],
  }),
  component: HorariosPage,
});

const days = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

type Slot = { day: string; time: string; class: string; teacher: string; spots: number };
const slots: Slot[] = [
  { day: "Segunda", time: "09h — 12h", class: "Cerâmica I — Torno", teacher: "João", spots: 2 },
  { day: "Segunda", time: "19h — 22h", class: "Cerâmica II — Esmalte", teacher: "Roberta", spots: 3 },
  { day: "Terça", time: "14h — 17h", class: "Modelagem livre", teacher: "Bruna", spots: 4 },
  { day: "Terça", time: "19h — 22h", class: "Fusing Glass", teacher: "Isabel", spots: 1 },
  { day: "Quarta", time: "09h — 12h", class: "Cerâmica I — Torno", teacher: "João", spots: 2 },
  { day: "Quarta", time: "14h — 17h", class: "Artesanato em barro", teacher: "Bruna", spots: 5 },
  { day: "Quinta", time: "19h — 22h", class: "Cerâmica II — Esmalte", teacher: "Roberta", spots: 2 },
  { day: "Sexta", time: "09h — 12h", class: "Fusing Glass", teacher: "Isabel", spots: 3 },
  { day: "Sexta", time: "19h — 22h", class: "Encontro livre", teacher: "Coletivo", spots: 6 },
  { day: "Sábado", time: "09h — 13h", class: "Intensivão de torno", teacher: "João", spots: 4 },
  { day: "Sábado", time: "14h — 18h", class: "Workshop do mês", teacher: "Convidados", spots: 8 },
];

function HorariosPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-7xl px-6 sm:px-10 pt-16 pb-12">
        <span className="chip">horários</span>
        <h1 className="mt-5 font-display text-6xl lg:text-7xl text-petrol">turnos & aulas</h1>
        <p className="mt-6 max-w-2xl font-serif text-xl text-petrol/75 leading-snug">
          Turmas pequenas, três horas por encontro. Comece em qualquer semana — recebemos
          alunos novos a cada início de mês.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 sm:px-10 pb-12">
        <div className="card-clay overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-petrol text-clay">
              <tr>
                <th className="px-5 py-4 text-xs uppercase tracking-widest font-medium">Dia</th>
                <th className="px-5 py-4 text-xs uppercase tracking-widest font-medium">Horário</th>
                <th className="px-5 py-4 text-xs uppercase tracking-widest font-medium">Aula</th>
                <th className="px-5 py-4 text-xs uppercase tracking-widest font-medium">Professor</th>
                <th className="px-5 py-4 text-xs uppercase tracking-widest font-medium text-right">Vagas</th>
              </tr>
            </thead>
            <tbody>
              {slots.map((s, i) => (
                <tr key={i} className={`border-t border-petrol/10 ${i % 2 ? "bg-clay/40" : ""}`}>
                  <td className="px-5 py-4 font-serif text-lg text-petrol">{s.day}</td>
                  <td className="px-5 py-4 text-petrol/80 flex items-center gap-2">
                    <Clock size={14} className="text-rose" />{s.time}
                  </td>
                  <td className="px-5 py-4 text-petrol">{s.class}</td>
                  <td className="px-5 py-4 italic font-serif text-petrol/80">{s.teacher}</td>
                  <td className="px-5 py-4 text-right">
                    <span className={`inline-flex items-center justify-center min-w-[2rem] px-2.5 py-1 rounded-full text-xs ${s.spots <= 2 ? "bg-rose text-clay" : "bg-lilac/25 text-lilac"}`}>
                      {s.spots}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 sm:px-10 pb-24 grid sm:grid-cols-3 gap-6">
        {days.slice(0, 3).map((d) => (
          <div key={d} className="card-clay p-6">
            <h3 className="font-display text-3xl text-rose">{d.toLowerCase()}</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {slots.filter((s) => s.day === d).map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-petrol/80">
                  <span className="text-rose">·</span>
                  <span><strong className="text-petrol">{s.time}</strong> — {s.class}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-4xl px-6 sm:px-10 pb-24 text-center">
        <h2 className="font-display text-4xl text-petrol">não encontrou um horário?</h2>
        <p className="mt-3 text-petrol/70">Conversamos sobre turmas particulares e aulas para grupos.</p>
        <Link to="/contato" className="btn-primary mt-6">Falar com a gente</Link>
      </section>
    </SiteShell>
  );
}
