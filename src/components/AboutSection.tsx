import React from 'react';
import { ABOUT_DATA } from '../data/portfolio';

export const AboutSection: React.FC = () => (
  <div className="panorama-content panorama-content--top">
    <div className="about-layout">
      <div className="about-container">
        <p className="about-lead metro-stagger" style={{ '--stagger': 0 } as React.CSSProperties}>
          {ABOUT_DATA.lead}
        </p>
        <p className="about-body metro-stagger" style={{ '--stagger': 1 } as React.CSSProperties}>
          {ABOUT_DATA.body}
        </p>
      </div>

      <div
        className="about-photo-frame metro-stagger"
        style={{ '--stagger': 2 } as React.CSSProperties}
      >
        <img
          src={ABOUT_DATA.photo}
          alt={ABOUT_DATA.photoAlt}
          className="about-photo"
          draggable={false}
        />
      </div>
    </div>
  </div>
);
