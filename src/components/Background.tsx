export function NoiseLayer() {
  return (
    <svg
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        opacity: 0.032,
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      <filter id="n">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#n)" />
    </svg>
  );
}

export function GridLayer() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        backgroundImage:
          "linear-gradient(rgba(139,92,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.04) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}

export function Orb({ style }: { style: React.CSSProperties }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        borderRadius: "50%",
        filter: "blur(90px)",
        pointerEvents: "none",
        zIndex: 0,
        ...style,
      }}
    />
  );
}

export function BackgroundScene() {
  return (
    <>
      <NoiseLayer />
      <GridLayer />
      <Orb
        style={{
          width: "700px",
          height: "700px",
          top: "-260px",
          right: "-160px",
          background: "radial-gradient(circle, rgba(109,40,217,0.18) 0%, transparent 70%)",
        }}
      />
      <Orb
        style={{
          width: "500px",
          height: "500px",
          bottom: "-160px",
          left: "-120px",
          background: "radial-gradient(circle, rgba(139,92,246,0.11) 0%, transparent 70%)",
        }}
      />
    </>
  );
}
