import React from "react";

function TeamMember({ name, role, linkedinUrl, imageSrc, delay = 0 }) {
  return (
    <a
      className="team-member"
      href={linkedinUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} — ${role}, on LinkedIn`}
      data-reveal={delay || undefined}
    >
      <div className="team-member-img">
        <img src={imageSrc} alt={name} loading="lazy" />
      </div>
      <div className="team-member-meta">
        <h3 className="member-name">{name}</h3>
        <p className="member-role">{role}</p>
        <span className="member-link">
          LinkedIn
          <svg viewBox="0 0 12 12" aria-hidden="true">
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
      </div>
    </a>
  );
}

export default TeamMember;
