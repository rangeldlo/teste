import { type Piece, formatPrice } from "@/data/pieces";

export function PieceCard({ piece }: { piece: Piece }) {
  return (
    <article className="group card-clay overflow-hidden transition-all hover:-translate-y-1 hover:shadow-xl">
      <div className="aspect-[4/5] overflow-hidden bg-clay-deep/30">
        <img
          src={piece.image}
          alt={piece.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-xl text-petrol leading-tight">{piece.title}</h3>
          <span className="font-medium text-rose whitespace-nowrap">{formatPrice(piece.price)}</span>
        </div>
        <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{piece.description}</p>
        {piece.by && (
          <p className="mt-3 text-xs uppercase tracking-[0.18em] text-petrol/60">por {piece.by}</p>
        )}
      </div>
    </article>
  );
}
