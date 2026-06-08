import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Mail, Phone, Instagram, Check } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato — Arte a 8" },
      { name: "description", content: "Fale com o atelier Arte a 8: endereço, telefone e formulário de contato." },
      { property: "og:title", content: "Contato — Arte a 8" },
      { property: "og:description", content: "Venha visitar o atelier ou nos mande uma mensagem." },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  const [sent, setSent] = useState(false);
  return (
    <SiteShell>
      <section className="mx-auto max-w-7xl px-6 sm:px-10 pt-16 pb-20">
        <span className="chip">contato</span>
        <h1 className="mt-5 font-display text-6xl lg:text-7xl text-petrol">venha tomar um <span className="text-rose">café</span>.</h1>

        <div className="mt-12 grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <Item icon={<MapPin />} title="Atelier" text={`Rua das Oliveiras, 88\nVila do Barro — São Paulo`} />
            <Item icon={<Phone />} title="Telefone" text={"(11) 9 8888-0808"} />
            <Item icon={<Mail />} title="E-mail" text={"ola@artea8.com.br"} />
            <Item icon={<Instagram />} title="Instagram" text={"@artea8.atelier"} />
            <div className="card-clay p-6 bg-petrol text-clay">
              <h3 className="font-display text-2xl text-rose-soft">visitas</h3>
              <p className="mt-2 text-sm text-clay/85">Terça a sábado, das 10h às 19h. Domingos por agendamento.</p>
            </div>
          </div>

          <div className="lg:col-span-3 card-clay p-8">
            {sent ? (
              <div className="text-center py-12">
                <div className="mx-auto w-14 h-14 rounded-full bg-rose flex items-center justify-center text-clay">
                  <Check size={26} />
                </div>
                <h3 className="mt-5 font-serif text-3xl text-petrol">Sua mensagem chegou.</h3>
                <p className="mt-3 text-petrol/70">Respondemos em breve, à mão.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                className="space-y-5"
              >
                <h2 className="font-display text-3xl text-petrol">escreva pra gente</h2>
                <div className="grid sm:grid-cols-2 gap-5">
                  <input required maxLength={120} placeholder="Seu nome" className="rounded-xl bg-clay border border-petrol/20 px-4 py-3 focus:outline-none focus:border-rose" />
                  <input required type="email" maxLength={120} placeholder="Seu e-mail" className="rounded-xl bg-clay border border-petrol/20 px-4 py-3 focus:outline-none focus:border-rose" />
                </div>
                <input maxLength={120} placeholder="Assunto" className="w-full rounded-xl bg-clay border border-petrol/20 px-4 py-3 focus:outline-none focus:border-rose" />
                <textarea required rows={5} maxLength={1000} placeholder="Sua mensagem..." className="w-full rounded-xl bg-clay border border-petrol/20 px-4 py-3 focus:outline-none focus:border-rose" />
                <button className="btn-primary w-full !py-4">Enviar</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

function Item({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="p-3 rounded-full bg-rose/15 text-rose shrink-0">{icon}</div>
      <div>
        <h3 className="font-serif text-xl text-petrol">{title}</h3>
        <p className="text-petrol/75 text-sm whitespace-pre-line mt-1">{text}</p>
      </div>
    </div>
  );
}
