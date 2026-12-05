import { Background } from "@/components/layout/Background";

export default function BackgroundDemo() {
  return (
    <div className="relative h-64 overflow-hidden rounded-lg border border-[color:var(--line-1)] [transform:translateZ(0)]">
      {/* The background is `fixed`; the transform on this frame confines it here. */}
      <Background />
      <p className="helper p-4">Surface + soft glow + 24px dot grid.</p>
    </div>
  );
}
