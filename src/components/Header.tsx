import Image from "next/image";
import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-7 w-[120px]">
            <Image
              src="/metris-logo.png"
              alt="Metris"
              fill
              className="object-contain"
              sizes="120px"
              priority
            />
          </div>
        </Link>
        <Link
          href="https://calendly.com/natashaljones-book/"
          className="inline-flex items-center rounded-lg bg-brand-primary px-4 py-2 text-xs font-medium text-white shadow-sm transition hover:bg-indigo-600"
        >
          Book A Call
        </Link>
      </div>
    </header>
  );
}

