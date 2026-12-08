import React from 'react';
import { EXPERIENCE_DATA, EXPERIENCE_TILES, ExperienceTile } from '../data/portfolio';
import {
  FigmaIcon,
  GlobeIcon,
  HierarchyIcon,
  KotlinIcon,
  ShieldCheckIcon,
} from './Icons';

const renderTileIcon = (icon: ExperienceTile['icon']) => {
  switch (icon) {
    case 'globe':
      return <GlobeIcon className="exp-tile__svg exp-tile__svg--lg" />;
    case 'kotlin':
      return <KotlinIcon className="exp-tile__svg" />;
    case 'compose':
      return (
        <img
          src="/assets/experience/compose.png"
          alt="Jetpack Compose"
          className="exp-tile__img"
          draggable={false}
        />
      );
    case 'mvvm':
      return <HierarchyIcon className="exp-tile__svg" />;
    case 'figma':
      return <FigmaIcon className="exp-tile__svg" />;
    case 'security':
      return <ShieldCheckIcon className="exp-tile__svg" />;
    case 'android-studio':
      return (
        <img
          src="/assets/experience/android-studio.png"
          alt="Android Studio"
          className="exp-tile__feature-img"
          draggable={false}
        />
      );
    default:
      return null;
  }
};

export const ExperienceSection: React.FC = () => {
  let staggerCounter = 0;

  return (
    <div className="panorama-content panorama-content--top">
      <div className="experience-layout">
        {/* Left Column: Experience timeline & accomplishments */}
        <div className="experience-list">
          {EXPERIENCE_DATA.map((item) => {
            const headerStagger = staggerCounter++;
            return (
              <article key={item.role} className="experience-item">
                <div
                  className={`experience-role-header metro-stagger ${
                    item.isPrimary ? 'experience-role-header--primary' : 'experience-role-header--secondary'
                  }`}
                  style={{ '--stagger': headerStagger } as React.CSSProperties}
                >
                  <div className="experience-role-line">
                    <h2
                      className={`experience-role ${
                        item.isPrimary ? 'experience-role--primary' : 'experience-role--secondary'
                      }`}
                    >
                      {item.role}
                    </h2>
                    {item.inlineDate && (
                      <span className="experience-inline-date">{item.inlineDate}</span>
                    )}
                  </div>
                  {item.meta && <p className="experience-meta">{item.meta}</p>}
                </div>

                {item.projects && (
                  <div className="experience-projects">
                    {item.projects.map((proj) => {
                      const projStagger = staggerCounter++;
                      return (
                        <div
                          key={proj.name}
                          className="experience-project metro-stagger"
                          style={{ '--stagger': projStagger } as React.CSSProperties}
                        >
                          <div className="experience-project-header">
                            <h3 className="experience-project-name">{proj.name}</h3>
                            <span className="experience-inline-date">{proj.date}</span>
                          </div>
                          <p className="experience-project-desc">{proj.description}</p>
                          {proj.tags && <p className="experience-project-tags">{proj.tags}</p>}
                        </div>
                      );
                    })}
                  </div>
                )}

                {item.bullets && (
                  <ul className="experience-bullets">
                    {item.bullets.map((bullet, bIdx) => {
                      const bulletStagger = staggerCounter++;
                      return (
                        <li
                          key={bIdx}
                          className="experience-bullet metro-stagger"
                          style={{ '--stagger': bulletStagger } as React.CSSProperties}
                        >
                          {bullet}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </article>
            );
          })}
        </div>

        {/* Right Column: 3x3 Metro Live Tile Grid */}
        <div
          className="exp-tile-grid-wrap metro-stagger"
          style={{ '--stagger': 2 } as React.CSSProperties}
          aria-label="Engineering highlights"
        >
          <div className="exp-tile-grid">
            {EXPERIENCE_TILES.map((tile, idx) => {
              const row = Math.floor(idx / 3);
              const col = idx % 3;
              return (
                <div
                  key={tile.id}
                  className={`exp-tile exp-tile--${tile.variant} exp-tile--${tile.kind}`}
                  style={{ '--tile-wave': row + col } as React.CSSProperties}
                >
                  {tile.kind === 'feature-image' ? (
                    renderTileIcon(tile.icon)
                  ) : (
                    <>
                      <div className="exp-tile__top">
                        {tile.kind === 'stat' && (
                          <span className="exp-tile__stat">{tile.stat}</span>
                        )}
                        {tile.icon && renderTileIcon(tile.icon)}
                      </div>
                      <div className="exp-tile__bottom">
                        {tile.title && <span className="exp-tile__title">{tile.title}</span>}
                        {tile.subtitle && (
                          <span className="exp-tile__subtitle">{tile.subtitle}</span>
                        )}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
