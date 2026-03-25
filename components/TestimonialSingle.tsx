import BetterIconRating from "@/components/BetterIconRating";

interface TestimonialSingleProps {
  quote: string;
  name: string;
  title: string;
  avatarUrl?: string;
  rating?: number;
}

export default function TestimonialSingle({
  quote,
  name,
  title,
  avatarUrl,
  rating = 5,
}: TestimonialSingleProps) {
  return (
    <section className="py-24 bg-base-200">
      <div className="max-w-2xl mx-auto px-8 text-center">
        <BetterIconRating rating={rating} />
        <blockquote className="text-xl leading-relaxed mt-6 mb-8">
          &ldquo;{quote}&rdquo;
        </blockquote>
        <div className="flex items-center justify-center gap-3">
          {avatarUrl && (
            <div className="avatar">
              <div className="w-12 rounded-full">
                <img src={avatarUrl} alt={name} />
              </div>
            </div>
          )}
          <div className="text-left">
            <p className="font-semibold">{name}</p>
            <p className="text-sm text-base-content/60">{title}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
