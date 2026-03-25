import config from "@/config";
import ButtonCheckout from "@/components/ButtonCheckout";

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-base-200">
      <div className="max-w-5xl mx-auto px-8">
        <h2 className="text-3xl font-bold text-center mb-4">Pricing</h2>
        <p className="text-center text-base-content/60 mb-12 max-w-xl mx-auto">
          Simple, transparent pricing. No hidden fees.
        </p>
        <div className="flex flex-col lg:flex-row justify-center items-stretch gap-8">
          {config.stripe.plans.map((plan) => (
            <div
              key={plan.priceId}
              className="card bg-base-100 shadow-xl card-border w-full lg:w-80"
            >
              <div className="card-body items-center text-center">
                <h3 className="card-title text-xl">{plan.name}</h3>
                {plan.description && (
                  <p className="text-base-content/60">{plan.description}</p>
                )}
                <div className="my-4">
                  <span className="text-4xl font-bold">${plan.price}</span>
                  {plan.priceAnchor > 0 && (
                    <span className="text-base-content/40 line-through ml-2">
                      ${plan.priceAnchor}
                    </span>
                  )}
                </div>
                <ul className="space-y-2 text-sm text-left w-full mb-4">
                  {plan.features
                    .filter((f) => f.name)
                    .map((feature) => (
                      <li key={feature.name} className="flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-success flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature.name}
                      </li>
                    ))}
                </ul>
                <div className="card-actions w-full">
                  <ButtonCheckout priceId={plan.priceId} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
