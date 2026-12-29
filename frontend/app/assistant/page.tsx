import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function Assistant() {
  return (
    <main className="flex min-h-screen flex-col bg-slate-900 text-white">
      <Navbar />

      <section className="flex-1 px-6 py-12 md:px-12">
        <h1 className="text-3xl font-bold">
          AI Study Assistant
        </h1>

        <p className="mt-4 text-slate-300">
          Your AI-powered study assistant will help you
          understand difficult concepts and answer questions.
        </p>
      </section>

      <Footer />
    </main>
  );
}