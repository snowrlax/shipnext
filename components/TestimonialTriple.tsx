import TestimonialSmall from "@/components/TestimonialSmall";

interface Testimonial {
  quote: string;
  name: string;
  title: string;
  avatarUrl?: string;
  rating?: number;
}

interface TestimonialTripleProps {
  testimonials: readonly [Testimonial, Testimonial, Testimonial];
}

export default function TestimonialTriple({
  testimonials,
}: TestimonialTripleProps) {
  return (
    <section className="py-24 bg-base-100">
      <div className="max-w-5xl mx-auto px-8">
        <h2 className="text-3xl font-bold text-center mb-12">
          What our customers say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <TestimonialSmall key={t.name} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}
