import React from "react";

/*
  Alternating two-column row. `media` is any node (an image, a framed
  screenshot, a diagram); `flip` puts it on the left.
*/
function SolutionRow({ eyebrow, title, media, flip = false, children }) {
  return (
    <div className={`solution-row${flip ? " flip" : ""}`}>
      <div className="solution-copy" data-reveal>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
        {children}
      </div>
      <div className="solution-media" data-reveal="0.12">
        {media}
      </div>
    </div>
  );
}

export default SolutionRow;
