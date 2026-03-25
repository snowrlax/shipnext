import TestimonialSmall from "@/components/TestimonialSmall";

interface Testimonial {
  quote: string;
  name: string;
  title: string;
  avatarUrl?: string;
  rating?: number;
}

interface TestimonialGridProps {
  testimonials: readonly Testimonial[];
}

export default function TestimonialGrid({
  testimonials,
}: TestimonialGridProps) {
  return (
    <section className="py-24 bg-base-200">
      <div className="max-w-6xl mx-auto px-8">
        <h2 className="text-3xl font-bold text-center mb-12">
          Loved by makers worldwide
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <TestimonialSmall key={t.name} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}
