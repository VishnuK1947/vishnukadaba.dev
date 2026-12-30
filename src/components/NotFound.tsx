export function NotFound() {
  return (
    <main className="mx-auto min-h-screen max-w-2xl px-6 pt-48 lowercase">
      <p className="label">404</p>
      <h1 className="mt-4 text-xl leading-8 tracking-[0.08em]">page not found.</h1>
      <p className="mt-6">this page doesn't exist or may have moved.</p>
      <a href="/" className="mt-8 inline-block border-b border-line transition-colors hover:border-manta">
        go back home
      </a>
    </main>
  );
}
