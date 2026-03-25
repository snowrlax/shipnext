import BetterIconRating from "@/components/BetterIconRating";

interface TestimonialSmallProps {
  quote: string;
  name: string;
  title: string;
  avatarUrl?: string;
  rating?: number;
}

export default function TestimonialSmall({
  quote,
  name,
  title,
  avatarUrl,
  rating = 5,
}: TestimonialSmallProps) {
  return (
    <div className="card bg-base-100 shadow-sm card-border">
      <div className="card-body card-sm">
        <BetterIconRating rating={rating} />
        <p className="text-base-content/80">&ldquo;{quote}&rdquo;</p>
        <div className="flex items-center gap-3 mt-2">
          {avatarUrl ? (
            <div className="avatar">
              <div className="w-8 rounded-full">
                <img src={avatarUrl} alt={name} />
              </div>
            </div>
          ) : (
            <div className="avatar avatar-placeholder">
              <div className="bg-neutral text-neutral-content w-8 rounded-full">
                <span className="text-xs">{name.charAt(0)}</span>
              </div>
            </div>
          )}
          <div>
            <p className="text-sm font-semibold">{name}</p>
            <p className="text-xs text-base-content/50">{title}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
