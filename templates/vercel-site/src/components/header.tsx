import Link from "next/link";
import { site } from "@/lib/site";

export function Header() {
  return (
    <header className="border-b border-hairline">
      <div className="mx-auto flex max-w-3xl items-center px-5">
        <Link href="/" className="flex min-h-16 items-center font-bold">
          {site.name}
        </Link>
      </div>
    </header>
  );
}
