const features = [
  {
    icon: "🤖",
    title: "AI Study Assistant",
    description: "Get help understanding difficult topics and concepts."
  },
  {
    icon: "📝",
    title: "Smart Notes",
    description: "Organise your notes and revise important concepts."
  },
  {
    icon: "📅",
    title: "Study Planner",
    description: "Create a schedule and manage your daily study goals."
  },
  {
    icon: "📊",
    title: "Progress Tracker",
    description: "Monitor your learning progress and stay motivated."
  }
];

export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#0f172a",
      color: "white",
      fontFamily: "Arial, sans-serif"
    }}>

      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 6%",
        borderBottom: "1px solid #334155",
        flexWrap: "wrap",
        gap: "15px"
      }}>
        <h2 style={{ color: "#60a5fa" }}>
          SmartStudy
        </h2>

        <div style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap"
        }}>
          <a href="#home" style={{ color: "white" }}>Home</a>
          <a href="#features" style={{ color: "white" }}>Features</a>
          <a
          href="/dashboard"
          style={{ color: "white", textDecoration: "none" }}
          >
          Dashboard
          </a>
        </div>
      </nav>

      <section id="home" style={{
        textAlign: "center",
        padding: "90px 20px",
        background: "linear-gradient(135deg,#172554,#4c1d95)"
      }}>
        <p style={{ color: "#c4b5fd" }}>
          YOUR SMART LEARNING PARTNER
        </p>

        <h1 style={{ fontSize: "clamp(36px, 6vw, 65px)" }}>
          Study Smarter,
          <br />
          Learn Better.
        </h1>

        <p style={{
          maxWidth: "550px",
          margin: "20px auto",
          lineHeight: "1.7",
          color: "#e2e8f0"
        }}>
          SmartStudy is your AI-powered learning companion.
          Simplify complex concepts, organise your studies
          and achieve your academic goals.
        </p>

        <a href="#features" style={{
          display: "inline-block",
          background: "#7c3aed",
          color: "white",
          padding: "14px 30px",
          borderRadius: "10px",
          textDecoration: "none",
          marginTop: "20px"
        }}>
          Explore Features
        </a>
      </section>

      <section id="features" style={{
        padding: "60px 6%"
      }}>
        <h2 style={{
          textAlign: "center",
          fontSize: "32px"
        }}>
          Everything You Need to Study
        </h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "20px",
          marginTop: "35px"
        }}>
          {features.map((feature) => (
            <article
              key={feature.title}
              style={{
                background: "#1e293b",
                border: "1px solid #334155",
                padding: "25px",
                borderRadius: "16px"
              }}
            >
              <span style={{ fontSize: "35px" }}>
                {feature.icon}
              </span>

              <h3 style={{ color: "#93c5fd" }}>
                {feature.title}
              </h3>

              <p style={{
                color: "#cbd5e1",
                lineHeight: "1.6"
              }}>
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <footer style={{
        textAlign: "center",
        padding: "25px",
        borderTop: "1px solid #334155",
        color: "#94a3b8"
      }}>
        © 2026 SmartStudy
      </footer>

    </main>
  );
}