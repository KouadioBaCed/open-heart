import Image from "next/image";

/** État de chargement global affiché pendant la navigation/streaming. */
export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white">
      <div className="relative">
        <div className="absolute -inset-6 animate-spin-slow rounded-full border-2 border-dashed border-brand-pink/30" />
        <Image
          src="/logo/logo.webp"
          alt="Open Heart Green Vision"
          width={1024}
          height={341}
          priority
          className="h-12 w-auto animate-float"
        />
      </div>
      <div className="mt-8 h-1.5 w-44 overflow-hidden rounded-full bg-cloud">
        <div className="h-full w-1/2 animate-marquee rounded-full bg-brand-gradient" />
      </div>
    </div>
  );
}
