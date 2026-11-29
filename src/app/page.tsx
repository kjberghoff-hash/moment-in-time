export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black px-6 text-center text-white">
      <h1 className="text-5xl font-bold tracking-widest sm:text-7xl">
        MOMENT IN TIME
      </h1>
      <p className="mt-6 max-w-xl text-lg text-neutral-400">
        Your tagline goes here.
      </p>
      <button className="mt-10 rounded-full bg-white px-8 py-3 font-semibold text-black transition hover:bg-neutral-200">
        Get Started
      </button>
    </main>
  );
}

