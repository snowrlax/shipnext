import themes from "daisyui/theme/object";

const config = {
  // REQUIRED
  appName: "VectorFast",
  appTagline: "Go from Vibe",
  appTagSubline: "to Vector.",
  appTaglineHighlight: "Instantly.",
  // REQUIRED: a short description of your app for SEO tags (can be overwritten)
  appDescription: "Generate custom AI mascots and vector graphics. Export production-ready icon bundles for iOS, Mac, and Android in seconds. Built for indie hackers who move fast.",
  // REQUIRED (no https://, not trailing slash /, just the domain name)
  domainName: "",

  // Stripe
  stripe: {
    // Create multiple plans in your Stripe dashboard, then add them here.
    // You can add as many plans as you want, just make sure to add the priceId.
    plans: [
      {
        priceId:
          process.env.NODE_ENV === "development"
            ? "price_dev_example"
            : "price_prod_example",
        name: "Starter",
        description: "",
        price: 0,
        priceAnchor: 0,
        features: [
          { name: "" },
        ],
      },
    ],
  },

  // Mailgun (for sending emails)
  mailgun: {
    // subdomain to use when sending emails, if you don't have a subdomain, just remove it
    subdomain: "mg",
    // email address to send from (eg: "support@yourdomain.com")
    fromNoReply: `noreply@mg.yourdomain.com`,
    // email address to forward support emails to (eg: "support@yourdomain.com")
    fromAdmin: `support@mg.yourdomain.com`,
    // email used in the "reply-to" header of support emails
    supportEmail: "support@yourdomain.com",
  },

  // NextAuth authentication
  auth: {
    // login page path
    loginUrl: "/api/auth/signin",
    // callback page path after login
    callbackUrl: "/dashboard",
  },

  // DaisyUI theme to use (light, dark, vectorfast, cupcake, bumblebee, emerald, etc.)
  // See full list: https://daisyui.com/docs/themes/
  // Custom "vectorfast" theme is a dark theme inspired by DataFast
  theme: "vectorfast",
  // Available themes from daisyUI
  themes: themes,
} as const;

export default config;
