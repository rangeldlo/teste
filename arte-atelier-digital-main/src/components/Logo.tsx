import logo from "@/assets/arte-a-8-logo.jpg";

export function Logo({ size = 44 }: { size?: number }) {
  return (
    <div className="flex items-center gap-3">
      <img
        src={logo}
        alt="Arte a 8"
        width={size}
        height={size}
        className="rounded-lg ring-1 ring-petrol/20"
        style={{ width: size, height: size, objectFit: "cover" }}
      />
      <div className="leading-tight">
        <div className="font-display text-2xl text-petrol">ArteaOito</div>
        <div className="text-[10px] uppercase tracking-[0.28em] text-petrol/70">ateliê, escola</div>
      </div>
    </div>
  );
}
