import SkeletonLoader from "./SkeletonLoader";

export default function Loading({ cards = 6 }) {
  return <SkeletonLoader cards={cards} />;
}
