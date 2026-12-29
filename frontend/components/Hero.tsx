export default function Hero() {
  return (
    <section
      id="home"
      className="bg-gradient-to-br from-blue-950 to-purple-900 px-5 py-24 text-center"
    >
      <p className="text-purple-300">
        YOUR SMART LEARNING PARTNER
      </p>

      <h1 className="mt-4 text-4xl font-bold text-white md:text-6xl">
        Study Smarter,
        <br />
        Learn Better.
      </h1>

      <p className="mx-auto mt-5 max-w-xl leading-relaxed text-slate-200">
        SmartStudy is your AI-powered learning companion.
        Simplify complex concepts, organise your studies
        and achieve your academic goals.
      </p>

      <a
        href="#features"
        className="mt-6 inline-block rounded-lg bg-violet-600 px-8 py-3 text-white"
      >
        Explore Features
      </a>
    </section>
  );
}