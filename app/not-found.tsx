import Link from "next/link";
export default function NotFound() {
  return <div className="wrap grid min-h-[60vh] place-items-center text-center"><div><p className="h-display text-7xl text-brand">404</p><h1 className="mt-3 text-2xl font-bold">Page not found</h1><p className="mt-2 text-muted">The page you are looking for doesn&apos;t exist.</p><Link href="/" className="btn btn-brand mt-6">Go to home</Link></div></div>;
}
