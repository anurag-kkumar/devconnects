// src/Components/dashboard/Dashboard.js
// Full-page DEVconnect design, converted 1:1 from the reference HTML (Main-mqkm.dc.html).
// All styles live in ./main.css and are scoped under .dc-root.
import React from 'react';
import './main.css';

const Dashboard = () => {
  return (
    <div className="dc-root">
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <symbol id="avAR" viewBox="0 0 64 64">
            <clipPath id="cAR">
              <circle cx="32" cy="32" r="32" />
            </clipPath>
            <g clipPath="url(#cAR)">
              <rect width="64" height="64" fill="#1FA8F0" />
              <path d="M12 70c0-16 9-24 20-24s20 8 20 24z" fill="#0B1B5C" />
              <rect x="27" y="36" width="10" height="12" fill="#F29A2E" />
              <ellipse cx="32" cy="27" rx="10" ry="12" fill="#F29A2E" />
              <g fill="#1B1B3A">
                <circle cx="23" cy="20" r="6" />
                <circle cx="32" cy="16" r="7" />
                <circle cx="41" cy="20" r="6" />
                <circle cx="26" cy="15" r="5" />
                <circle cx="38" cy="15" r="5" />
              </g>
            </g>
          </symbol>
          <symbol id="avDK" viewBox="0 0 64 64">
            <clipPath id="cDK">
              <circle cx="32" cy="32" r="32" />
            </clipPath>
            <g clipPath="url(#cDK)">
              <rect width="64" height="64" fill="#7C3AED" />
              <path d="M19 28c-2-14 5-20 13-20s15 6 13 20v18H19z" fill="#F5E6A8" />
              <path d="M12 70c0-16 9-24 20-24s20 8 20 24z" fill="#EC4899" />
              <rect x="27" y="36" width="10" height="12" fill="#FBD5C4" />
              <ellipse cx="32" cy="27" rx="10" ry="12" fill="#FBD5C4" />
              <g fill="#F5E6A8">
                <path d="M19 28c-2-14 5-20 13-20s15 6 13 20v14l-5-2V24c-4-2-12-2-16 0v16l-5 2z" />
              </g>
            </g>
          </symbol>
          <symbol id="avSM" viewBox="0 0 64 64">
            <clipPath id="cSM">
              <circle cx="32" cy="32" r="32" />
            </clipPath>
            <g clipPath="url(#cSM)">
              <rect width="64" height="64" fill="#4C6FFF" />
              <path d="M12 70c0-16 9-24 20-24s20 8 20 24z" fill="#7C3AED" />
              <rect x="27" y="36" width="10" height="12" fill="#E8B99A" />
              <ellipse cx="32" cy="27" rx="10" ry="12" fill="#E8B99A" />
              <g fill="#1B1B3A">
                <path d="M20 22c0-9 5-13 12-13s12 4 12 13c-3-4-7-5-12-5s-9 1-12 5z" />
                <path d="M22 30c0 9 4 14 10 14s10-5 10-14c-3 4-6 5-10 5s-7-1-10-5z" />
              </g>
            </g>
          </symbol>
          <symbol id="avPJ" viewBox="0 0 64 64">
            <clipPath id="cPJ">
              <circle cx="32" cy="32" r="32" />
            </clipPath>
            <g clipPath="url(#cPJ)">
              <rect width="64" height="64" fill="#14B8A6" />
              <path d="M12 70c0-16 9-24 20-24s20 8 20 24z" fill="#0F766E" />
              <rect x="27" y="36" width="10" height="12" fill="#F4D3B5" />
              <ellipse cx="32" cy="27" rx="10" ry="12" fill="#F4D3B5" />
              <g fill="#7A3E1D">
                <path d="M21 25c-1-10 4-16 11-16s12 6 11 16c-3-4-6-6-11-6s-8 2-11 6z" />
              </g>
            </g>
          </symbol>
          <symbol id="avRN" viewBox="0 0 64 64">
            <clipPath id="cRN">
              <circle cx="32" cy="32" r="32" />
            </clipPath>
            <g clipPath="url(#cRN)">
              <rect width="64" height="64" fill="#F59E0B" />
              <path d="M12 70c0-16 9-24 20-24s20 8 20 24z" fill="#1F2937" />
              <rect x="27" y="36" width="10" height="12" fill="#C98A5E" />
              <ellipse cx="32" cy="27" rx="10" ry="12" fill="#C98A5E" />
              <g fill="#1B1B3A">
                <path d="M20 22c0-9 5-13 12-13s12 4 12 13c-3-4-7-5-12-5s-9 1-12 5z" />
                <path d="M22 30c0 9 4 14 10 14s10-5 10-14c-3 4-6 5-10 5s-7-1-10-5z" />
              </g>
            </g>
          </symbol>
          <symbol id="avLT" viewBox="0 0 64 64">
            <clipPath id="cLT">
              <circle cx="32" cy="32" r="32" />
            </clipPath>
            <g clipPath="url(#cLT)">
              <rect width="64" height="64" fill="#EC4899" />
              <path d="M19 28c-2-14 5-20 13-20s15 6 13 20v18H19z" fill="#B45309" />
              <path d="M12 70c0-16 9-24 20-24s20 8 20 24z" fill="#312E81" />
              <rect x="27" y="36" width="10" height="12" fill="#F4C9B0" />
              <ellipse cx="32" cy="27" rx="10" ry="12" fill="#F4C9B0" />
              <g fill="#B45309">
                <path d="M19 28c-2-14 5-20 13-20s15 6 13 20v14l-5-2V24c-4-2-12-2-16 0v16l-5 2z" />
              </g>
            </g>
          </symbol>
          <symbol id="sgh" viewBox="0 0 24 24">
            <path d="M12 2a10 10 0 00-3.200 19.500c.5.100.7-.2.7-.5v-1.800c-2.800.6-3.400-1.200-3.400-1.200-.5-1.200-1.100-1.500-1.100-1.500-.9-.6.1-.6.1-.6 1 .1 1.500 1 1.500 1 .9 1.500 2.400 1.100 3 .8.1-.7.4-1.100.6-1.400-2.200-.3-4.600-1.100-4.600-5 0-1.100.4-2 1-2.700-.1-.3-.4-1.300.1-2.700 0 0 .8-.3 2.700 1a9.400 9.400 0 015 0c1.900-1.300 2.700-1 2.700-1 .5 1.400.2 2.400.1 2.700.6.700 1 1.600 1 2.700 0 3.900-2.400 4.700-4.600 5 .4.300.7.900.7 1.800v2.700c0 .3.2.6.7.5A10 10 0 0012 2z" />
          </symbol>
          <symbol id="sin" viewBox="0 0 24 24">
            <rect x="3" y="9" width="4" height="12" />
            <circle cx="5" cy="5" r="2.300" />
            <path d="M10 9h3.800v1.800c.8-1.300 2.100-2.100 3.900-2.100 3.100 0 4.300 2 4.300 5.200V21h-4v-6c0-1.500-.6-2.500-2-2.500s-2 1-2 2.500v6h-4z" />
          </symbol>
          <symbol id="sx" viewBox="0 0 24 24">
            <path d="M4 3h4.500L20 21h-4.500z" />
            <path d="M19.500 3.500l-6.300 7.200M4.500 20.500l6.300-7.200" fill="none" strokeWidth="1.800" />
          </symbol>
          <symbol id="syt" viewBox="0 0 24 24">
            <rect x="2" y="5" width="20" height="14" rx="4.500" />
            <path d="M10 9v6l5.200-3z" fill="#0B1220" stroke="none" />
          </symbol>
          <symbol id="sdc" viewBox="0 0 24 24">
            <path d="M5.500 5.500c2-1 4-1.500 5-1.600l.4.900c1.100-.2 2.200-.2 3.300 0l.4-.9c1 .1 3 .6 5 1.600 2 3 3 6.500 2.800 11-1.700 1.300-3.400 2-5 2.400l-1-1.700c.6-.2 1.100-.5 1.600-.9-.3-.2-.7-.4-1-.6-2.500 1.100-5.300 1.100-7.800 0-.3.200-.7.400-1 .6.500.4 1 .7 1.600.9l-1 1.700c-1.600-.4-3.300-1.100-5-2.400C2.500 12 3.500 8.500 5.500 5.500z" />
            <circle cx="9" cy="12.500" r="1.600" fill="#0B1220" stroke="none" />
            <circle cx="15" cy="12.500" r="1.600" fill="#0B1220" stroke="none" />
          </symbol>
        </defs>
      </svg>
      <div className="nav" style={{ background: "#F4F1EA" }}>
        <div className="wrap" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "76px", gap: "24px", flexWrap: "wrap" }}>
          <a href="#" style={{ display: "flex", alignItems: "center", gap: "10px", font: "700 22px 'Fraunces',Georgia,serif" }}>
            <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
              <rect width="32" height="32" rx="9" fill="#0B1220" />
              <path d="M13 10l-6 6 6 6M19 10l6 6-6 6" stroke="#C8F169" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            DEVconnect
          </a>
          <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
            <a className="l" href="#">Home</a>
            <a className="l" href="#">Events</a>
            <a className="l" href="#">Developers</a>
            <a className="l" href="#">Teach &amp; Learn</a>
          </div>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <a href="#" aria-label="Login or create account" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#0B1220", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4.200 3.600-7 8-7s8 2.800 8 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="wrap" style={{ marginTop: "4px" }}>
        <div style={{ position: "relative", overflow: "hidden", isolation: "isolate", borderRadius: "28px", padding: "96px 32px 64px", textAlign: "center", color: "#fff", backgroundImage: "linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px)", backgroundSize: "48px 48px", backgroundColor: "transparent" }}>
          <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", zIndex: "-1", pointerEvents: "none" }}>
            <defs>
              <radialGradient id="sun">
                <stop offset="0" stopColor="#C8F169" stopOpacity=".55" />
                <stop offset="1" stopColor="#C8F169" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="600" cy="360" r="210" fill="url(#sun)" opacity=".35" />
            <g fill="none" stroke="#3B82F6" strokeWidth="1.5" opacity=".28">
              <circle cx="600" cy="360" r="190" />
              <circle cx="600" cy="360" r="290" />
              <circle cx="600" cy="360" r="400" />
              <circle cx="600" cy="360" r="490" />
              <circle cx="600" cy="360" r="580" />
            </g>
            <g className="orb o1">
              <animateTransform attributeName="transform" type="rotate" from="0 600 360" to="360 600 360" dur="70s" repeatCount="indefinite" />
              <g transform="translate(224 223)">
                <g className="cnt c1">
                  <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="-360 0 0" dur="70s" repeatCount="indefinite" />
                  <circle r="46.0" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="3" />
                  <use href="#avAR" x="-42.0" y="-42.0" width="84" height="84" />
                </g>
              </g>
              <g transform="translate(976 497)">
                <g className="cnt c1">
                  <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="-360 0 0" dur="70s" repeatCount="indefinite" />
                  <circle r="48.0" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="3" />
                  <use href="#avPJ" x="-44.0" y="-44.0" width="88" height="88" />
                </g>
              </g>
              <g transform="translate(976 223)">
                <g className="cnt c1">
                  <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="-360 0 0" dur="70s" repeatCount="indefinite" />
                  <use href="#sgh" x="-22.0" y="-22.0" width="44" height="44" fill="#FFFFFF" stroke="#FFFFFF" />
                </g>
              </g>
              <g transform="translate(224 497)">
                <g className="cnt c1">
                  <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="-360 0 0" dur="70s" repeatCount="indefinite" />
                  <use href="#sin" x="-20.0" y="-20.0" width="40" height="40" fill="#3B82F6" stroke="#3B82F6" />
                </g>
              </g>
            </g>
            <g className="orb o2">
              <animateTransform attributeName="transform" type="rotate" from="0 600 360" to="-360 600 360" dur="100s" repeatCount="indefinite" />
              <g transform="translate(117 275)">
                <g className="cnt c2">
                  <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="100s" repeatCount="indefinite" />
                  <circle r="40.0" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="3" />
                  <use href="#avSM" x="-36.0" y="-36.0" width="72" height="72" />
                </g>
              </g>
              <g transform="translate(1083 275)">
                <g className="cnt c2">
                  <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="100s" repeatCount="indefinite" />
                  <circle r="44.0" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="3" />
                  <use href="#avDK" x="-40.0" y="-40.0" width="80" height="80" />
                </g>
              </g>
              <g transform="translate(1083 445)">
                <g className="cnt c2">
                  <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="100s" repeatCount="indefinite" />
                  <use href="#syt" x="-23.0" y="-23.0" width="46" height="46" fill="#FF4FB8" stroke="#FF4FB8" />
                </g>
              </g>
              <g transform="translate(115 428)">
                <g className="cnt c2">
                  <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="100s" repeatCount="indefinite" />
                  <use href="#sx" x="-19.0" y="-19.0" width="38" height="38" fill="#38A9FF" stroke="#38A9FF" />
                </g>
              </g>
            </g>
            <g className="orb o3">
              <animateTransform attributeName="transform" type="rotate" from="0 600 360" to="360 600 360" dur="140s" repeatCount="indefinite" />
              <g transform="translate(74 115)">
                <g className="cnt c3">
                  <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="-360 0 0" dur="140s" repeatCount="indefinite" />
                  <circle r="36.0" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="3" />
                  <use href="#avLT" x="-32.0" y="-32.0" width="64" height="64" />
                </g>
              </g>
              <g transform="translate(1126 115)">
                <g className="cnt c3">
                  <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="-360 0 0" dur="140s" repeatCount="indefinite" />
                  <circle r="36.0" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="3" />
                  <use href="#avRN" x="-32.0" y="-32.0" width="64" height="64" />
                </g>
              </g>
              <g transform="translate(1126 605)">
                <g className="cnt c3">
                  <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="-360 0 0" dur="140s" repeatCount="indefinite" />
                  <use href="#sdc" x="-22.0" y="-22.0" width="44" height="44" fill="#8EA1FF" stroke="#8EA1FF" />
                </g>
              </g>
              <g transform="translate(98 650)">
                <g className="cnt c3">
                  <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="-360 0 0" dur="140s" repeatCount="indefinite" />
                  <use href="#sin" x="-15.0" y="-15.0" width="30" height="30" fill="#3B82F6" stroke="#3B82F6" />
                </g>
              </g>
            </g>
            <g fill="#8B5CF6">
              <circle cx="300" cy="150" r="5" />
              <circle cx="880" cy="130" r="5" />
              <circle cx="170" cy="440" r="4" />
            </g>
          </svg>
          <p className="eyebrow" style={{ color: "#53622B" }}>Where developers find their people</p>
          <h1 style={{ font: "700 64px/1.05 'Fraunces',Georgia,serif", marginTop: "18px", color: "#14b0a0" }}>
            Your next project,
            <br />
            just a teammate away.
          </h1>
          <p style={{ color: "#B6BDCB", fontSize: "18px", lineHeight: "1.5", margin: "20px auto 0", maxWidth: "560px" }}>Find collaborators, join hackathons, and learn from developers who have shipped what you want to build.</p>
          <div style={{ display: "inline-flex", gap: "4px", background: "#1B2436", borderRadius: "999px", padding: "5px", marginTop: "40px", flexWrap: "wrap", justifyContent: "center" }}>
            <a className="btn" href="#" style={{ background: "#C8F169", borderColor: "#C8F169", color: "#0B1220", minHeight: "40px" }}>Developers</a>
            <a className="btn" href="#" style={{ borderColor: "transparent", color: "#fff", minHeight: "40px" }}>Hackathons</a>
            <a className="btn" href="#" style={{ borderColor: "transparent", color: "#fff", minHeight: "40px" }}>Mentors</a>
            <a className="btn" href="#" style={{ borderColor: "transparent", color: "#fff", minHeight: "40px" }}>Projects</a>
          </div>
          <div style={{ background: "#fff", color: "#0B1220", borderRadius: "24px", maxWidth: "880px", margin: "16px auto 0", padding: "12px", display: "flex", gap: "8px", alignItems: "stretch", flexWrap: "wrap", textAlign: "left" }}>
            <label style={{ flex: "1", minWidth: "180px", padding: "10px 16px", display: "flex", flexDirection: "column", gap: "2px" }}>
              <span className="muted" style={{ fontSize: "12px" }}>Skill</span>
              <input placeholder="React, Rust, Python…" style={{ border: "0", outline: "0", font: "500 16px 'Inter',sans-serif", background: "transparent", color: "#0B1220" }} />
            </label>
            <label style={{ flex: "1", minWidth: "180px", padding: "10px 16px", display: "flex", flexDirection: "column", gap: "2px", borderLeft: "1px solid #DDD6C8" }}>
              <span className="muted" style={{ fontSize: "12px" }}>Looking for</span>
              <input placeholder="Teammate, mentor, reviewer" style={{ border: "0", outline: "0", font: "500 16px 'Inter',sans-serif", background: "transparent", color: "#0B1220" }} />
            </label>
            <label style={{ flex: "1", minWidth: "160px", padding: "10px 16px", display: "flex", flexDirection: "column", gap: "2px", borderLeft: "1px solid #DDD6C8" }}>
              <span className="muted" style={{ fontSize: "12px" }}>Availability</span>
              <input placeholder="Weekends, remote" style={{ border: "0", outline: "0", font: "500 16px 'Inter',sans-serif", background: "transparent", color: "#0B1220" }} />
            </label>
            <a className="btn pri" href="#" style={{ minHeight: "56px", padding: "0 32px", borderRadius: "16px", backgroundColor: "#E14593" }}>Search</a>
          </div>
          <div style={{ display: "flex", gap: "28px", justifyContent: "center", marginTop: "24px", color: "#B6BDCB", fontSize: "14px", flexWrap: "wrap" }}>
            <span>Free to join</span>
            <span>Verified GitHub profiles</span>
            <span>Remote-friendly teams</span>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-around", gap: "24px", padding: "36px 0 0", flexWrap: "wrap" }}>
          <div className="ql">
            <i>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0B1220" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <circle cx="9" cy="8" r="3.5" />
                <path d="M3 20c0-3.5 3-6 6-6s6 2.5 6 6M17 5v6M20 8h-6" />
              </svg>
            </i>
            Find teammates
          </div>
          <div className="ql">
            <i>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0B1220" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M8 4h8v6a4 4 0 01-8 0zM12 14v4M8 20h8" />
              </svg>
            </i>
            Hackathons
          </div>
          <div className="ql">
            <i>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0B1220" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M3 9l9-5 9 5-9 5zM7 12v5c3 2 7 2 10 0v-5" />
              </svg>
            </i>
            Find a mentor
          </div>
          <div className="ql">
            <i>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0B1220" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12" />
              </svg>
            </i>
            Code reviews
          </div>
          <div className="ql">
            <i>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0B1220" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M5 20V12M12 20V5M19 20v-9" />
              </svg>
            </i>
            Leaderboard
          </div>
          <div className="ql">
            <i>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0B1220" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M4 5h16v11H9l-5 4z" />
              </svg>
            </i>
            Community
          </div>
        </div>
      </div>
      <div className="wrap sec">
        <div className="head">
          <div>
            <p className="eyebrow">Featured developers</p>
            <h2 className="h2">Three people shipping this month</h2>
            <p className="sub">Tile colour shows primary role: orange frontend, teal backend, indigo ML, pink mobile, green DevOps.</p>
          </div>
          <a className="btn" href="#">Browse all developers</a>
        </div>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))" }}>
          <div className="pc">
            <div className="tile lg" style={{ background: "linear-gradient(160deg,#C2410C,#431407)", height: "430px" }}>
              <span className="tl">Score 92</span>
              <a className="btn tr" href="#">Follow</a>
              <svg width="144" height="144" viewBox="0 0 64 64" style={{ position: "absolute", zIndex: "0", top: "56px", left: "50%", transform: "translateX(-50%)", borderRadius: "50%", boxShadow: "0 0 0 6px rgba(255,255,255,.22)" }} role="img" aria-label="AR avatar">
                <use href="#avAR" />
              </svg>
              <h3>Aanya Rao</h3>
              <p className="role">Frontend engineer · Bengaluru</p>
              <p className="role" style={{ maxWidth: "380px", fontSize: "16px", color: "#fff" }}>Maintains 3 open-source React libraries and has answered 214 questions from newer developers.</p>
              <div className="tg">
                <span>React</span>
                <span>TypeScript</span>
                <span>Vite</span>
                <span>Jest</span>
              </div>
            </div>
            <div className="cap">
              <a href="#">github.com/aanyarao</a>
              <a href="#" aria-label="View Aanya Rao profile">View profile →</a>
            </div>
          </div>
          <div className="pc">
            <div className="tile" style={{ background: "linear-gradient(160deg,#4338CA,#1E1B4B)", height: "430px" }}>
              <span className="tl">Score 88</span>
              <a className="btn tr" href="#">Follow</a>
              <svg width="112" height="112" viewBox="0 0 64 64" style={{ position: "absolute", zIndex: "0", top: "44px", left: "50%", transform: "translateX(-50%)", borderRadius: "50%", boxShadow: "0 0 0 6px rgba(255,255,255,.22)" }} role="img" aria-label="DK avatar">
                <use href="#avDK" />
              </svg>
              <h3>Daniel Kim</h3>
              <p className="role">ML engineer</p>
              <div className="tg">
                <span>Python</span>
                <span>PyTorch</span>
                <span>FastAPI</span>
              </div>
            </div>
            <div className="cap">
              <a href="#">github.com/dkim-ml</a>
              <a href="#" aria-label="View Daniel Kim profile">View profile →</a>
            </div>
          </div>
          <div className="pc">
            <div className="tile" style={{ background: "linear-gradient(160deg,#BE185D,#500724)", height: "430px" }}>
              <span className="tl">Score 85</span>
              <a className="btn tr" href="#">Following</a>
              <svg width="112" height="112" viewBox="0 0 64 64" style={{ position: "absolute", zIndex: "0", top: "44px", left: "50%", transform: "translateX(-50%)", borderRadius: "50%", boxShadow: "0 0 0 6px rgba(255,255,255,.22)" }} role="img" aria-label="SM avatar">
                <use href="#avSM" />
              </svg>
              <h3>Sara Mehta</h3>
              <p className="role">Mobile developer</p>
              <div className="tg">
                <span>Flutter</span>
                <span>Dart</span>
                <span>Firebase</span>
              </div>
            </div>
            <div className="cap">
              <a href="#">github.com/saramehta</a>
              <a href="#" aria-label="View Sara Mehta profile">View profile →</a>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap sec">
        <div style={{ background: "#ECE7DC", borderRadius: "28px", padding: "56px 0 40px 40px", overflow: "hidden" }}>
          <div className="head" style={{ paddingRight: "40px" }}>
            <div>
              <p className="eyebrow">Trending hackathons</p>
              <h2 className="h2">Teams still looking for a member</h2>
              <p className="sub">Scroll for more. Event names are real; the teams are sample content.</p>
            </div>
            <a className="btn" href="#" style={{ background: "#fff" }}>See all events</a>
          </div>
          <div className="hs">
            <div className="pc">
              <div className="tile" style={{ background: "linear-gradient(160deg,#4338CA,#1E1B4B)", height: "340px" }}>
                <span className="tl" style={{ background: "#fff", color: "#0B1220" }}>Smart India Hackathon</span>
                <h3>CropScan</h3>
                <p className="role">Phone-camera scanner that flags crop disease for small farms.</p>
                <div className="tg">
                  <span>React Native</span>
                  <span>TFLite</span>
                  <span>FastAPI</span>
                </div>
              </div>
              <div className="cap">
                <span>Team 3 of 6 · needs ML, mobile</span>
              </div>
              <a className="btn pri" href="#">Find teammates →</a>
            </div>
            <div className="pc">
              <div className="tile" style={{ background: "linear-gradient(160deg,#BE185D,#500724)", height: "340px" }}>
                <span className="tl" style={{ background: "#fff", color: "#0B1220" }}>Google Solution Challenge</span>
                <h3>StudyNest</h3>
                <p className="role">Offline-first study planner for students with weak connectivity.</p>
                <div className="tg">
                  <span>Flutter</span>
                  <span>Firebase</span>
                </div>
              </div>
              <div className="cap">
                <span>Team 2 of 4 · needs backend</span>
              </div>
              <a className="btn pri" href="#">Find teammates →</a>
            </div>
            <div className="pc">
              <div className="tile" style={{ background: "linear-gradient(160deg,#0F766E,#042F2E)", height: "340px" }}>
                <span className="tl" style={{ background: "#fff", color: "#0B1220" }}>ETHGlobal</span>
                <h3>SplitChain</h3>
                <p className="role">Split flat bills on-chain with one shared wallet.</p>
                <div className="tg">
                  <span>Solidity</span>
                  <span>Next.js</span>
                  <span>wagmi</span>
                </div>
              </div>
              <div className="cap">
                <span>Team 1 of 4 · needs Solidity, design</span>
              </div>
              <a className="btn pri" href="#">Find teammates →</a>
            </div>
            <div className="pc">
              <div className="tile" style={{ background: "linear-gradient(160deg,#C2410C,#431407)", height: "340px" }}>
                <span className="tl" style={{ background: "#fff", color: "#0B1220" }}>MLH Global Hack Week</span>
                <h3>FormCheck</h3>
                <p className="role">Accessibility linter that audits web forms as you type.</p>
                <div className="tg">
                  <span>TypeScript</span>
                  <span>Node.js</span>
                </div>
              </div>
              <div className="cap">
                <span>Team 2 of 5 · needs frontend, QA</span>
              </div>
              <a className="btn pri" href="#">Find teammates →</a>
            </div>
            <div style={{ flex: "0 0 24px" }} />
          </div>
        </div>
      </div>
      <div className="wrap sec">
        <div className="head">
          <div>
            <p className="eyebrow">Learn &amp; teach</p>
            <h2 className="h2">Give a hand. Get unstuck.</h2>
            <p className="sub">Mentors with open slots, and developers who are stuck on something specific.</p>
          </div>
          <a className="btn" href="#">Explore Teach &amp; Learn</a>
        </div>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))" }}>
          <div className="card">
            <span className="tag" style={{ alignSelf: "flex-start", background: "#FBDDCB" }}>Offering mentorship</span>
            <div className="row">
              <svg width="48" height="48" viewBox="0 0 64 64" style={{ flex: "none" }} role="img" aria-label="RN avatar">
                <use href="#avRN" />
              </svg>
              <div>
                <p className="name">Rohan Nair</p>
                <p className="muted">Backend engineer · 8 years · Java, Go</p>
              </div>
            </div>
            <p className="q">Weekly 45-minute sessions on API design and system design for juniors preparing for their first team role. 4 slots open.</p>
            <div className="tags">
              <span className="tag">System design</span>
              <span className="tag">Java</span>
              <span className="tag">Go</span>
            </div>
            <div className="foot">
              <span className="muted">Sat and Sun slots</span>
              <a className="btn pri" href="#" style={{ minHeight: "40px" }}>Request session</a>
            </div>
          </div>
          <div className="card">
            <span className="tag" style={{ alignSelf: "flex-start", background: "#E4E1F5" }}>Seeking help</span>
            <div className="row">
              <svg width="48" height="48" viewBox="0 0 64 64" style={{ flex: "none" }} role="img" aria-label="LT avatar">
                <use href="#avLT" />
              </svg>
              <div>
                <p className="name">Lena Torres</p>
                <p className="muted">Final-year student · capstone project</p>
              </div>
            </div>
            <p className="q">My React list of 12 items re-renders 40 times on every keystroke. I need a 30-minute walkthrough of the Profiler.</p>
            <div className="tags">
              <span className="tag">React</span>
              <span className="tag">Profiler</span>
            </div>
            <div className="foot">
              <span className="muted">Needed this week</span>
              <a className="btn" href="#" style={{ minHeight: "40px" }}>Offer help</a>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap sec">
        <div className="head">
          <div>
            <p className="eyebrow">Community leaderboard</p>
            <h2 className="h2">Top contributors this month</h2>
            <p className="sub">Ranked by helpful answers and peer reviews.</p>
          </div>
          <a className="btn" href="#">View full leaderboard</a>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: "32px", alignItems: "end" }}>
          <div className="pod">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
              <svg width="72" height="72" viewBox="0 0 64 64" style={{ flex: "none" }} role="img" aria-label="RN avatar">
                <use href="#avRN" />
              </svg>
              <p className="name" style={{ fontSize: "17px" }}>Rohan Nair</p>
              <p className="muted" style={{ marginBottom: "6px" }}>187 answers</p>
              <div className="bar" style={{ height: "130px", background: "#0B1220", width: "100%" }}>2</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
              <svg width="88" height="88" viewBox="0 0 64 64" style={{ flex: "none" }} role="img" aria-label="AR avatar">
                <use href="#avAR" />
              </svg>
              <p className="name" style={{ fontSize: "17px" }}>Aanya Rao</p>
              <p className="muted" style={{ marginBottom: "6px" }}>214 answers</p>
              <div className="bar" style={{ height: "190px", background: "#C2410C", width: "100%" }}>1</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
              <svg width="72" height="72" viewBox="0 0 64 64" style={{ flex: "none" }} role="img" aria-label="SM avatar">
                <use href="#avSM" />
              </svg>
              <p className="name" style={{ fontSize: "17px" }}>Sara Mehta</p>
              <p className="muted" style={{ marginBottom: "6px" }}>162 answers</p>
              <div className="bar" style={{ height: "100px", background: "#6B6455", width: "100%" }}>3</div>
            </div>
          </div>
          <div style={{ background: "#fff", border: "1px solid #DDD6C8", borderRadius: "16px", overflow: "hidden" }}>
            <div className="lbr">
              <span className="name" style={{ color: "#C2410C" }}>4</span>
              <div className="row">
                <svg width="40" height="40" viewBox="0 0 64 64" style={{ flex: "none" }} role="img" aria-label="DK avatar">
                  <use href="#avDK" />
                </svg>
                <div>
                  <p className="name" style={{ fontSize: "16px" }}>Daniel Kim</p>
                  <p className="muted">149 answers · 4.8 avg</p>
                </div>
              </div>
              <span className="score">4.8</span>
            </div>
            <div className="lbr">
              <span className="name" style={{ color: "#C2410C" }}>5</span>
              <div className="row">
                <svg width="40" height="40" viewBox="0 0 64 64" style={{ flex: "none" }} role="img" aria-label="PJ avatar">
                  <use href="#avPJ" />
                </svg>
                <div>
                  <p className="name" style={{ fontSize: "16px" }}>Priya Joshi</p>
                  <p className="muted">133 answers · 4.7 avg</p>
                </div>
              </div>
              <span className="score">4.7</span>
            </div>
            <div className="lbr" style={{ background: "#FBDDCB", gridTemplateColumns: "1fr auto" }}>
              <span className="muted" style={{ color: "#6B2105", fontWeight: "600" }}>Answer 3 questions to enter the top 10</span>
              <a className="btn pri" href="#" style={{ minHeight: "40px" }}>Start helping</a>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap sec">
        <div className="head">
          <div>
            <p className="eyebrow">Community stories</p>
            <h2 className="h2">How developers build together</h2>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: "20px" }}>
          <div style={{ gridRow: "span 2", background: "#1C1410", color: "#fff", borderRadius: "28px", padding: "48px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "32px", minHeight: "420px" }}>
            <p style={{ font: "600 34px/1.25 'Fraunces',Georgia,serif" }}>“We met on a Friday, picked a problem on Saturday, and had a working demo at 2 a.m. on Sunday. We had never shipped anything together before.”</p>
            <div className="row">
              <svg width="72" height="72" viewBox="0 0 64 64" style={{ flex: "none" }} role="img" aria-label="AR avatar">
                <use href="#avAR" />
              </svg>
              <div>
                <p className="name" style={{ fontSize: "20px" }}>Aanya Rao</p>
                <p style={{ color: "#D9D2C3", fontSize: "15px" }}>Frontend lead, StudyNest team</p>
              </div>
            </div>
          </div>
          <div className="card">
            <p className="q">“A mentor reviewed my pull request line by line. I learned more in one hour than in a month alone.”</p>
            <div className="row" style={{ marginTop: "auto" }}>
              <svg width="48" height="48" viewBox="0 0 64 64" style={{ flex: "none" }} role="img" aria-label="LT avatar">
                <use href="#avLT" />
              </svg>
              <div>
                <p className="name" style={{ fontSize: "16px" }}>Lena Torres</p>
                <p className="muted">Student developer</p>
              </div>
            </div>
          </div>
          <div className="card">
            <p className="q">“Teaching here made me a better engineer. Explaining a problem out loud is the best debugger.”</p>
            <div className="row" style={{ marginTop: "auto" }}>
              <svg width="48" height="48" viewBox="0 0 64 64" style={{ flex: "none" }} role="img" aria-label="RN avatar">
                <use href="#avRN" />
              </svg>
              <div>
                <p className="name" style={{ fontSize: "16px" }}>Rohan Nair</p>
                <p className="muted">Mentor</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap sec">
        <div style={{ position: "relative", overflow: "hidden", isolation: "isolate", borderRadius: "28px", padding: "80px 32px", textAlign: "center", color: "#fff", backgroundColor: "transparent", backgroundImage: "radial-gradient(circle at 50% 120%,#3B63FF,#2443C7 55%,#14267A)", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat", fontFamily: "'Inter',system-ui,sans-serif", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)" }}>
          <svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", zIndex: "-1", pointerEvents: "none" }}>
            <g fill="none" stroke="#fff" strokeWidth="1.5" opacity=".18">
              <circle cx="600" cy="210" r="260" />
              <circle cx="600" cy="210" r="380" />
              <circle cx="600" cy="210" r="500" />
            </g>
            <path d="M110 90L70 250L170 330M1090 80L1130 230L1040 330M110 90L170 330M1090 80L1040 330" fill="none" stroke="#C8F169" strokeWidth="2" strokeDasharray="6 8" opacity=".5" />
            <g>
              <circle cx="110.0" cy="90.0" r="44.0" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="3" />
              <use href="#avAR" x="70" y="50" width="80" height="80" />
            </g>
            <g>
              <circle cx="62.0" cy="252.0" r="36.0" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="3" />
              <use href="#avSM" x="30" y="220" width="64" height="64" />
            </g>
            <g>
              <circle cx="170.0" cy="330.0" r="34.0" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="3" />
              <use href="#avLT" x="140" y="300" width="60" height="60" />
            </g>
            <g>
              <circle cx="1092.0" cy="82.0" r="46.0" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="3" />
              <use href="#avDK" x="1050" y="40" width="84" height="84" />
            </g>
            <g>
              <circle cx="1132.0" cy="232.0" r="36.0" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="3" />
              <use href="#avPJ" x="1100" y="200" width="64" height="64" />
            </g>
            <g>
              <circle cx="1040.0" cy="330.0" r="34.0" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="3" />
              <use href="#avRN" x="1010" y="300" width="60" height="60" />
            </g>
            <use href="#sgh" x="210" y="60" width="34" height="34" fill="#fff" stroke="#fff" />
            <use href="#sx" x="230" y="230" width="30" height="30" fill="#38D0FF" stroke="#38D0FF" />
            <use href="#syt" x="950" y="170" width="40" height="40" fill="#FF4FB8" stroke="#FF4FB8" />
            <use href="#sdc" x="930" y="300" width="36" height="36" fill="#C8D0FF" stroke="#C8D0FF" />
            <g fill="#C8F169">
              <circle cx="260" cy="150" r="6" />
              <circle cx="960" cy="110" r="6" />
              <circle cx="330" cy="350" r="4" />
            </g>
          </svg>
          <h2 style={{ font: "700 48px/1.1 'Fraunces',Georgia,serif", maxWidth: "720px", margin: "0 auto", backdropFilter: "blur(4px)", WebkitBackdropFilter: "blur(4px)" }}>Your next great project starts with a teammate.</h2>
          <p style={{ color: "#DCE3FF", fontSize: "18px", marginTop: "16px" }}>Create a free account and find your people today.</p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginTop: "32px", flexWrap: "wrap" }}>
            <a className="btn lime" href="#" style={{ boxShadow: "0px 2px 8px 0px #00000033", borderColor: "#CAF169", backgroundColor: "#B1F169" }}>Create account</a>
            <a className="btn" href="#" style={{ borderColor: "#fff", color: "#fff" }}>Login</a>
          </div>
        </div>
      </div>
      <div style={{ background: "#0B1220", color: "#fff", marginTop: "88px", padding: "64px 0 32px" }}>
        <div className="wrap">
          <div style={{ display: "flex", justifyContent: "space-between", gap: "48px", flexWrap: "wrap" }}>
            <div style={{ maxWidth: "320px" }}>
              <p style={{ font: "70px 'Fraunces',Georgia,serif", width: "1120px" }}>DEVconnect</p>
              <p style={{ color: "#B6BDCB", fontSize: "15px", lineHeight: "1.5", marginTop: "12px" }}>A community where developers find teammates, mentors, and momentum.</p>
              <div style={{ display: "flex", gap: "10px", marginTop: "20px", flexWrap: "wrap" }}>
                <a href="#" aria-label="GitHub" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#1B2436", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff" stroke="#fff" aria-hidden="true">
                    <use href="#sgh" />
                  </svg>
                </a>
                <a href="#" aria-label="LinkedIn" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#1B2436", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff" stroke="#fff" aria-hidden="true">
                    <use href="#sin" />
                  </svg>
                </a>
                <a href="#" aria-label="X" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#1B2436", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff" stroke="#fff" aria-hidden="true">
                    <use href="#sx" />
                  </svg>
                </a>
                <a href="#" aria-label="YouTube" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#1B2436", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff" stroke="#fff" aria-hidden="true">
                    <use href="#syt" />
                  </svg>
                </a>
                <a href="#" aria-label="Discord" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#1B2436", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff" stroke="#fff" aria-hidden="true">
                    <use href="#sdc" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="fl" style={{ display: "flex", gap: "64px", flexWrap: "wrap" }}>
              <div>
                <p style={{ fontWeight: "600", marginBottom: "8px" }}>Company</p>
                <a href="#">About</a>
                <a href="#">FAQs</a>
                <a href="#">Contact</a>
              </div>
              <div>
                <p style={{ fontWeight: "600", marginBottom: "8px" }}>Community</p>
                <a href="#">GitHub</a>
                <a href="#">Events</a>
                <a href="#">Teach &amp; Learn</a>
              </div>
              <div>
                <p style={{ fontWeight: "600", marginBottom: "8px" }}>Legal</p>
                <a href="#">Terms</a>
                <a href="#">Privacy</a>
              </div>
            </div>
          </div>
          <p style={{ color: "#B6BDCB", fontSize: "14px", marginTop: "48px", paddingTop: "24px", borderTop: "1px solid #1B2436" }}>© 2026 DEVconnect. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
