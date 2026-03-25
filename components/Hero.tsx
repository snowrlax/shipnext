import config from "@/config";
import ButtonLead from "./ButtonLead";

export default function Hero() {
  return (
    <section className="hero min-h-[60vh] bg-base-200">
      <div className="hero-content text-center">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-bold">{config.appName}</h1>
          <p className="py-6 text-lg text-base-content/70">
            {config.appDescription || "Build your SaaS faster than ever. Ship in days, not months."}
          </p>
          {/* <blockquote className="text-center text-2xl font-semibold text-gray-900 italic">
            When you look
            <span className="relative inline-block before:absolute before:-inset-1 before:block before:-skew-y-3 before:bg-pink-500">
              <span className="relative text-white dark:text-gray-950">annoyed</span>
            </span>
            all the time, people think that you're busy.
          </blockquote> */}
          <ButtonLead />
        </div>
      </div>
    </section>
  );
}
