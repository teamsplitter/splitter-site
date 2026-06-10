import React from "react";
import { Link } from "react-router-dom";

function CtaBand({ title, text, actionText, actionTo }) {
  return (
    <section className="cta-band">
      <div className="container">
        <div className="cta-panel">
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <Link to={actionTo} className="btn btn-light">
            {actionText}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CtaBand;
