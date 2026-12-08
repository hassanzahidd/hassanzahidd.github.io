import React, { useCallback, useEffect, useRef, useState } from 'react';
import { PROJECTS_DATA, ProjectItem } from '../data/portfolio';
import { MyAnnTacAppTile, OrbitAppTile } from './Icons';
import { MetroTiltButton } from './MetroTilt';

interface ProjectsSectionProps {
  collapseSignal: number;
  isExiting?: boolean;
  onActiveProjectChange: (id: ProjectItem['id'] | null) => void;
}

const PEEK_HOVER_PROFILES = [
  { lift: '-3px', tilt: '-3.5deg', shiftX: '-2px' },
  { lift: '-7px', tilt: '0deg', shiftX: '0px' },
  { lift: '-3px', tilt: '3.5deg', shiftX: '2px' },
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  collapseSignal,
  isExiting = false,
  onActiveProjectChange,
}) => {
  const [activeId, setActiveId] = useState<ProjectItem['id'] | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<{
    project: ProjectItem;
    index: number;
  } | null>(null);

  const lastCollapseSignalRef = useRef(collapseSignal);
  const toastTimerRef = useRef<number | null>(null);

  const effectiveActiveId = isExiting ? null : activeId;

  const closeDetail = useCallback(() => {
    setActiveId(null);
  }, []);

  useEffect(() => {
    if (!isExiting) {
      onActiveProjectChange(effectiveActiveId);
    }
  }, [effectiveActiveId, isExiting, onActiveProjectChange]);

  useEffect(() => {
    if (collapseSignal !== lastCollapseSignalRef.current) {
      lastCollapseSignalRef.current = collapseSignal;
      setActiveId(null);
      setLightbox(null);
    }
  }, [collapseSignal]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (isExiting) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightbox) {
        if (e.key === 'Escape') {
          e.preventDefault();
          setLightbox(null);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          setLightbox((prev) =>
            prev
              ? {
                  ...prev,
                  index: (prev.index + 1) % prev.project.screenshots.length,
                }
              : null
          );
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setLightbox((prev) =>
            prev
              ? {
                  ...prev,
                  index:
                    (prev.index - 1 + prev.project.screenshots.length) %
                    prev.project.screenshots.length,
                }
              : null
          );
        }
        return;
      }

      if (e.key === 'Escape' && activeId) {
        e.preventDefault();
        closeDetail();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isExiting, lightbox, activeId, closeDetail]);

  const handleSelectProject = (id: ProjectItem['id']) => {
    if (isExiting) return;
    if (activeId === id) {
      closeDetail();
    } else {
      setActiveId(id);
    }
  };

  const handleCaseStudyClick = (project: ProjectItem) => {
    if (project.caseStudyUrl) {
      window.open(project.caseStudyUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    setToast(`${project.title} case study — coming soon`);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  };

  const handlePlayStoreClick = (project: ProjectItem) => {
    window.open(project.playStoreUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="panorama-content panorama-content--top"
      onClick={(e) => {
        if (e.target === e.currentTarget && activeId) {
          closeDetail();
        }
      }}
    >
      <div
        className={`projects-split ${effectiveActiveId ? 'has-active' : ''}`}
        onClick={(e) => {
          if (e.target === e.currentTarget && activeId) {
            closeDetail();
          }
        }}
      >
        {/* Left Column: Click-only selection; hovering plays a playful wiggle on logo + peeking screenshots */}
        <div className="projects-list-column">
          {PROJECTS_DATA.map((project, idx) => {
            const isSelected = effectiveActiveId === project.id;
            const isDimmed = effectiveActiveId !== null && !isSelected;

            const peekShots = project.screenshots
              .filter((s) => typeof s.peekOrder === 'number')
              .sort((a, b) => (a.peekOrder ?? 0) - (b.peekOrder ?? 0));

            return (
              <article
                key={project.id}
                className={`project-row-v2 metro-stagger ${
                  isSelected ? 'is-selected' : ''
                } ${isDimmed ? 'is-dimmed' : ''}`}
                style={{ '--stagger': idx } as React.CSSProperties}
              >
                <button
                  type="button"
                  className="project-row-v2__logo-btn"
                  aria-label={`Open ${project.title} screenshots and links`}
                  aria-expanded={isSelected}
                  tabIndex={isSelected ? -1 : 0}
                  onClick={() => handleSelectProject(project.id)}
                >
                  {/* 3 tilted (20deg) miniature screenshots peeking behind top-right corner */}
                  <span
                    className={`project-tile-peek project-tile-peek--${project.aspectRatio}`}
                    aria-hidden="true"
                  >
                    {peekShots.map((shot, peekIdx) => {
                      const profile = PEEK_HOVER_PROFILES[peekIdx] ?? PEEK_HOVER_PROFILES[1];
                      return (
                        <span
                          key={shot.id}
                          className={`project-tile-peek__card project-tile-peek__card--${project.aspectRatio}`}
                          style={
                            {
                              '--peek-lift': profile.lift,
                              '--peek-tilt': profile.tilt,
                              '--peek-shift-x': profile.shiftX,
                            } as React.CSSProperties
                          }
                        >
                          <img
                            src={shot.thumb}
                            alt=""
                            loading="eager"
                            decoding="async"
                            draggable={false}
                          />
                        </span>
                      );
                    })}
                  </span>

                  <span className="project-row-v2__tile-wrap">
                    {project.id === 'orbit' ? (
                      <OrbitAppTile className="project-row-v2__tile" />
                    ) : (
                      <MyAnnTacAppTile className="project-row-v2__tile" />
                    )}
                    {/* Flush bottom-right #058A00 arrow badge from Figma */}
                    <span className="project-tile-arrow" aria-hidden="true">
                      <img
                        src="/assets/icons/arrow-right.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="project-tile-arrow__svg"
                        draggable={false}
                      />
                    </span>
                  </span>
                </button>

                <div
                  className="project-row-v2__copy"
                  role="button"
                  tabIndex={0}
                  aria-expanded={isSelected}
                  onClick={() => handleSelectProject(project.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectProject(project.id);
                    }
                  }}
                >
                  <h2 className="project-title">{project.title}</h2>
                  <p className="project-description">
                    {project.descriptionSegments.map((seg, segIdx) =>
                      seg.highlight ? (
                        <span key={segIdx} className="project-description__highlight">
                          {seg.text}
                        </span>
                      ) : (
                        <React.Fragment key={segIdx}>{seg.text}</React.Fragment>
                      )
                    )}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Right Showcase Layer: Pre-mounted GPU Smart-Animate flight from each project's
            idle tile + 20deg peek stack into its progressive arched Figma fan on click */}
        <div
          className="projects-fan-host"
          onClick={(e) => {
            if (e.target === e.currentTarget && activeId) {
              closeDetail();
            }
          }}
        >
          {PROJECTS_DATA.map((project) => {
            const isOpen = effectiveActiveId === project.id;
            const leftShots = project.screenshots.filter((s) => s.side === 'left');
            const rightShots = project.screenshots.filter((s) => s.side === 'right');

            return (
              <div
                key={project.id}
                className={`projects-fan-stage projects-fan-stage--${project.aspectRatio} ${
                  isOpen ? 'is-open' : ''
                }`}
                aria-hidden={!isOpen}
                onClick={(e) => {
                  if (e.target === e.currentTarget && isOpen) {
                    closeDetail();
                  }
                }}
              >
                <div className="projects-fan-row">
                  {/* Left arched tilted screenshots (-12deg, -10deg) */}
                  <div className="projects-fan-group projects-fan-group--left">
                    {leftShots.map((shot, i) => {
                      const fullIdx = project.screenshots.findIndex((s) => s.id === shot.id);
                      const distFromCenter = leftShots.length - i;
                      const relX = `${-8.2 * distFromCenter}vw`;
                      return (
                        <button
                          key={shot.id}
                          type="button"
                          className="fan-shot fan-shot--left"
                          style={
                            {
                              '--fan-i': distFromCenter - 1,
                              '--fan-angle': `${shot.fanAngle}deg`,
                              '--fan-hover-angle': `${shot.fanAngle * 0.45}deg`,
                              '--fan-y': `${shot.fanY}px`,
                              '--shot-rel-x': relX,
                            } as React.CSSProperties
                          }
                          tabIndex={isOpen ? 0 : -1}
                          aria-label={`Inspect ${shot.alt}`}
                          onClick={() => setLightbox({ project, index: fullIdx })}
                        >
                          <img
                            src={shot.thumb}
                            alt={shot.alt}
                            loading="eager"
                            decoding="async"
                            draggable={false}
                          />
                        </button>
                      );
                    })}
                  </div>

                  {/* Center upright app tile logo — click to collapse back to idle row */}
                  <button
                    type="button"
                    className="fan-center-logo"
                    tabIndex={isOpen ? 0 : -1}
                    aria-label={`Close ${project.title} preview`}
                    onClick={closeDetail}
                  >
                    {project.id === 'orbit' ? (
                      <OrbitAppTile className="fan-center-logo__tile" />
                    ) : (
                      <MyAnnTacAppTile className="fan-center-logo__tile" />
                    )}
                  </button>

                  {/* Right arched tilted screenshots (+8deg/+10deg/+12deg) */}
                  <div className="projects-fan-group projects-fan-group--right">
                    {rightShots.map((shot, i) => {
                      const fullIdx = project.screenshots.findIndex((s) => s.id === shot.id);
                      const distFromCenter = i + 1;
                      const relX = `${8.2 * distFromCenter}vw`;
                      return (
                        <button
                          key={shot.id}
                          type="button"
                          className="fan-shot fan-shot--right"
                          style={
                            {
                              '--fan-i': i,
                              '--fan-angle': `${shot.fanAngle}deg`,
                              '--fan-hover-angle': `${shot.fanAngle * 0.45}deg`,
                              '--fan-y': `${shot.fanY}px`,
                              '--shot-rel-x': relX,
                            } as React.CSSProperties
                          }
                          tabIndex={isOpen ? 0 : -1}
                          aria-label={`Inspect ${shot.alt}`}
                          onClick={() => setLightbox({ project, index: fullIdx })}
                        >
                          <img
                            src={shot.thumb}
                            alt={shot.alt}
                            loading="eager"
                            decoding="async"
                            draggable={false}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Two Dark-Gray (#333333) Metro Action Tiles beneath the center logo */}
                <div className="projects-action-tiles" aria-label={`${project.title} links`}>
                  <div className="project-action-tile-slot">
                    <MetroTiltButton
                      type="button"
                      className="project-action-tile"
                      tabIndex={isOpen ? 0 : -1}
                      onClick={() => handlePlayStoreClick(project)}
                      aria-label={`Open ${project.title} on Google Play Store`}
                    >
                      <span className="project-action-tile__icon-wrap">
                        <img
                          src="/assets/icons/play-store.svg"
                          alt=""
                          width={64}
                          height={64}
                          className="project-action-tile__icon"
                          draggable={false}
                        />
                      </span>
                      <span className="project-action-tile__label">play store</span>
                    </MetroTiltButton>
                  </div>

                  <div className="project-action-tile-slot">
                    <MetroTiltButton
                      type="button"
                      className="project-action-tile"
                      tabIndex={isOpen ? 0 : -1}
                      onClick={() => handleCaseStudyClick(project)}
                      aria-label={`Open ${project.title} case study`}
                    >
                      <span className="project-action-tile__icon-wrap">
                        <img
                          src="/assets/icons/case-study.svg"
                          alt=""
                          width={64}
                          height={64}
                          className="project-action-tile__icon"
                          draggable={false}
                        />
                      </span>
                      <span className="project-action-tile__label">case study</span>
                    </MetroTiltButton>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {toast && (
        <div className="hero-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}

      {!isExiting && lightbox && (
        <div
          className="metro-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.project.screenshots[lightbox.index].alt}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightbox(null);
          }}
        >
          <img
            src={lightbox.project.screenshots[lightbox.index].src}
            alt={lightbox.project.screenshots[lightbox.index].alt}
            className="metro-lightbox__img"
          />
          <div className="metro-lightbox__bar">
            <button
              type="button"
              className="metro-lightbox__btn"
              onClick={() =>
                setLightbox((prev) =>
                  prev
                    ? {
                        ...prev,
                        index:
                          (prev.index - 1 + prev.project.screenshots.length) %
                          prev.project.screenshots.length,
                      }
                    : null
                )
              }
            >
              prev
            </button>
            <span>
              {lightbox.project.title} · {lightbox.index + 1} /{' '}
              {lightbox.project.screenshots.length}
            </span>
            <button
              type="button"
              className="metro-lightbox__btn"
              onClick={() =>
                setLightbox((prev) =>
                  prev
                    ? {
                        ...prev,
                        index: (prev.index + 1) % prev.project.screenshots.length,
                      }
                    : null
                )
              }
            >
              next
            </button>
            <button
              type="button"
              className="metro-lightbox__btn"
              onClick={() => setLightbox(null)}
            >
              close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
