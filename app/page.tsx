export default function HomePage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-7xl font-bold tracking-tight">AI SaaS</h1>
        <p className="mt-6 text-xl text-zinc-400">Production version deployed with Stripe billing</p>
        <a href="/dashboard" className="mt-10 inline-block px-8 py-4 bg-white text-black font-semibold rounded-xl">Get Started</a>
      </div>
    </div>
  );
}