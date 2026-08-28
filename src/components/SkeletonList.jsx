export default function SkeletonList({ count = 6 }) {
  return (
    <div className="tl-skel">
      {Array.from({ length: count }).map((_, i) => (
        <div className="tl-skel-row" key={i} />
      ))}
    </div>
  );
}
