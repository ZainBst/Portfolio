import React, { useState, useEffect } from 'react';
import { Instagram, Sun, Moon, MapPin, Mail, Clock, Link as LinkIcon, ExternalLink, ChevronDown, ChevronUp, Github, BookOpen } from 'lucide-react';
import './index.css';

function App() {
  const [theme, setTheme] = useState('light');
  const [time, setTime] = useState(new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }));
  const [noteColor, setNoteColor] = useState('note-yellow');
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [eduExpanded, setEduExpanded] = useState(true);
  const [proj1Expanded, setProj1Expanded] = useState(true);
  const [proj2Expanded, setProj2Expanded] = useState(true);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Decorative Doodles on the "Desk" */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: -1, overflow: 'hidden' }}>

        {/* Top Left Spiral Doodle */}
        <svg style={{ position: 'absolute', top: '10%', left: '5%', opacity: 0.3, stroke: 'var(--text-secondary)' }} width="80" height="80" viewBox="0 0 100 100" fill="none" strokeWidth="2" strokeLinecap="round">
          <path d="M50 50 C 45 40, 30 45, 35 60 C 45 80, 75 70, 70 45 C 60 10, 15 25, 25 70 C 40 110, 100 80, 90 30 C 75 -20, -5 10, 10 80" />
        </svg>

        {/* Right Side Scribble Loop */}
        <svg style={{ position: 'absolute', top: '35%', right: '3%', opacity: 0.25, transform: 'rotate(15deg)', stroke: 'var(--text-secondary)' }} width="100" height="60" viewBox="0 0 100 60" fill="none" strokeWidth="2" strokeLinecap="round">
          <path d="M 5 30 Q 20 -10, 40 30 T 70 20 T 95 45" />
          <path d="M 35 30 Q 45 60, 60 25" />
        </svg>

        {/* Bottom Left Long Scribble */}
        <svg style={{ position: 'absolute', top: '65%', left: '4%', opacity: 0.3, transform: 'rotate(-5deg)', stroke: 'var(--text-secondary)' }} width="120" height="40" viewBox="0 0 100 30" fill="none" strokeWidth="2" strokeLinecap="round">
          <path d="M 5 25 Q 15 15, 25 20 T 45 15 T 65 25 T 85 10 T 95 20" />
        </svg>

        {/* Bottom Right Multiple Loops */}
        <svg style={{ position: 'absolute', top: '85%', right: '8%', opacity: 0.3, transform: 'rotate(-25deg)', stroke: 'var(--text-secondary)' }} width="90" height="90" viewBox="0 0 100 100" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 20 50 C 10 10, 60 10, 50 50 C 40 90, 90 90, 80 50 C 70 10, 120 10, 110 50" />
        </svg>
      </div>

      <div className={`container ${noteColor}`}>
        {/* HEADER */}
        <header className="flex-between border-b" style={{ padding: '1rem 1.5rem', position: 'sticky', top: 0, zIndex: 10 }}>
          <h1 className="mono-text wave-text" style={{ fontSize: '1.5rem', fontWeight: 600 }}>
            <span>z</span><span>b</span><span>s</span><span>t</span><span>.</span><span>s</span><span>p</span><span>a</span><span>c</span><span>e</span>
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span className="mono-text" style={{ fontSize: '0.875rem' }}>Portfolio</span>
            <a href="#" className="link-icon-btn"><Instagram size={18} /></a>
            <button onClick={toggleTheme} className="link-icon-btn" aria-label="Toggle Theme">
              {theme === 'light' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </header>

        {/* HERO BANNER SECTION */}
        <div className="flex-center border-b" style={{ padding: '6rem 1rem' }}>
          <h2 className="mono-text wave-text" style={{ fontSize: '4rem', fontWeight: 600, letterSpacing: '0.1em' }}>
            <span>z</span><span>b</span><span>s</span><span>t</span>
          </h2>
        </div>

        {/* PROFILE SECTION */}
        <div className="section-grid border-b">
          {/* Left Col: Avatar */}
          <div className="flex-center border-b-mobile" style={{ padding: '2rem', borderRight: '1px solid var(--border-color)' }}>
            <div style={{
              width: '180px',
              height: '180px',
              borderRadius: '50%',
              overflow: 'hidden',
              backgroundColor: 'var(--tag-bg)',
              border: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <img src="/profile.png" alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>

          {/* Right Col: Name & Title */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '2rem' }}>
            <div style={{ marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', color: 'var(--border-color)' }}>
              <span className="mono-text" style={{ fontSize: '0.875rem', color: 'var(--border-color)' }}>text-3xl text-zinc-950 font-medium</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h1 style={{ fontSize: '2.5rem', fontWeight: 600, lineHeight: 1.2 }}>Zain Bastin</h1>
              <div style={{ backgroundColor: '#1d9bf0', borderRadius: '50%', width: '18px', height: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg viewBox="0 0 24 24" aria-label="Verified account" role="img" fill="white" style={{ width: '12px', height: '12px' }}><g><path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.918-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.337 2.25c-.416-.165-.866-.25-1.336-.25-2.21 0-3.918 1.792-3.918 3.998 0 .495.084.965.238 1.4-1.273.65-2.148 2.02-2.148 3.6 0 1.46.827 2.74 2.043 3.39-.06.27-.094.545-.094.83 0 2.208 1.708 3.998 3.918 3.998.47 0 .92-.086 1.336-.25C9.184 21.585 10.49 22.5 12 22.5s2.816-.917 3.337-2.25c.416.164.866.25 1.336.25 2.21 0 3.918-1.792 3.918-3.998 0-.285-.034-.56-.094-.83 1.216-.65 2.043-1.93 2.043-3.39zM10.23 16l-3.23-3.23.882-.88 2.348 2.348 6.475-6.476.88.882L10.23 16z"></path></g></svg>
              </div>
            </div>
            <p className="mono-text" style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              Problem Solver. Appreciating Life.
            </p>
          </div>
        </div>

        {/* DETAILS GRID */}
        <div className="details-grid border-b">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1.25rem' }} className="border-r border-b-mobile">
            <div className="icon-box"><BookOpen size={16} color="var(--text-secondary)" /></div>
            <span className="mono-text" style={{ fontSize: '0.85rem' }}>B.Tech student Computer Science with Artificial intelligence <br /> Adishankara institute of engineering</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1.25rem' }}>
            {/* Empty right cell in reference image for Row 1 */}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1.25rem', borderTop: '1px solid var(--border-color)' }} className="border-r border-b-mobile">
            <div className="icon-box"><MapPin size={16} color="var(--text-secondary)" /></div>
            <span className="mono-text" style={{ fontSize: '0.85rem' }}>Kanjoor, Ernakulam, Kerala</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1.25rem', borderTop: '1px solid var(--border-color)' }}>
            <div className="icon-box"><Clock size={16} color="var(--text-secondary)" /></div>
            <span className="mono-text" style={{ fontSize: '0.85rem' }}>{time} <span style={{ color: 'var(--text-tertiary)' }}>// same time</span></span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1.25rem', borderTop: '1px solid var(--border-color)' }} className="border-r border-b-mobile">
            <div className="icon-box"><Mail size={16} color="var(--text-secondary)" /></div>
            <span className="mono-text" style={{ fontSize: '0.85rem' }}>bastinzain@gmail.com</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1.25rem', borderTop: '1px solid var(--border-color)' }}>
            <div className="icon-box"><LinkIcon size={16} color="var(--text-secondary)" /></div>
            <a href="#" className="mono-text" style={{ fontSize: '0.85rem', textDecoration: 'underline' }}>zbst.space</a>
          </div>
        </div>

        {/* SOCIALS */}
        <div className="marquee-container border-b">
          <div className="marquee-content">
            {(() => {
              const socials = [
                { icon: 'github', name: 'GitHub', stat: 'fun projects', link: 'https://github.com/ZainBst' },
                { icon: 'linkedin', name: 'LinkedIn', stat: 'social', link: 'https://www.linkedin.com/in/zain-bastin-723873273/' },
                { icon: 'twitter', name: 'X (Twitter)', stat: 'posts', link: 'https://x.com/Zainbastin' },
                { icon: 'instagram', name: 'Instagram', stat: 'social', link: 'https://www.instagram.com/zain_bst/' },
                { icon: 'chess', name: 'Chess.com', stat: 'hobby', link: 'https://www.chess.com/member/kageyama_01/stats?days=0' }
              ];
              return [...socials, ...socials].map((social, i) => (
                <a href={social.link} target="_blank" rel="noreferrer" key={i} className="flex-center social-item socials-marquee-item border-r" style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, fontSize: '0.9rem' }}>
                      {social.icon === 'github' && <Github size={18} />}
                      {social.icon === 'linkedin' && <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg" width="18" alt="linkedin" />}
                      {social.icon === 'twitter' && <span style={{ fontSize: '16px', fontWeight: 'bold' }}>𝕏</span>}
                      {social.icon === 'instagram' && <Instagram size={18} />}
                      {social.icon === 'chess' && <img src="https://images.chesscomfiles.com/uploads/v1/images_users/tiny_mce/SamCopeland/phpmeXx6V.png" width="16" style={{ borderRadius: '2px' }} alt="chess" />}
                      {social.name}
                    </div>
                    <span className="tag" style={{ fontSize: '0.65rem', color: 'var(--text-tertiary)', backgroundColor: 'transparent', border: '1px solid var(--border-color)' }}>{social.stat}</span>
                  </div>
                </a>
              ));
            })()}
          </div>
        </div>

        {/* ABOUT */}
        <div className="section-grid border-b">
          <div className="section-title">
            <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>About</h2>
          </div>
          <div style={{ padding: '2rem 1.5rem' }}>
            <ul style={{ listStyleType: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'baseline' }}>
                <span style={{ color: 'var(--text-tertiary)', fontSize: '0.75rem' }}>•</span>
                <span className="mono-text" style={{ fontSize: '0.9rem' }}>A developer obsessed with turning ideas into working products.</span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'baseline' }}>
                <span style={{ color: 'var(--text-tertiary)', fontSize: '0.75rem' }}>•</span>
                <span className="mono-text" style={{ fontSize: '0.9rem' }}>I enjoy building things that are practical, intuitive, and actually get used.</span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'baseline' }}>
                <span style={{ color: 'var(--text-tertiary)', fontSize: '0.75rem' }}>•</span>
                <span className="mono-text" style={{ fontSize: '0.9rem' }}>Built AI- and web-based projects spanning computer vision, automation, and student-focused tools.</span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'baseline' }}>
                <span style={{ color: 'var(--text-tertiary)', fontSize: '0.75rem' }}>•</span>
                <span className="mono-text" style={{ fontSize: '0.9rem' }}>Currently working on systems involving real-time analysis, smart dashboards, and interactive apps.</span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'baseline' }}>
                <span style={{ color: 'var(--text-tertiary)', fontSize: '0.75rem' }}>•</span>
                <span className="mono-text" style={{ fontSize: '0.9rem' }}>Strong interest in AI, frontend engineering, and problem-solving through code.</span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'baseline' }}>
                <span style={{ color: 'var(--text-tertiary)', fontSize: '0.75rem' }}>•</span>
                <span className="mono-text" style={{ fontSize: '0.9rem' }}>Current mode: learn deeply, build consistently, and level up every day.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* STACK */}
        <div className="section-grid border-b">
          <div className="section-title">
            <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Stack</h2>
          </div>
          <div style={{ padding: '2rem 1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" width="32" alt="TS" />
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" width="32" alt="JS" />
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" width="32" alt="Python" />
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" width="32" alt="Node" />
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" width="32" alt="Next" className="theme-invert" />
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" width="32" alt="React" />
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" width="32" alt="MongoDB" />
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg" width="32" alt="Supabase" />
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" width="32" alt="Git" />
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" width="32" alt="Docker" />
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" width="32" alt="Linux" />
          </div>
        </div>


        {/* EDUCATION */}
        <div className="section-grid border-b">
          <div className="section-title">
            <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Education</h2>
          </div>
          <div style={{ padding: '2rem 1.5rem' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <div className="icon-box" style={{ marginTop: '0.2rem', borderRadius: '50%' }}>
                <span style={{ fontSize: '14px' }}>🎓</span>
              </div>
              <div style={{ flex: 1 }}>
                <div
                  className="flex-between"
                  style={{ marginBottom: '0.25rem', cursor: 'pointer' }}
                  onClick={() => setEduExpanded(!eduExpanded)}
                >
                  <h4 style={{ fontWeight: 600, fontSize: '1rem' }}>Bachelor of Technology (BTech) – Computer Science & Engineering</h4>
                  <button className="link-icon-btn" style={{ width: '28px', height: '28px' }}>
                    {eduExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                </div>
                {eduExpanded && (
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1rem' }}>
                    {['Programming', 'Data Structures', 'Algorithms', 'Computer Science', 'React.js', 'Node.js', 'MongoDB', 'MySQL', 'Git', 'Linux', 'Python'].map(tag => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* PROJECTS */}
        <div className="section-grid border-b">
          <div className="section-title">
            <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Projects <span style={{ fontSize: '0.9rem', color: 'var(--text-tertiary)', fontWeight: 'normal' }}>(2)</span></h2>
          </div>
          <div style={{ padding: '0' }}>
            {/* Project 1: Student Behaviour Monitoring */}
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
              <div
                className="flex-between"
                style={{ marginBottom: '1.5rem', cursor: 'pointer' }}
                onClick={() => setProj1Expanded(!proj1Expanded)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ fontSize: '18px' }}>🧑‍🦱</span>
                  <h4 style={{ fontWeight: 600, fontSize: '1rem' }}>Student Behaviour Monitoring System</h4>
                  <span className="tag" style={{ color: '#047857', backgroundColor: '#ecfdf5', borderColor: '#a7f3d0' }}>AI-Based Classroom Analytics Platform</span>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="link-icon-btn" style={{ width: '28px', height: '28px' }}>
                    {proj1Expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                </div>
              </div>

              {proj1Expanded && (
                <>
                  <p className="mono-text" style={{ fontSize: '0.85rem', marginBottom: '1.5rem' }}>A real-time AI system for monitoring classroom behavior using computer vision and analytics.</p>

                  <ul style={{ listStyleType: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'baseline' }}>
                      <span style={{ color: 'var(--border-color)', fontSize: '0.5rem' }}>●</span>
                      <span className="mono-text" style={{ fontSize: '0.85rem' }}>Designed a multimodal system combining object detection, face recognition, and behavior analysis.</span>
                    </li>
                    <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'baseline' }}>
                      <span style={{ color: 'var(--border-color)', fontSize: '0.5rem' }}>●</span>
                      <span className="mono-text" style={{ fontSize: '0.85rem' }}>Worked on model integration and real-time processing optimized for edge devices.</span>
                    </li>
                    <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'baseline' }}>
                      <span style={{ color: 'var(--border-color)', fontSize: '0.5rem' }}>●</span>
                      <span className="mono-text" style={{ fontSize: '0.85rem' }}>Built structured outputs for teacher dashboards and behavior reports.</span>
                    </li>
                    <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'baseline' }}>
                      <span style={{ color: 'var(--border-color)', fontSize: '0.5rem' }}>●</span>
                      <span className="mono-text" style={{ fontSize: '0.85rem' }}>Focused on accuracy, performance, and practical classroom use cases.</span>
                    </li>
                  </ul>

                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
                    {['Computer Vision', 'YOLO', 'Yunet', 'OpenCV', 'Real-Time Systems'].map(tag => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Project 2: BRAHMA 26 Website */}
            <div style={{ padding: '1.5rem' }}>
              <div
                className="flex-between"
                style={{ marginBottom: '1.5rem', cursor: 'pointer' }}
                onClick={() => setProj2Expanded(!proj2Expanded)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ fontSize: '18px' }}>🎉</span>
                  <h4 style={{ fontWeight: 600, fontSize: '1rem' }}>BRAHMA 26 Website</h4>
                  <span className="tag" style={{ color: '#be185d', backgroundColor: '#fdf2f8', borderColor: '#fbcfe8' }}>College Fest Website</span>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="link-icon-btn" style={{ width: '28px', height: '28px' }}>
                    {proj2Expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                </div>
              </div>

              {proj2Expanded && (
                <>
                  <p className="mono-text" style={{ fontSize: '0.85rem', marginBottom: '1.5rem' }}>An interactive event website built for BRAHMA 26, the college cultural fest.</p>

                  <ul style={{ listStyleType: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'baseline' }}>
                      <span style={{ color: 'var(--border-color)', fontSize: '0.5rem' }}>●</span>
                      <span className="mono-text" style={{ fontSize: '0.85rem' }}>Contributed to frontend development and UI refinement.</span>
                    </li>
                    <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'baseline' }}>
                      <span style={{ color: 'var(--border-color)', fontSize: '0.5rem' }}>●</span>
                      <span className="mono-text" style={{ fontSize: '0.85rem' }}>Implemented small but impactful UX improvements and visual optimizations.</span>
                    </li>
                    <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'baseline' }}>
                      <span style={{ color: 'var(--border-color)', fontSize: '0.5rem' }}>●</span>
                      <span className="mono-text" style={{ fontSize: '0.85rem' }}>Improved responsiveness, layout consistency, and performance.</span>
                    </li>
                    <li style={{ display: 'flex', gap: '0.75rem', alignItems: 'baseline' }}>
                      <span style={{ color: 'var(--border-color)', fontSize: '0.5rem' }}>●</span>
                      <span className="mono-text" style={{ fontSize: '0.85rem' }}>Collaborated with the team to polish final user-facing details.</span>
                    </li>
                  </ul>

                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
                    {['Frontend Development', 'UI/UX', 'Optimization', 'Collaboration'].map(tag => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Color Change Feature at bottom right */}
        <div style={{ position: 'absolute', bottom: '20px', right: '20px', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px', zIndex: 100 }}>
          <div className="colors-panel" style={{
            display: 'flex',
            width: '180px',
            height: '40px',
            backgroundColor: 'var(--bg-color)',
            borderRadius: '20px',
            padding: '6px',
            boxShadow: '0px 5px 15px rgba(0,0,0,0.2)',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            opacity: showColorPicker ? 1 : 0,
            transform: showColorPicker ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.9)',
            pointerEvents: showColorPicker ? 'auto' : 'none',
            visibility: showColorPicker ? 'visible' : 'hidden'
          }}>
            <div className="bg-mint" style={{ flex: 1, margin: '0 4px', borderRadius: '50%', cursor: 'pointer', border: noteColor === 'note-mint' ? '2px solid var(--text-primary)' : '1px solid var(--border-color)' }} onClick={() => setNoteColor('note-mint')}></div>
            <div className="bg-brightyellow" style={{ flex: 1, margin: '0 4px', borderRadius: '50%', cursor: 'pointer', border: noteColor === 'note-brightyellow' ? '2px solid var(--text-primary)' : '1px solid var(--border-color)' }} onClick={() => setNoteColor('note-brightyellow')}></div>
            <div className="bg-skyblue" style={{ flex: 1, margin: '0 4px', borderRadius: '50%', cursor: 'pointer', border: noteColor === 'note-skyblue' ? '2px solid var(--text-primary)' : '1px solid var(--border-color)' }} onClick={() => setNoteColor('note-skyblue')}></div>
            <div className="bg-gray" style={{ flex: 1, margin: '0 4px', borderRadius: '50%', cursor: 'pointer', border: noteColor === 'note-gray' ? '2px solid var(--text-primary)' : '1px solid var(--border-color)' }} onClick={() => setNoteColor('note-gray')}></div>
            <div className="bg-white" style={{ flex: 1, margin: '0 4px', borderRadius: '50%', cursor: 'pointer', border: noteColor === 'note-white' ? '2px solid var(--text-primary)' : '1px solid var(--border-color)' }} onClick={() => setNoteColor('note-white')}></div>
          </div>
          <button onClick={() => setShowColorPicker(!showColorPicker)} style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0px 5px 15px rgba(0,0,0,0.2)', cursor: 'pointer', transition: 'transform 0.2s', border: '1px solid var(--border-color)' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
            <span style={{ fontSize: '18px' }}>🎨</span>
          </button>
        </div>

      </div>
    </>
  );
}

export default App;
