import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-[75vh] bg-[#f7f5f2] px-5 pb-24 pt-36 text-[#161616] sm:px-6 md:px-10 md:pt-44 lg:px-16">
      <div className="mx-auto max-w-7xl border-t border-black/10 pt-10">
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#6d6d6d]">STANADI</p>
        <h1 className="mt-5 max-w-3xl font-display text-5xl font-light leading-[0.98] sm:text-6xl md:text-7xl">
          Despre STANADI este acum pe pagina principală.
        </h1>
        <p className="mt-7 max-w-xl text-sm leading-7 text-[#5f5f5f] md:text-base">
          Am simplificat site-ul. Informațiile despre modul de lucru și pachete sunt integrate direct în homepage.
        </p>
        <Link href="/" className="mt-10 inline-flex border-b border-black pb-1 text-xs font-medium uppercase tracking-[0.18em]">
          Pagina principală
        </Link>
      </div>
    </div>
  );
}
