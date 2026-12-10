import Image from "next/image";
import { AccountLinks } from "@/components/session-actions";

export default function Home() {
  return (
    <main className="grid min-h-dvh place-items-center bg-[#F8F2E6] p-6 text-[#092C21]">
      <section className="w-full max-w-2xl overflow-hidden rounded-3xl border border-[#B8893D]/40 bg-white shadow-sm">
        <h1 className="sr-only">Dorpon Studio</h1>
        <Image
          src="/dorpon-logo.png"
          alt="Salon emblem with the tagline Look good. Feel great."
          width={1536}
          height={1024}
          sizes="(max-width: 720px) calc(100vw - 48px), 672px"
          loading="eager"
          fetchPriority="high"
          className="h-auto w-full"
        />
        <p className="border-t border-[#B8893D]/30 px-5 pt-4 text-center font-medium">
          Salon appointment booking
        </p>
        <nav aria-label="Account" className="flex flex-wrap justify-center gap-3 px-5 pb-5 pt-3">
          <AccountLinks />
        </nav>
      </section>
    </main>
  );
}