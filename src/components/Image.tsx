import { useState } from "react";

interface ImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}

const fallbackImage =
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&auto=format&fit=crop";

export default function Image({
  src,
  alt,
  className = "",
  width,
  height,
  priority,
}: ImageProps) {
  const [error, setError] = useState(false);

  return (
    <img
      src={error ? fallbackImage : src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => setError(true)}
      className={`w-full h-full object-cover block ${className}`}
    />
  );
}
