import vase from "@/assets/piece-vase-rose.jpg";
import bowl from "@/assets/piece-bowl-teal.jpg";
import fusing from "@/assets/piece-fusing-glass.jpg";
import mugs from "@/assets/piece-mugs.jpg";
import biscoito from "@/assets/piece-biscoito.jpg";
import biscoito2 from "@/assets/piece-biscoito-2.jpg";

export type Piece = {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  category: "vaso" | "utensilio" | "fusing" | "biscoito";
  by?: string;
};

export const pieces: Piece[] = [
  { id: "v1", title: "Vaso Aurora", description: "Torneado à mão, esmalte rose acetinado.", price: 320, image: vase, category: "vaso", by: "Roberta" },
  { id: "u1", title: "Tigela Petróleo", description: "Esmalte profundo, queima reduzida.", price: 180, image: bowl, category: "utensilio", by: "João" },
  { id: "f1", title: "Fusing Florescência", description: "Vidros fundidos, paleta lilás.", price: 460, image: fusing, category: "fusing", by: "Isabel" },
  { id: "u2", title: "Trio Caracol", description: "Canecas em rose e lilás suaves.", price: 240, image: mugs, category: "utensilio", by: "Bruna" },
  { id: "v2", title: "Vaso Cântaro", description: "Forma orgânica, base argila exposta.", price: 380, image: vase, category: "vaso", by: "Roberta" },
  { id: "u3", title: "Cumbuca Maré", description: "Esmalte petróleo cintilante.", price: 160, image: bowl, category: "utensilio", by: "João" },
  { id: "f2", title: "Painel Pétalas", description: "Painel em fusing glass, 30×30cm.", price: 720, image: fusing, category: "fusing", by: "Isabel" },
  { id: "u4", title: "Caneca Manhã", description: "Edição limitada, oito unidades.", price: 95, image: mugs, category: "utensilio", by: "Bruna" },
];

export const biscoitoPieces: Piece[] = [
  { id: "b1", title: "Vasos em biscoito", description: "Conjunto de 6 formas variadas, prontos para esmalte.", price: 220, image: biscoito, category: "biscoito" },
  { id: "b2", title: "Pratos rasos (set 6)", description: "Borda lisa, ideal para pintura sob esmalte.", price: 180, image: biscoito2, category: "biscoito" },
  { id: "b3", title: "Tigelas pequenas (set 4)", description: "Diâmetro 12cm, queima 1000°C.", price: 140, image: biscoito2, category: "biscoito" },
  { id: "b4", title: "Vasinhos solteiros", description: "Unidade, alturas 8–14cm.", price: 38, image: biscoito, category: "biscoito" },
];

export const formatPrice = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
