/**
 * Static content for marketing pages and UI copy.
 * For app configuration (services, auth, theme), see config.ts
 */

export const content = {
  // App identity
  appName: "VectorFast",
  appTagline: "Go from Vibe",
  appTagSubline: "to Vector.",
  appTaglineHighlight: "Instantly.",

  // SEO description
  appDescription:
    "Generate custom AI mascots and vector graphics. Export production-ready icon bundles for iOS, Mac, and Android in seconds. Built for indie hackers who move fast.",

  // Domain (no https://, no trailing slash)
  domainName: "",

  // Feature listicle steps for landing page
  featurelisticleSteps: [
    {
      step: "Prompt",
      title: "Describe your logo and Prompt Your Vibe.",
      description:
        "Use simple, clear language. Mention the style you want (e.g., cute, futuristic, retro).",
      image: "",
    },
    {
      step: "Refine",
      title: "Refine & Vectorize.",
      description:
        "Tweak the style, colors, and layout. Get perfectly clean, scalable vector paths.",
      image: "",
    },
    {
      step: "Export",
      title: "One-Click Export.",
      description:
        "Instantly download formatted icon bundles for every platform. No more manual resizing or folder organization.",
      image: "",
    },
  ],

  // Pricing section
  pricing: {
    headline: "Simple, transparent pricing.",
    subheadline: "Start for free or upgrade to fuel your shipping speed.",
    plans: [
      {
        name: "Starter",
        price: 9,
        period: "/one-time",
        features: [
          "10 Vector Generations",
          "Basic SVG Export",
          "Community Discord Access",
        ],
        buttonText: "Get Started",
        isFeatured: false,
      },
      {
        name: "Pro / Founder",
        price: 49,
        period: "/one-time",
        badge: "MOST POPULAR",
        features: [
          "Unlimited Vector Generations",
          "Xcode & React Bundle Export",
          "Full Commercial License",
          "Priority Vibe-Engine Queue",
          "Custom Branding & Color Sync",
        ],
        buttonText: "Upgrade to Pro",
        isFeatured: true,
      },
    ],
  },

  // faq
  faqs: {
    headline: "Frequently Asked Questions",
    subheadline: "",
    questions: [
      {
        question: "Are the icons really vectors?",
        answer: "Yes. We use a proprietary AI engine to generate clean, scalable vector paths that are ready for production use.",
      },
      {
        question: "How does Xcode export work?",
        answer: "We package your icons into a .xcassets folder that you can drag and drop directly into your Xcode project.",
      },
      {
        question: "Can i use these for Logos?",
        answer: "Abosolutely! VectorFast can be used to generate logos for your brand.",
      },
    ]
  }
} as const;

export default content;
