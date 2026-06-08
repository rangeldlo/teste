import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Mail, Phone, MapPin, Leaf } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-32 bg-petrol text-clay relative overflow-hidden">
      <div className="absolute -top-32 -right-20 w-96 h-96 blob bg-rose/20" aria-hidden />
      <div className="absolute -bottom-40 -left-20 w-[28rem] h-[28rem] blob bg-lilac/20" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 py-20">
        <div className="grid lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <div className="bg-clay/10 inline-block p-2 rounded-xl">
              <Logo />
            </div>
            <p className="mt-6 max-w-md font-serif italic text-xl leading-snug text-clay/90">
              "Quatro mãos não bastam — precisamos de oito para moldar afeto em barro."
            </p>
            <div className="mt-8 flex items-start gap-3 text-clay/85 max-w-md">
              <Leaf className="shrink-0 mt-1 text-rose-soft" size={20} />
              <p className="text-sm leading-relaxed">
                <strong className="font-medium text-clay">Sustentabilidade.</strong> Reaproveitamos
                aparas de argila, reciclamos água do torno e usamos esmaltes sem chumbo. Cada peça
                nasce devagar, do jeito que a terra pede.
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-display text-2xl mb-4 text-rose-soft">navegar</h4>
            <ul className="space-y-2 text-sm text-clay/85">
              <li><Link to="/catalogo" className="hover:text-rose-soft">Catálogo</Link></li>
              <li><Link to="/biscoito" className="hover:text-rose-soft">Venda de biscoito</Link></li>
              <li><Link to="/alunos" className="hover:text-rose-soft">Espaço do aluno</Link></li>
              <li><Link to="/workshops" className="hover:text-rose-soft">Workshops</Link></li>
              <li><Link to="/horarios" className="hover:text-rose-soft">Horários</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-2xl mb-4 text-rose-soft">contato</h4>
            <ul className="space-y-3 text-sm text-clay/85">
              <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 shrink-0" /> Rua das Oliveiras, 88<br />Vila do Barro</li>
              <li className="flex items-center gap-2"><Phone size={16} /> (11) 9 8888-0808</li>
              <li className="flex items-center gap-2"><Mail size={16} /> ola@artea8.com.br</li>
            </ul>
            <div className="flex gap-3 mt-5">
              <a aria-label="Instagram" href="#" className="p-2 rounded-full bg-clay/10 hover:bg-rose hover:text-clay transition-colors"><Instagram size={18} /></a>
              <a aria-label="Facebook" href="#" className="p-2 rounded-full bg-clay/10 hover:bg-rose hover:text-clay transition-colors"><Facebook size={18} /></a>
              <a aria-label="Email" href="mailto:ola@artea8.com.br" className="p-2 rounded-full bg-clay/10 hover:bg-rose hover:text-clay transition-colors"><Mail size={18} /></a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-clay/15 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-clay/60">
          <p>© {new Date().getFullYear()} Arte a 8. Modelado à mão, com carinho.</p>
          <p>João · Roberta · Bruna · Isabel</p>
        </div>
      </div>
    </footer>
  );
}
