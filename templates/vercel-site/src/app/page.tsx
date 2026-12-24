import { ButtonLink } from "@/components/button";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <h1 className="text-5xl font-extrabold leading-none tracking-tight md:text-7xl">{site.name}</h1>
      <p className="mt-6 max-w-xl text-lg text-ink-muted md:text-xl">{site.description}</p>
      <ButtonLink href="https://nextjs.org/docs" className="mt-10">
        Read the Next.js docs
      </ButtonLink>
    </>
  );
}
