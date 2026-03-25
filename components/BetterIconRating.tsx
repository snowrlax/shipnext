interface BetterIconRatingProps {
  rating: number;
  maxRating?: number;
}

export default function BetterIconRating({
  rating,
  maxRating = 5,
}: BetterIconRatingProps) {
  return (
    <div className="rating rating-sm">
      {Array.from({ length: maxRating }, (_, i) => (
        <input
          key={i}
          type="radio"
          className="mask mask-star-2 bg-warning"
          aria-label={`${i + 1} star`}
          defaultChecked={i + 1 === Math.round(rating)}
          readOnly
        />
      ))}
    </div>
  );
}
