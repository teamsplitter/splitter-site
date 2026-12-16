import React from "react";
import { initials } from "../lib/initials";

function TeamMember({ name, role, linkedinUrl, imageSrc }) {
  const body = (
    <>
      <div className="team-member-img">
        {imageSrc ? (
          <img src={imageSrc} alt={name} loading="lazy" />
        ) : (
          <span className="team-member-initials" aria-hidden="true">
            {initials(name)}
          </span>
        )}
      </div>
      <div className="team-member-meta">
        <h3 className="member-name">{name}</h3>
        <p className="member-role">{role}</p>
        {linkedinUrl && (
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
        )}
      </div>
    </>
  );

  if (!linkedinUrl) {
    return <div className="team-member">{body}</div>;
  }

  return (
    <a
      className="team-member"
      href={linkedinUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} — ${role}, on LinkedIn`}
    >
      {body}
    </a>
  );
}

export default TeamMember;
