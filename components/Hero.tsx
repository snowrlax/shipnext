import config from "@/config";

export default function Hero() {
  return (
    <section className="hero min-h-[60vh] bg-base-200">
      <div className="hero-content text-center">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-bold">{config.appName}</h1>
          <p className="py-6 text-lg text-base-content/70">
            {config.appDescription || "Build your SaaS faster than ever. Ship in days, not months."}
          </p>
          <ButtonLead />
        </div>
      </div>
    </section>
  );
}

function ButtonLead() {
  return (
    <a href="#pricing" className="btn btn-primary btn-wide">
      Get Started
    </a>
  );
}
