import { Globe } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import Image from "next/image";

const features = [
  {
    title: "Emails",
    description: "Send transactional emails with Mailgun in minutes.",
    icon: (
      <Globe className="h-4 w-4" />
    ),
  },
  {
    title: "Payments",
    description: "Accept one-time and recurring payments with Stripe.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    ),
  },
  {
    title: "Authentication",
    description: "Google OAuth and magic links with NextAuth.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  },
  {
    title: "Database",
    description: "MongoDB with Mongoose for flexible data modeling.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
      </svg>
    ),
  },
] as const;

export default function FeaturesListicle() {
  return (
    <section id="features" className="py-24 sm:py-32">
      <SectionWrapper className="px-6">
        {/* <h2 className="text-3xl font-bold text-center mb-4">
          Everything you need to ship fast
        </h2>
        <p className="text-center text-base-content/60 mb-12 max-w-xl mx-auto">
          Stop reinventing the wheel. Focus on what makes your product unique.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="card bg-base-200">
              <div className="card-body">
                <div className="flex items-center gap-3 mb-2">
                  <div className="badge badge-primary badge-lg p-3">
                    {feature.icon}
                  </div>
                  <h3 className="card-title">{feature.title}</h3>
                </div>
                <p className="text-base-content/70">{feature.description}</p>
              </div>
            </div>
          ))}
        </div> */}

        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="mt-16 first:mt-0 grid items-center gap-12 lg:grid-cols-2 lg:gap-20 even:[&>div:first-child]:order-last">
            <div className="">
              <p className="mb-3 text-[13px] font-medium uppercase tracking-widest text-base-content/50">
                Quick access
              </p>
              <h2 className="font-[family-name:var(--font-gabarito)] text-[28px] leading-tight font-bold tracking-tight sm:text-[32px]">
                Everything you need to ship fast
              </h2>
              <p className="mt-4 text-base text-base-content/70">
                Stop reinventing the wheel. Focus on what makes your product unique.
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-base-content/10 bg-base-200">
              <Image src={"https://www.tinyshots.app/landing/quick-access.webp"}
                alt="Quick access"
                width={400}
                height={400}
                className="w-full"
              />
            </div>
          </div>
        ))}
      </SectionWrapper>
    </section>
  );
}
