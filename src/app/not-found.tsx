import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap grid min-h-svh place-content-center gap-6 text-center">
      <h1 className="text-5xl">Page not found</h1>
      <p><Link href="/" className="btn">Go to the home page</Link></p>
    </main>
  );
}
