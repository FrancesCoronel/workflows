export function Footer() {
  return (
    <footer className="border-t border-hairline text-ink-muted">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-6 px-5 py-4">
        <p>
          Made by{" "}
          <a href="https://francescoronel.com" className="inline-flex min-h-11 items-center underline">
            Frances Coronel
          </a>
        </p>
        <a href="/llms.txt" className="inline-flex min-h-11 items-center underline">
          For AI agents
        </a>
      </div>
    </footer>
  );
}
