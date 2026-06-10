import React from "react";

function BrowserFrame({ src, alt, title = "app.splitter.cc" }) {
  return (
    <figure className="browser-frame">
      <div className="frame-bar">
        <span className="frame-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="frame-title">{title}</span>
      </div>
      <img src={src} alt={alt} loading="lazy" />
    </figure>
  );
}

export default BrowserFrame;
