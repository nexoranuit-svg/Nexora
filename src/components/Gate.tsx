import type { CSSProperties } from "react";

/** Light strips set into a leaf; `i` staggers their power-up. */
const STRIPS = [0, 1, 2, 3, 4];

function Leaf({ side }: { side: "l" | "r" }) {
  return (
    <div className={`leaf leaf-${side}`}>
      <div className="leaf-face">
        <span className="leaf-trim" />
        <div className="pnl pnl-top"><span className="pnl-ribs" /></div>
        <div className="pnl pnl-mid"><span className="pnl-chev" /></div>
        <div className="pnl pnl-bot"><span className="pnl-ribs" /></div>
        {STRIPS.map((i) => <span key={i} className={`lt lt-${i}`} style={{ "--i": i } as CSSProperties} />)}
        <span className="handle"><span /></span>
        <span className="bolt bolt-1" /><span className="bolt bolt-2" /><span className="bolt bolt-3" />
        <span className="rivets" />
        <span className="leaf-sheen" />
      </div>
      <div className="leaf-edge" />
    </div>
  );
}

/** The entrance: a monumental double door in CSS 3D, a lit corridor behind it, and the world beyond. Purely decorative. */
export default function Gate() {
  return (
    <div className="gate-scene" aria-hidden="true">
      <div className="gate-camera">
        {/* Exterior: wall and polished floor */}
        <div className="g wall wall-t" /><div className="g wall wall-b" /><div className="g wall wall-l" /><div className="g wall wall-r" />
        <div className="g ext-floor"><span className="ext-spill" /></div>

        {/* Corridor and the world beyond */}
        <div className="g cor cor-floor" /><div className="g cor cor-ceil" /><div className="g cor cor-l" /><div className="g cor cor-r" />
        <div className="g world">
          <span className="world-sky" /><span className="world-arches"><i /><i /><i /><i /><i /></span>
          <span className="world-beam" /><span className="world-horizon" /><span className="world-dust" />
        </div>

        {/* Architectural frame */}
        <div className="g frame-shadow" />
        <div className="g frame frame-t"><span className="frame-lt" /><span className="frame-ribs" /></div>
        <div className="g frame frame-l"><span className="frame-lt" /></div>
        <div className="g frame frame-r"><span className="frame-lt" /></div>
        <div className="g plinth plinth-l" /><div className="g plinth plinth-r" />

        {/* Mechanical hinges */}
        {[0, 1, 2].map((i) => <span key={`hl${i}`} className={`g hinge hinge-l h${i}`} />)}
        {[0, 1, 2].map((i) => <span key={`hr${i}`} className={`g hinge hinge-r h${i}`} />)}

        <Leaf side="l" />
        <Leaf side="r" />
        <span className="g seam" />
      </div>
      <div className="gate-light" />
      <div className="gate-vignette" />
    </div>
  );
}
