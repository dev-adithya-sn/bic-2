import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MEMBERS } from '../data/clubData';
import { IconBulb, IconUsers, IconGrid } from './Icons';
import anviPhoto from '../assets/board/anvi.jpg';
import srivatsPhoto from '../assets/board/srivats.jpg';
import dakshPhoto from '../assets/board/daksh.jpg';
import cedricPhoto from '../assets/team/cedric.jpg';
import hasiniPhoto from '../assets/team/hasini.jpg';
import ardhraPhoto from '../assets/team/ardhra.jpg';
import sharanPhoto from '../assets/team/sharan.jpg';
import advaithPhoto from '../assets/team/advaith.jpg';

gsap.registerPlugin(ScrollTrigger);

// Current committee = first group in the roster. Past teams = everything after it.
const OFFICE_BEARERS = ['President', 'Vice President', 'General Secretary'];
const CURRENT = MEMBERS[0]?.people ?? [];
const PAST = MEMBERS.slice(1);
// Board photos, matched by name so a new officer never shows the wrong face
// (anyone without a photo here falls back to their initial).
const BOARD_PHOTOS = {
  'Anvi Wadhwa': anviPhoto,
  'Srivats': srivatsPhoto,
  'Daksh Sablok': dakshPhoto,
};
const BOARD = OFFICE_BEARERS
  .map((role) => CURRENT.find((p) => p.role === role))
  .filter(Boolean);

// Department details. Keys must match the role name minus " Lead" (e.g. "Events Lead" -> "Events").
// Order here is the order they appear on the page.
const DEPT_INFO = {
  Events: {
    emoji: '🎪',
    title: 'Make it Happen',
    body: 'Coordinate DeFy, TechnoVIT and every BiC event from logistics to execution.',
  },
  Curation: {
    emoji: '🎬',
    title: 'Case Studies & Content',
    body: 'Curate case studies for Instagram — reels, carousels and the digital-marketing push behind them.',
  },
  Design: {
    emoji: '🎨',
    title: 'Visual Identity',
    body: 'Own the look of BiC — from social assets to event branding. If it looks good, they made it.',
  },
  'R&D': {
    emoji: '🔬',
    title: 'Research & Deep Dives',
    body: 'Runs "Know Your Entrepreneur," our founder-profile series, plus long-form blogs on startups, markets and business strategy.',
  },
  Software: {
    emoji: '💻',
    title: 'Build & Ship',
    body: 'Build projects, maintain the club website, and develop tools that make BiC run better.',
  },
};

// Department lead photos, keyed by department. Whoever is listed as that
// department's lead in clubData.js gets the photo, so keep the two in sync.
const DEPT_PHOTOS = {
  Software: advaithPhoto,
  Design: hasiniPhoto,
  Curation: ardhraPhoto,
  Events: sharanPhoto,
  'R&D': cedricPhoto,
};

const leadsFor = (dept) => CURRENT.filter((p) => p.role === `${dept} Lead`);
const DEPARTMENTS = Object.keys(DEPT_INFO).filter((d) => leadsFor(d).length > 0);

export default function Members() {
  const [activePast, setActivePast] = useState(0);
  const [openDept, setOpenDept] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.reveal-up').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: 30 },
          {
            scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
            opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const pastGroup = PAST[activePast];

  return (
    <section className="members-section container" ref={sectionRef}>
      {/* Page Hero */}
      <div className="page-hero">
        <div className="reveal-up">
          <span className="section-tag">Core Team</span>
        </div>
        <h1 className="page-hero-title reveal-up">
          The People<br />Who <em>Build</em> BiC
        </h1>
        <p className="page-hero-sub reveal-up">
          Every great idea needs obsessed people to execute it. Meet the core behind BiC.
        </p>
      </div>

      {/* Stats Banner */}
      <div className="stats-banner reveal-up">
        <div className="stat-block featured">
          <span className="stat-icon"><IconBulb /></span>
          <div className="stat-number">4<sup>th</sup></div>
          <div className="stat-label">Year Running</div>
          <div className="stat-desc">BiC has been building the innovation culture at VIT Chennai since 2023.</div>
        </div>
        <div className="stat-block">
          <span className="stat-icon"><IconUsers /></span>
          <div className="stat-number">{CURRENT.length}</div>
          <div className="stat-label">Core Team 2026–27</div>
          <div className="stat-desc">The leads running BiC this year, listed below.</div>
        </div>
        <div className="stat-block">
          <span className="stat-icon"><IconGrid /></span>
          <div className="stat-number">{DEPARTMENTS.length}</div>
          <div className="stat-label">Departments</div>
          <div className="stat-desc">{DEPARTMENTS.join(' · ')}.</div>
        </div>
      </div>

      {/* Board */}
      <div className="team-head reveal-up">
        <span className="section-tag">Board</span>
        <h2 className="page-hero-title" style={{ fontSize: 'clamp(32px,4vw,52px)' }}>
          The <em>Board</em>
        </h2>
      </div>
      <div className="board-grid">
        {BOARD.map((person, i) => (
          <div key={i} className="board-card reveal-up">
            <div className="board-photo">
              {BOARD_PHOTOS[person.name]
                ? <img src={BOARD_PHOTOS[person.name]} alt={person.name} loading="lazy" />
                : <div className="member-avatar">{person.name.charAt(0)}</div>}
            </div>
            <div className="board-info">
              <div className="fc-eyebrow">{person.role}</div>
              <div className="board-name">{person.name}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Departments — click to expand */}
      <div className="team-head reveal-up">
        <span className="section-tag">Departments</span>
        <h2 className="page-hero-title" style={{ fontSize: 'clamp(32px,4vw,52px)' }}>
          Our <em>Departments</em>
        </h2>
        <p className="page-hero-sub">Tap a department to see what it does and who leads it.</p>
      </div>
      <div className="dept-grid">
        {DEPARTMENTS.map((dept, i) => {
          const info = DEPT_INFO[dept];
          const leads = leadsFor(dept);
          const open = openDept === dept;
          return (
            <div key={dept} className={`dept-card reveal-up ${open ? 'open' : ''}`}>
              <button
                className="dept-card-head"
                onClick={() => setOpenDept(open ? null : dept)}
                aria-expanded={open}
                aria-controls={`dept-panel-${i}`}
              >
                <span className="dept-emoji" aria-hidden="true">{info.emoji}</span>
                <span className="dept-toggle" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
                <span className="dept-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="dept-name">{dept}</span>
                <span className="dept-lead-preview">
                  {DEPT_PHOTOS[dept] && <img className="dept-lead-mini" src={DEPT_PHOTOS[dept]} alt="" />}
                  Led by {leads.map((l) => l.name).join(' & ')}
                </span>
              </button>
              <div className="dept-panel" id={`dept-panel-${i}`} inert={!open}>
                <div className="dept-panel-inner">
                  <div className="dept-panel-body">
                    <div className="fc-title">{info.title}</div>
                    <p className="fc-body">{info.body}</p>
                    {leads.map((lead, j) => (
                      <div key={j} className="dept-lead">
                        {DEPT_PHOTOS[dept]
                          ? <img className="dept-lead-photo" src={DEPT_PHOTOS[dept]} alt={lead.name} loading="lazy" />
                          : <div className="member-avatar">{lead.name.charAt(0)}</div>}
                        <div>
                          <div className="member-name">{lead.name}</div>
                          <div className="member-role">{lead.role}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Past teams */}
      {PAST.length > 0 && (
        <>
          <div className="team-head reveal-up">
            <span className="section-tag">Alumni</span>
            <h2 className="page-hero-title" style={{ fontSize: 'clamp(32px,4vw,52px)' }}>
              Past <em>Teams</em>
            </h2>
          </div>
          <div className="cohort-tabs reveal-up">
            {PAST.map((g, i) => (
              <button
                key={i}
                className={`cohort-tab ${i === activePast ? 'active' : ''}`}
                onClick={() => setActivePast(i)}
              >
                {g.group}
              </button>
            ))}
          </div>
          <div className="member-grid">
            {pastGroup.people.map((person, i) => (
              <div key={i} className="member-card reveal-up">
                <div className="member-avatar">{person.name.charAt(0)}</div>
                <div className="member-name">{person.name}</div>
                <div className="member-role">{person.role}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}