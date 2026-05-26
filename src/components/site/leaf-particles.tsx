export function LeafParticles({ count = 14 }: { count?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="leaf-particle" style={{
          left: `${(i * 73) % 100}%`,
          top: `-${20 + (i * 17) % 30}px`,
          animationDelay: `${(i * 1.3) % 14}s`,
          animationDuration: `${10 + (i % 6)}s`,
          opacity: 0.5,
        }} />
      ))}
    </div>
  );
}
