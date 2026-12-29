export default function Hero() {
  return (
    <section className="bg-blue-50 px-6 py-20 text-center">
      <h1 className="text-4xl font-bold text-gray-900">
        Study Smarter with AI
      </h1>

      <p className="mx-auto mt-4 max-w-xl text-gray-600">
        Your AI-powered learning companion for smarter,
        easier and more organized studying.
      </p>

      <a
        href="/dashboard"
        className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 text-white"
      >
        Get Started
      </a>
    </section>
  );
}