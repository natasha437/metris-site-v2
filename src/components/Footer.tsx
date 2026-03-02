import Image from "next/image";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-6 py-8 sm:flex-row sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="relative h-6 w-[110px]">
            <Image
              src="/metris-logo.png"
              alt="Metris"
              fill
              className="object-contain"
              sizes="110px"
            />
          </div>
          <p className="text-xs text-neutral-500">© {year} Metris. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

