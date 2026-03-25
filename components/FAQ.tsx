const faqs = [
  {
    question: "What do I get exactly?",
    answer:
      "You get a fully configured Next.js boilerplate with authentication, payments, emails, and database — ready to customize and deploy.",
  },
  {
    question: "Can I get a refund?",
    answer:
      "Yes! If you are not satisfied, contact us within 7 days for a full refund.",
  },
  {
    question: "I have another question",
    answer:
      "Reach out to us via the support email and we will get back to you as soon as possible.",
  },
] as const;

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-base-100">
      <div className="max-w-2xl mx-auto px-8">
        <h2 className="text-3xl font-bold text-center mb-12">
          Frequently Asked Questions
        </h2>
        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div key={faq.question} className="collapse collapse-arrow bg-base-200">
              <input
                type="radio"
                name="faq-accordion"
                defaultChecked={i === 0}
              />
              <div className="collapse-title text-lg font-medium">
                {faq.question}
              </div>
              <div className="collapse-content">
                <p className="text-base-content/70">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
