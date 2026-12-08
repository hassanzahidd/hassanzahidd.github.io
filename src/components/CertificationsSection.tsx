import React, { useState } from 'react';
import { CERTIFICATIONS_DATA } from '../data/portfolio';
import { CertificatesStackIllustration } from './Icons';

export const CertificationsSection: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div className="panorama-content panorama-content--top">
      <div className="certifications-layout">
        <div className="certifications-list">
          {CERTIFICATIONS_DATA.map((cert, idx) => (
            <article
              key={`${cert.title}-${cert.date}`}
              className="certification-item metro-stagger"
              style={{ '--stagger': idx } as React.CSSProperties}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <div className="certification-issuer-row">
                <span className="certification-issuer">{cert.issuer}</span>
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certification-link"
                  aria-label={`View ${cert.title} certificate on ${cert.linkLabel}`}
                >
                  {cert.linkLabel}
                </a>
              </div>
              <h2 className="certification-title">
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certification-title-link"
                >
                  {cert.title}
                </a>
              </h2>
              <span className="certification-date">{cert.date}</span>
            </article>
          ))}
        </div>

        <div
          className="cert-stack-wrap metro-stagger"
          style={{ '--stagger': 2 } as React.CSSProperties}
          aria-hidden="true"
        >
          <CertificatesStackIllustration
            className="cert-stack-svg"
            activeIndex={hoveredIdx}
          />
        </div>
      </div>
    </div>
  );
};
