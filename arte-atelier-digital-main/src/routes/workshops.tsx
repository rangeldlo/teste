import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Calendar as CalIcon, Check } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import wsGlass from "@/assets/workshop-glass.jpg";
import wsWheel from "@/assets/workshop-wheel.jpg";

export const Route = createFileRoute("/workshops")({
  head: () => ({
    meta: [
      { title: "Workshops e matrícula — Arte a 8" },
      { name: "description", content: "Workshops pontuais e cursos regulares de cerâmica e fusing glass. Calendário e formulário de matrícula." },
      { property: "og:title", content: "Workshops e matrícula — Arte a 8" },
      { property: "og:description", content: "Workshops e cursos regulares — calendário e matrícula online." },
    ],
  }),
  component: WorkshopsPage,
});

type Event = { date: string; title: string; type: "Workshop" | "Curso"; spots: number; image: string };

const events: Event[] = [
  { date: "2026-05-04", title: "Iniciação ao torno", type: "Workshop", spots: 4, image: wsWheel },
  { date: "2026-05-10", title: "Fusing glass — pétalas", type: "Workshop", spots: 3, image: wsGlass },
  { date: "2026-05-18", title: "Curso regular — Maio", type: "Curso", spots: 6, image: wsWheel },
  { date: "2026-05-25", title: "Esmalte sob fogo", type: "Workshop", spots: 5, image: wsGlass },
  { date: "2026-06-01", title: "Curso regular — Junho", type: "Curso", spots: 6, image: wsWheel },
  { date: "2026-06-08", title: "Modelagem livre", type: "Workshop", spots: 4, image: wsWheel },
];

function MonthCalendar({ year, month, marked, onPick }: { year: number; month: number; marked: Set<string>; onPick: (d: string) => void }) {
  const first = new Date(year, month, 1);
  const startDay = first.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [];
  for (let i = 0; i < startDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const monthName = new Date(year, month).toLocaleDateString("pt-BR", { month: "long", year: "numeric" });

  return (
    <div className="card-clay p-6">
      <div className="flex items-center gap-2 mb-5">
        <CalIcon size={18} className="text-rose" />
        <h3 className="font-serif text-xl text-petrol capitalize">{monthName}</h3>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-[10px] uppercase tracking-widest text-petrol/50 mb-2">
        {["D", "S", "T", "Q", "Q", "S", "S"].map((d, i) => <div key={i}>{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((d, i) => {
          if (d === null) return <div key={i} />;
          const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
          const has = marked.has(iso);
          return (
            <button
              key={i}
              disabled={!has}
              onClick={() => has && onPick(iso)}
              className={`aspect-square rounded-lg text-sm transition-all ${
                has
                  ? "bg-rose text-clay hover:bg-petrol cursor-pointer font-medium"
                  : "text-petrol/40"
              }`}
            >
              {d}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function WorkshopsPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", course: "", message: "" });

  const marked = useMemo(() => new Set(events.map((e) => e.date)), []);

  const handle = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const fmt = (iso: string) =>
    new Date(iso + "T00:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "long" });

  return (
    <SiteShell>
      <section className="mx-auto max-w-7xl px-6 sm:px-10 pt-16 pb-12">
        <span className="chip">workshops & cursos</span>
        <h1 className="mt-5 font-display text-6xl lg:text-7xl text-petrol">venha <span className="text-rose">se sujar</span> com a gente</h1>
        <p className="mt-6 max-w-2xl font-serif text-xl text-petrol/75 leading-snug">
          Encontros pontuais e turmas regulares. Materiais, torno e plaqueira inclusos. Você sai
          com sua peça pronta em até três semanas.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 sm:px-10 pb-20 grid lg:grid-cols-2 gap-8">
        {events.slice(0, 4).map((e) => (
          <article key={e.date} className="card-clay overflow-hidden grid sm:grid-cols-5 gap-0">
            <div className="sm:col-span-2 aspect-square sm:aspect-auto">
              <img src={e.image} alt={e.title} loading="lazy" className="w-full h-full object-cover" />
            </div>
            <div className="sm:col-span-3 p-6 flex flex-col">
              <div className="flex items-center justify-between text-xs uppercase tracking-widest">
                <span className={`px-2.5 py-1 rounded-full ${e.type === "Curso" ? "bg-lilac/30 text-lilac" : "bg-rose/25 text-rose"}`}>{e.type}</span>
                <span className="text-petrol/60">{fmt(e.date)}</span>
              </div>
              <h3 className="mt-3 font-serif text-2xl text-petrol">{e.title}</h3>
              <p className="mt-2 text-sm text-petrol/70 flex-1">Encontro de 4h, com pausa para café. Inclui argila, torno e plaqueira.</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-petrol/60">{e.spots} vagas</span>
                <button
                  onClick={() => {
                    setSelected(e.date);
                    setForm((f) => ({ ...f, course: e.title }));
                    document.getElementById("matricula")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="btn-secondary !py-2 !px-4 !text-xs"
                >
                  Inscrever-se
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-6 sm:px-10 pb-24">
        <div className="grid lg:grid-cols-3 gap-8">
          <MonthCalendar year={2026} month={4} marked={marked} onPick={(d) => setSelected(d)} />
          <MonthCalendar year={2026} month={5} marked={marked} onPick={(d) => setSelected(d)} />
          <div className="card-clay p-6 bg-petrol text-clay">
            <h3 className="font-display text-3xl text-rose-soft">data escolhida</h3>
            {selected ? (
              <>
                <p className="mt-3 font-serif text-2xl">{fmt(selected)}</p>
                <p className="mt-2 text-clay/80 text-sm">{events.find((e) => e.date === selected)?.title}</p>
                <a href="#matricula" className="mt-6 inline-flex items-center justify-center w-full bg-rose text-clay rounded-full px-5 py-3 text-sm uppercase tracking-wide hover:bg-clay hover:text-petrol transition-colors">
                  Garantir minha vaga
                </a>
              </>
            ) : (
              <p className="mt-3 text-clay/70 text-sm">Toque em uma data marcada nos calendários para ver detalhes.</p>
            )}
          </div>
        </div>
      </section>

      <section id="matricula" className="bg-clay-deep/40 py-24">
        <div className="mx-auto max-w-3xl px-6 sm:px-10">
          <div className="text-center">
            <span className="chip">matrícula</span>
            <h2 className="mt-5 font-display text-5xl lg:text-6xl text-petrol">guarde seu lugar</h2>
            <p className="mt-4 text-petrol/75">Recebemos sua inscrição e respondemos em até 24h.</p>
          </div>

          {submitted ? (
            <div className="mt-12 card-clay p-10 text-center">
              <div className="mx-auto w-14 h-14 rounded-full bg-rose flex items-center justify-center text-clay">
                <Check size={26} />
              </div>
              <h3 className="mt-5 font-serif text-3xl text-petrol">Sua inscrição chegou.</h3>
              <p className="mt-3 text-petrol/70">Entraremos em contato pelo e-mail informado. Até logo!</p>
            </div>
          ) : (
            <form onSubmit={handle} className="mt-12 card-clay p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Nome completo" required value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
                <Field label="E-mail" type="email" required value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
                <Field label="Telefone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
                <Field label="Curso ou workshop" value={form.course} onChange={(v) => setForm({ ...form, course: v })} placeholder="ex: Iniciação ao torno" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-petrol/70 mb-2">Conte um pouco sobre você</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={4}
                  maxLength={500}
                  className="w-full rounded-xl bg-clay border border-petrol/20 px-4 py-3 text-petrol focus:outline-none focus:border-rose transition-colors"
                />
              </div>
              <button type="submit" className="btn-primary w-full !py-4">Enviar matrícula</button>
            </form>
          )}
        </div>
      </section>
    </SiteShell>
  );
}

function Field({ label, value, onChange, type = "text", required, placeholder }: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-widest text-petrol/70 mb-2">{label}{required && <span className="text-rose"> *</span>}</label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={120}
        className="w-full rounded-xl bg-clay border border-petrol/20 px-4 py-3 text-petrol focus:outline-none focus:border-rose transition-colors"
      />
    </div>
  );
}
