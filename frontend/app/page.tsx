import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Card from "../components/Card";
import Footer from "../components/Footer";

const features = [
  {
    icon: "🤖",
    title: "AI Study Assistant",
    description:
      "Get help understanding difficult topics and concepts.",
  },
  {
    icon: "📝",
    title: "Smart Notes",
    description:
      "Organise your notes and revise important concepts.",
  },
  {
    icon: "📅",
    title: "Study Planner",
    description:
      "Create a schedule and manage your daily study goals.",
  },
  {
    icon: "📊",
    title: "Progress Tracker",
    description:
      "Monitor your learning progress and stay motivated.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900 text-white">
      <Navbar />

      <Hero />

      <section id="features" className="px-[6%] py-16">
        <h2 className="text-center text-3xl font-bold">
          Everything You Need to Study
        </h2>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}