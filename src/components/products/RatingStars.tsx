import { LuStar, LuStarHalf } from "react-icons/lu";

export const RatingStars = ({ rating = 0 }) => {
  const normalizedRating = Math.max(0, Math.min(5, rating));

  const stars = Array.from({ length: 5 }, (_, index) => {
    const starNumber = index + 1;

    if (normalizedRating >= starNumber) {
      return <LuStar key={index} className="lucide-star icon-full" />;
    }

    if (normalizedRating > starNumber - 1 && normalizedRating < starNumber) {
      return <LuStarHalf key={index} className="lucide-star icon-half" />;
    }

    return <LuStar key={index} className="lucide-star icon-empty" />;
  });

  return (
    <div className="rating-container">
      <div className="stars-wrapper">{stars}</div>
      <span className="rating-text">{normalizedRating.toFixed(1)}</span>
    </div>
  );
};
