import React from "react";

export function PixelWhaleMascot({ className = "w-32 h-24" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 24"
      shapeRendering="crispEdges"
      className={className}
      role="img"
      aria-label="Pixel art cyan whale mascot"
    >
      {/* Spout */}
      <rect x="11" y="2" width="2" height="1" fill="#4ADE80" />
      <rect x="15" y="2" width="2" height="1" fill="#3DE0FF" />
      <rect x="13" y="3" width="2" height="3" fill="#3DE0FF" />
      {/* Dorsal & Head */}
      <rect x="8" y="6" width="13" height="2" fill="#3DE0FF" />
      <rect x="5" y="8" width="17" height="3" fill="#3DE0FF" />
      <rect x="4" y="11" width="19" height="3" fill="#14B8A6" />
      {/* Belly */}
      <rect x="5" y="14" width="16" height="3" fill="#0F766E" />
      <rect x="7" y="17" width="12" height="2" fill="#0B1F3A" />
      {/* Belly ribs */}
      <rect x="7" y="15" width="1" height="2" fill="#3DE0FF" opacity="0.6" />
      <rect x="10" y="15" width="1" height="2" fill="#3DE0FF" opacity="0.6" />
      <rect x="13" y="15" width="1" height="2" fill="#3DE0FF" opacity="0.6" />
      {/* Eye */}
      <rect x="7" y="10" width="2" height="2" fill="#05080A" />
      <rect x="7" y="10" width="1" height="1" fill="#D6E4EC" />
      {/* Fin */}
      <rect x="12" y="14" width="3" height="2" fill="#3DE0FF" />
      <rect x="13" y="16" width="3" height="1" fill="#14B8A6" />
      {/* Tail */}
      <rect x="23" y="11" width="2" height="3" fill="#14B8A6" />
      <rect x="25" y="10" width="2" height="4" fill="#3DE0FF" />
      <rect x="27" y="8" width="3" height="2" fill="#3DE0FF" />
      <rect x="27" y="14" width="3" height="2" fill="#14B8A6" />
      {/* Trailing pixels */}
      <rect x="1" y="9" width="1" height="1" fill="#3DE0FF" opacity="0.7" />
      <rect x="2" y="6" width="1" height="1" fill="#4ADE80" opacity="0.6" />
    </svg>
  );
}

export function PixelFolderIcon({
  open = false,
  className = "w-4 h-4",
}: {
  open?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {open ? (
        <>
          <rect x="1" y="3" width="5" height="2" fill="#3DE0FF" />
          <rect x="1" y="5" width="12" height="2" fill="#14B8A6" />
          <rect x="2" y="7" width="13" height="6" fill="#3DE0FF" opacity="0.85" />
          <rect x="3" y="8" width="11" height="4" fill="#0A1117" />
          <rect x="4" y="9" width="7" height="1" fill="#4ADE80" />
        </>
      ) : (
        <>
          <rect x="1" y="3" width="5" height="2" fill="#3DE0FF" />
          <rect x="1" y="5" width="14" height="8" fill="#14B8A6" />
          <rect x="2" y="6" width="12" height="6" fill="#0A1117" />
          <rect x="2" y="5" width="12" height="1" fill="#3DE0FF" />
        </>
      )}
    </svg>
  );
}

export function PixelAvatar({ className = "w-20 h-20" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      className={className}
      role="img"
      aria-label="Pixel art developer avatar"
    >
      <rect width="24" height="24" rx="2" fill="#0B1F3A" />
      {/* Subtle grid corner accents */}
      <rect x="1" y="1" width="2" height="1" fill="#3DE0FF" opacity="0.4" />
      <rect x="1" y="1" width="1" height="2" fill="#3DE0FF" opacity="0.4" />
      <rect x="21" y="22" width="2" height="1" fill="#4ADE80" opacity="0.4" />
      {/* Hair */}
      <rect x="6" y="4" width="12" height="4" fill="#05080A" />
      <rect x="5" y="6" width="2" height="9" fill="#05080A" />
      <rect x="17" y="6" width="2" height="9" fill="#05080A" />
      {/* Face */}
      <rect x="7" y="7" width="10" height="8" fill="#14B8A6" opacity="0.9" />
      <rect x="8" y="8" width="8" height="6" fill="#D6E4EC" opacity="0.88" />
      {/* Glasses / Visor */}
      <rect x="7" y="10" width="4" height="2" fill="#05080A" />
      <rect x="13" y="10" width="4" height="2" fill="#05080A" />
      <rect x="11" y="10" width="2" height="1" fill="#3DE0FF" />
      <rect x="8" y="10" width="2" height="1" fill="#3DE0FF" />
      <rect x="14" y="10" width="2" height="1" fill="#3DE0FF" />
      {/* Smile */}
      <rect x="10" y="13" width="4" height="1" fill="#05080A" />
      {/* Hoodie / Terminal shoulders */}
      <rect x="5" y="16" width="14" height="7" fill="#0A1117" />
      <rect x="6" y="16" width="12" height="1" fill="#3DE0FF" />
      <rect x="9" y="18" width="6" height="2" fill="#4ADE80" opacity="0.85" />
    </svg>
  );
}
