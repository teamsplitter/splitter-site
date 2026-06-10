import React from "react";

/* A cell in the About page's team sheet. */
function TeamMember({ name, role, linkedinUrl, imageSrc }) {
  return (
    <a
      className="sheet-cell sheet-member"
      href={linkedinUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} — ${role}, on LinkedIn`}
    >
      <span className="sm-photo">
        <img src={imageSrc} alt={name} loading="lazy" />
      </span>
      <span className="sm-meta">
        <span className="sm-text">
          <span className="sm-name">{name}</span>
          <span className="sm-role">{role}</span>
        </span>
        <svg className="sm-arrow" viewBox="0 0 12 12" aria-hidden="true">
          <path
            d="M2.5 9.5 9.5 2.5M4.5 2.5h5v5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </a>
  );
}

export default TeamMember;
