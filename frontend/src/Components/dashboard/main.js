// src/Components/dashboard/Dashboard.js
import React, { useState, useEffect } from 'react';
import ProfileView from '../Profile/profileview';
import Profile from '../Profile/profileform';
import Connections from '../Connections/UserList';
import ChatRoom from '../Chat/ChatRoom';
import ResourceSharing from '../Resources/ResourceSharing';
import EventsList from '../events/eventlisting';
import DiscussionRooms from '../DiscussionRooms/discussionroom';
import TeamGroups from '../TeamGroup/teamgroup';
import InsightsAndBlog from '../Insights/insight';
import {events} from '../events/eventlisting'
/* ------------------------------------------------------------------ */
/* Styles (scoped under .dc so they never leak into the rest of the app) */
/* ------------------------------------------------------------------ */
const FONT_URL =
  'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap';

const css = `
.dc{margin:0;background:#F4F1EA;color:#0B1220;font-family:'Inter',system-ui,sans-serif;min-height:100vh;box-sizing:border-box}
.dc *,.dc *:before,.dc *:after{box-sizing:border-box}
.dc a{color:inherit;text-decoration:none}.dc a:hover{color:#C2410C}
.dc h1,.dc h2,.dc h3,.dc p{margin:0}
.dc .wrap{max-width:1200px;margin:0 auto;padding:0 24px;box-sizing:border-box}
.dc .sec{padding:88px 0 0}
.dc .eyebrow{font:500 13px 'JetBrains Mono',monospace;color:#C2410C;letter-spacing:.04em;text-transform:uppercase}
.dc .h2{font:700 36px/1.15 'Fraunces',Georgia,serif;margin-top:10px}
.dc .sub{color:#4B5563;font-size:17px;line-height:1.5;margin-top:10px;max-width:560px}
.dc .head{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap;margin-bottom:36px}
.dc .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px}
.dc .card{background:#fff;border:1px solid #DDD6C8;border-radius:16px;padding:24px;display:flex;flex-direction:column;gap:16px}
.dc .av{width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:700 16px 'Fraunces',Georgia,serif;color:#0B1220;flex:none}
.dc .row{display:flex;align-items:center;gap:14px}
.dc .name{font:700 18px 'Fraunces',Georgia,serif}
.dc .muted{color:#4B5563;font-size:14px}
.dc .tags{display:flex;flex-wrap:wrap;gap:8px}
.dc .tag{font:500 12px 'JetBrains Mono',monospace;background:#ECE7DC;border-radius:8px;padding:6px 10px;color:#1F2937}
.dc .btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 20px;border-radius:999px;font:600 15px 'Inter',sans-serif;border:1.5px solid #0B1220;background:transparent;color:#0B1220;cursor:pointer;box-sizing:border-box}
.dc .btn.pri{background:#C2410C;border-color:#C2410C;color:#fff}
.dc .btn.lime{background:#C8F169;border-color:#C8F169;color:#0B1220}
.dc .score{font:700 13px 'JetBrains Mono',monospace;background:#FBDDCB;color:#6B2105;border-radius:999px;padding:6px 12px;white-space:nowrap}
.dc .foot{display:flex;justify-content:space-between;align-items:center;padding-top:16px;border-top:1px solid #DDD6C8;margin-top:auto}
.dc .q{font-size:17px;line-height:1.55}
.dc .lb{display:grid;grid-template-columns:48px 1fr 120px 120px;gap:16px;align-items:center;padding:16px 24px;border-top:1px solid #DDD6C8}
.dc .fl a{display:block;padding:6px 0;color:#B6BDCB;font-size:15px}.dc .fl a:hover{color:#C8F169}
.dc .nav a.l{font-weight:500;font-size:15px;padding:12px 4px}
.dc .nav a.l.on{color:#C2410C}
.dc .ql{display:flex;flex-direction:column;align-items:center;gap:10px;font-size:14px;font-weight:500;min-width:88px;text-align:center}
.dc .ql i{width:44px;height:44px;border-radius:14px;background:#fff;border:1px solid #DDD6C8;display:flex;align-items:center;justify-content:center}
.dc .pc{display:flex;flex-direction:column;gap:14px}
.dc .tile{position:relative;height:380px;border-radius:24px;overflow:hidden;color:#fff;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;text-align:center;padding:24px 18px;box-sizing:border-box}
.dc .tile:after{content:"";position:absolute;inset:auto 0 0 0;height:60%;background:linear-gradient(transparent,rgba(5,10,25,.7));pointer-events:none}
.dc .tile>*{position:relative;z-index:1}
.dc .tile .big{position:absolute;z-index:0;top:48px;left:50%;transform:translateX(-50%);width:112px;height:112px;border-radius:50%;background:rgba(255,255,255,.16);display:flex;align-items:center;justify-content:center;font:700 40px 'Fraunces',Georgia,serif}
.dc .tile .tl{position:absolute;top:16px;left:16px;z-index:2;font:700 13px 'JetBrains Mono',monospace;background:#C8F169;color:#0B1220;border-radius:999px;padding:6px 12px}
.dc .tile .tr{position:absolute;top:12px;right:12px;z-index:2;min-height:40px;padding:0 16px;font-size:14px;background:#fff;border-color:#fff;color:#0B1220}
.dc .tile h3{font:700 30px/1.1 'Fraunces',Georgia,serif;margin:0}
.dc .tile .role{font-size:14px;color:#E5E9F5;margin-top:6px}
.dc .tile .tg{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:14px}
.dc .tile .tg span{font:500 12px 'JetBrains Mono',monospace;background:rgba(255,255,255,.2);border-radius:999px;padding:5px 10px}
.dc .cap{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:0 6px;font-weight:600;font-size:15px}
.dc .tile.lg{grid-column:span 2}.dc .tile.lg h3{font-size:42px}
.dc .hs{display:flex;gap:20px;overflow-x:auto;padding-bottom:12px;scroll-snap-type:x proximity}.dc .hs .pc{flex:0 0 330px;scroll-snap-align:start}
.dc .pod{display:grid;grid-template-columns:1fr 1fr 1fr;align-items:end;gap:12px;text-align:center}
.dc .pod .bar{border-radius:16px 16px 0 0;color:#fff;font:700 56px 'Fraunces',Georgia,serif;display:flex;align-items:flex-start;justify-content:center;padding-top:14px}
.dc .lbr{display:grid;grid-template-columns:40px 1fr auto;gap:14px;align-items:center;padding:16px 20px;border-top:1px solid #DDD6C8}
.dc .hero-field{border:0;outline:0;font:500 16px 'Inter',sans-serif;background:transparent;color:#0B1220;width:100%;padding:0}
.dc .lbl{flex:1;padding:10px 16px;display:flex;flex-direction:column;gap:2px}
@media(max-width:700px){
  .dc .tile.lg{grid-column:auto}
  .dc .hero-h1{font-size:40px !important}
  .dc .cta-h2{font-size:32px !important}
  .dc .hero-box{padding:72px 20px 48px !important}
  .dc .lbl{border-left:0 !important}
}
`;

/* ------------------------------------------------------------------ */
/* Shared SVG symbols (avatars + brand icons)                           */
/* ------------------------------------------------------------------ */
const Symbols = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
    <defs>
      <symbol id="avAR" viewBox="0 0 64 64">
        <clipPath id="cAR"><circle cx="32" cy="32" r="32" /></clipPath>
        <g clipPath="url(#cAR)">
          <rect width="64" height="64" fill="#1FA8F0" />
          <path d="M12 70c0-16 9-24 20-24s20 8 20 24z" fill="#0B1B5C" />
          <rect x="27" y="36" width="10" height="12" fill="#F29A2E" />
          <ellipse cx="32" cy="27" rx="10" ry="12" fill="#F29A2E" />
          <g fill="#1B1B3A">
            <circle cx="23" cy="20" r="6" /><circle cx="32" cy="16" r="7" /><circle cx="41" cy="20" r="6" />
            <circle cx="26" cy="15" r="5" /><circle cx="38" cy="15" r="5" />
          </g>
        </g>
      </symbol>
      <symbol id="avDK" viewBox="0 0 64 64">
        <clipPath id="cDK"><circle cx="32" cy="32" r="32" /></clipPath>
        <g clipPath="url(#cDK)">
          <rect width="64" height="64" fill="#7C3AED" />
          <path d="M19 28c-2-14 5-20 13-20s15 6 13 20v18H19z" fill="#F5E6A8" />
          <path d="M12 70c0-16 9-24 20-24s20 8 20 24z" fill="#EC4899" />
          <rect x="27" y="36" width="10" height="12" fill="#FBD5C4" />
          <ellipse cx="32" cy="27" rx="10" ry="12" fill="#FBD5C4" />
          <g fill="#F5E6A8"><path d="M19 28c-2-14 5-20 13-20s15 6 13 20v14l-5-2V24c-4-2-12-2-16 0v16l-5 2z" /></g>
        </g>
      </symbol>
      <symbol id="avSM" viewBox="0 0 64 64">
        <clipPath id="cSM"><circle cx="32" cy="32" r="32" /></clipPath>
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
        <clipPath id="cPJ"><circle cx="32" cy="32" r="32" /></clipPath>
        <g clipPath="url(#cPJ)">
          <rect width="64" height="64" fill="#14B8A6" />
          <path d="M12 70c0-16 9-24 20-24s20 8 20 24z" fill="#0F766E" />
          <rect x="27" y="36" width="10" height="12" fill="#F4D3B5" />
          <ellipse cx="32" cy="27" rx="10" ry="12" fill="#F4D3B5" />
          <g fill="#7A3E1D"><path d="M21 25c-1-10 4-16 11-16s12 6 11 16c-3-4-6-6-11-6s-8 2-11 6z" /></g>
        </g>
      </symbol>
      <symbol id="avRN" viewBox="0 0 64 64">
        <clipPath id="cRN"><circle cx="32" cy="32" r="32" /></clipPath>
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
        <clipPath id="cLT"><circle cx="32" cy="32" r="32" /></clipPath>
        <g clipPath="url(#cLT)">
          <rect width="64" height="64" fill="#EC4899" />
          <path d="M19 28c-2-14 5-20 13-20s15 6 13 20v18H19z" fill="#B45309" />
          <path d="M12 70c0-16 9-24 20-24s20 8 20 24z" fill="#312E81" />
          <rect x="27" y="36" width="10" height="12" fill="#F4C9B0" />
          <ellipse cx="32" cy="27" rx="10" ry="12" fill="#F4C9B0" />
          <g fill="#B45309"><path d="M19 28c-2-14 5-20 13-20s15 6 13 20v14l-5-2V24c-4-2-12-2-16 0v16l-5 2z" /></g>
        </g>
      </symbol>
      <symbol id="sgh" viewBox="0 0 24 24">
        <path d="M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 015 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A10 10 0 0012 2z" />
      </symbol>
      <symbol id="sin" viewBox="0 0 24 24">
        <rect x="3" y="9" width="4" height="12" />
        <circle cx="5" cy="5" r="2.3" />
        <path d="M10 9h3.8v1.8c.8-1.3 2.1-2.1 3.9-2.1 3.1 0 4.3 2 4.3 5.2V21h-4v-6c0-1.5-.6-2.5-2-2.5s-2 1-2 2.5v6h-4z" />
      </symbol>
      <symbol id="sx" viewBox="0 0 24 24">
        <path d="M4 3h4.5L20 21h-4.5z" />
        <path d="M19.5 3.5l-6.3 7.2M4.5 20.5l6.3-7.2" fill="none" strokeWidth="1.8" />
      </symbol>
      <symbol id="syt" viewBox="0 0 24 24">
        <rect x="2" y="5" width="20" height="14" rx="4.5" />
        <path d="M10 9v6l5.2-3z" fill="#0B1220" stroke="none" />
      </symbol>
      <symbol id="sdc" viewBox="0 0 24 24">
        <path d="M5.5 5.5c2-1 4-1.5 5-1.6l.4.9c1.1-.2 2.2-.2 3.3 0l.4-.9c1 .1 3 .6 5 1.6 2 3 3 6.5 2.8 11-1.700 1.300-3.400 2-5 2.400l-1-1.700c.6-.2 1.100-.5 1.600-.9-.3-.2-.7-.4-1-.6-2.500 1.100-5.300 1.100-7.800 0-.3.200-.7.400-1 .6.500.4 1 .7 1.600.9l-1 1.700c-1.600-.4-3.300-1.100-5-2.400C2.500 12 3.500 8.500 5.500 5.500z" />
        <circle cx="9" cy="12.5" r="1.6" fill="#0B1220" stroke="none" />
        <circle cx="15" cy="12.5" r="1.6" fill="#0B1220" stroke="none" />
      </symbol>
    </defs>
  </svg>
);

/* Small helpers ------------------------------------------------------ */
const Av = ({ id, size, label, style }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={{ flex: 'none', ...style }} role="img" aria-label={label}>
    <use href={`#${id}`} />
  </svg>
);

const TileAv = ({ id, size, top, label }) => (
  <Av
    id={id}
    size={size}
    label={label}
    style={{
      position: 'absolute',
      zIndex: 0,
      top,
      left: '50%',
      transform: 'translateX(-50%)',
      borderRadius: '50%',
      boxShadow: '0 0 0 6px rgba(255,255,255,.22)',
    }}
  />
);

const Social = ({ id, label, onClick }) => (
  <a
    href="#"
    onClick={onClick}
    aria-label={label}
    style={{ width: 44, height: 44, borderRadius: '50%', background: '#1B2436', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
  >
    <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff" stroke="#fff" aria-hidden="true"><use href={`#${id}`} /></svg>
  </a>
);

/* Hero orbit animation data ------------------------------------------ */
const ORBITS = [
  {
    dur: 70, dir: 1,
    items: [
      { x: 224, y: 223, av: 'avAR', size: 84 },
      { x: 976, y: 497, av: 'avPJ', size: 88 },
      { x: 976, y: 223, icon: 'sgh', size: 44, color: '#FFFFFF' },
      { x: 224, y: 497, icon: 'sin', size: 40, color: '#3B82F6' },
    ],
  },
  {
    dur: 100, dir: -1,
    items: [
      { x: 117, y: 275, av: 'avSM', size: 72 },
      { x: 1083, y: 275, av: 'avDK', size: 80 },
      { x: 1083, y: 445, icon: 'syt', size: 46, color: '#FF4FB8' },
      { x: 115, y: 428, icon: 'sx', size: 38, color: '#38A9FF' },
    ],
  },
  {
    dur: 140, dir: 1,
    items: [
      { x: 74, y: 115, av: 'avLT', size: 64 },
      { x: 1126, y: 115, av: 'avRN', size: 64 },
      { x: 1126, y: 605, icon: 'sdc', size: 44, color: '#8EA1FF' },
      { x: 98, y: 650, icon: 'sin', size: 30, color: '#3B82F6' },
    ],
  },
];

const HeroBackdrop = () => (
  <svg
    viewBox="0 0 1200 700"
    preserveAspectRatio="xMidYMax slice"
    aria-hidden="true"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: -1, pointerEvents: 'none' }}
  >
    <defs>
      <radialGradient id="sun">
        <stop offset="0" stopColor="#C8F169" stopOpacity=".55" />
        <stop offset="1" stopColor="#C8F169" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="600" cy="360" r="210" fill="url(#sun)" opacity=".35" />
    <g fill="none" stroke="#3B82F6" strokeWidth="1.5" opacity=".28">
      {[190, 290, 400, 490, 580].map((r) => (
        <circle key={r} cx="600" cy="360" r={r} />
      ))}
    </g>
    {ORBITS.map((o, i) => (
      <g key={i} className={`orb o${i + 1}`}>
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 600 360"
          to={`${o.dir * 360} 600 360`}
          dur={`${o.dur}s`}
          repeatCount="indefinite"
        />
        {o.items.map((it, j) => (
          <g key={j} transform={`translate(${it.x} ${it.y})`}>
            <g className={`cnt c${i + 1}`}>
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="0 0 0"
                to={`${-o.dir * 360} 0 0`}
                dur={`${o.dur}s`}
                repeatCount="indefinite"
              />
              {it.av ? (
                <>
                  <circle r={it.size / 2 + 4} fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="3" />
                  <use href={`#${it.av}`} x={-it.size / 2} y={-it.size / 2} width={it.size} height={it.size} />
                </>
              ) : (
                <use
                  href={`#${it.icon}`}
                  x={-it.size / 2}
                  y={-it.size / 2}
                  width={it.size}
                  height={it.size}
                  fill={it.color}
                  stroke={it.color}
                />
              )}
            </g>
          </g>
        ))}
      </g>
    ))}
    <g fill="#8B5CF6">
      <circle cx="300" cy="150" r="5" /><circle cx="880" cy="130" r="5" /><circle cx="170" cy="440" r="4" />
    </g>
  </svg>
);

const CtaBackdrop = () => {
  const people = [
    { id: 'avAR', cx: 110, cy: 90, size: 80 },
    { id: 'avSM', cx: 62, cy: 252, size: 64 },
    { id: 'avLT', cx: 170, cy: 330, size: 60 },
    { id: 'avDK', cx: 1092, cy: 82, size: 84 },
    { id: 'avPJ', cx: 1132, cy: 232, size: 64 },
    { id: 'avRN', cx: 1040, cy: 330, size: 60 },
  ];
  return (
    <svg
      viewBox="0 0 1200 420"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: -1, pointerEvents: 'none' }}
    >
      <g fill="none" stroke="#fff" strokeWidth="1.5" opacity=".18">
        <circle cx="600" cy="210" r="260" /><circle cx="600" cy="210" r="380" /><circle cx="600" cy="210" r="500" />
      </g>
      <path
        d="M110 90L70 250L170 330M1090 80L1130 230L1040 330M110 90L170 330M1090 80L1040 330"
        fill="none" stroke="#C8F169" strokeWidth="2" strokeDasharray="6 8" opacity=".5"
      />
      {people.map((p) => (
        <g key={p.id}>
          <circle cx={p.cx} cy={p.cy} r={p.size / 2 + 4} fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="3" />
          <use href={`#${p.id}`} x={p.cx - p.size / 2} y={p.cy - p.size / 2} width={p.size} height={p.size} />
        </g>
      ))}
      <use href="#sgh" x="210" y="60" width="34" height="34" fill="#fff" stroke="#fff" />
      <use href="#sx" x="230" y="230" width="30" height="30" fill="#38D0FF" stroke="#38D0FF" />
      <use href="#syt" x="950" y="170" width="40" height="40" fill="#FF4FB8" stroke="#FF4FB8" />
      <use href="#sdc" x="930" y="300" width="36" height="36" fill="#C8D0FF" stroke="#C8D0FF" />
      <g fill="#C8F169">
        <circle cx="260" cy="150" r="6" /><circle cx="960" cy="110" r="6" /><circle cx="330" cy="350" r="4" />
      </g>
    </svg>
  );
};

/* Static content ----------------------------------------------------- */
const QUICK_LINKS = [
  { label: 'create teammates', to: 'TeamGroups', path: <path d="M3 20c0-3.5 3-6 6-6s6 2.5 6 6M17 5v6M20 8h-6" />, extra: <circle cx="9" cy="8" r="3.5" /> },
  { label: 'Hackathons', to: 'Events', path: <path d="M8 4h8v6a4 4 0 01-8 0zM12 14v4M8 20h8" /> },
  { label: 'Find developers', to: 'Connections', path: <path d="M3 9l9-5 9 5-9 5zM7 12v5c3 2 7 2 10 0v-5" /> },
  { label: 'Resoures', to: 'ResourceSharing', path: <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12" /> },
  { label: 'Blogs', to: 'Insights', path: <path d="M5 20V12M12 20V5M19 20v-9" /> },
  { label: 'Community & Connections', to: 'ChatRoom', path: <path d="M4 5h16v11H9l-5 4z" /> },
];

const FEATURED = [
  {
    key: 'ar', bg: 'linear-gradient(160deg,#C2410C,#431407)', score: 92, av: 'avAR', avSize: 144, avTop: 56,
    name: 'Aanya Rao', role: 'Frontend engineer · Bengaluru', lg: true,
    bio: 'Maintains 3 open-source React libraries and has answered 214 questions from newer developers.',
    tags: ['React', 'TypeScript', 'Vite', 'Jest'], gh: 'aanyarao', following: false,
  },
  {
    key: 'dk', bg: 'linear-gradient(160deg,#4338CA,#1E1B4B)', score: 88, av: 'avDK', avSize: 112, avTop: 44,
    name: 'Daniel Kim', role: 'ML engineer', tags: ['Python', 'PyTorch', 'FastAPI'], gh: 'dkim-ml', following: false,
  },
  {
    key: 'sm', bg: 'linear-gradient(160deg,#BE185D,#500724)', score: 85, av: 'avSM', avSize: 112, avTop: 44,
    name: 'Sara Mehta', role: 'Mobile developer', tags: ['Flutter', 'Dart', 'Firebase'], gh: 'saramehta', following: true,
  },
];

const HACKATHONS = [
  { bg: 'linear-gradient(160deg,#4338CA,#1E1B4B)', event: 'Smart India Hackathon', title: 'CropScan', desc: 'Phone-camera scanner that flags crop disease for small farms.', tags: ['React Native', 'TFLite', 'FastAPI'], team: 'Team 3 of 6 · needs ML, mobile' },
  { bg: 'linear-gradient(160deg,#BE185D,#500724)', event: 'Google Solution Challenge', title: 'StudyNest', desc: 'Offline-first study planner for students with weak connectivity.', tags: ['Flutter', 'Firebase'], team: 'Team 2 of 4 · needs backend' },
  { bg: 'linear-gradient(160deg,#0F766E,#042F2E)', event: 'ETHGlobal', title: 'SplitChain', desc: 'Split flat bills on-chain with one shared wallet.', tags: ['Solidity', 'Next.js', 'wagmi'], team: 'Team 1 of 4 · needs Solidity, design' },
  { bg: 'linear-gradient(160deg,#C2410C,#431407)', event: 'MLH Global Hack Week', title: 'FormCheck', desc: 'Accessibility linter that audits web forms as you type.', tags: ['TypeScript', 'Node.js'], team: 'Team 2 of 5 · needs frontend, QA' },
];

const HERO_TABS = ['Developers', 'Hackathons', 'Mentors', 'Projects'];

/* ------------------------------------------------------------------ */
/* Dashboard                                                            */
/* ------------------------------------------------------------------ */
const Dashboard = () => {
  // 'Home' is the landing view that shows the reference design; every other key is an original view.
  const [activeComponent, setActiveComponent] = useState('Home');
  const [heroTab, setHeroTab] = useState('Developers');
  const [following, setFollowing] = useState(
    FEATURED.reduce((acc, f) => ({ ...acc, [f.key]: f.following }), {})
  );

  // Load the design's web fonts once.
  useEffect(() => {
    if (document.querySelector('link[data-dc-fonts]')) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONT_URL;
    link.setAttribute('data-dc-fonts', '');
    document.head.appendChild(link);
  }, []);

// Navigate to one of the original views
const go = (key) => (e) => {
  if (e) e.preventDefault();
  setActiveComponent(key);
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Back button - navigate to Dashboard Home
const handleBack = () => {
  setActiveComponent('Home');
  window.scrollTo({ top: 0, behavior: 'smooth' });
};
// Logout button
const handleLogout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  sessionStorage.clear();
  window.location.href = '/login';
};
  const noop = (e) => e.preventDefault();

  const renderComponent = () => {
    switch (activeComponent) {
      case 'Profile':
        return <ProfileView />;
      case 'Connections':
        return <Connections />;
      case 'ChatRoom':
        return <ChatRoom />;
      case 'ResourceSharing':
        return <ResourceSharing />;
      case 'Events':
        return <EventsList />;
      case 'DiscussionRooms':
        return <DiscussionRooms />;
      case 'Insights':
        return <InsightsAndBlog />;
      case 'TeamGroups':
        return <TeamGroups />;
      case 'Home':
        return null;
      default:
        return <Profile />;
    }
  };

  const NAV = [
    { label: 'Home', to: 'Home' },
    { label: 'Events', to: 'Events' },
    { label: 'Developers', to: 'Connections' },
    { label: 'Teach & Learn', to: 'DiscussionRooms' },
  ];

  /* ---------------- Home sections (reference design) ---------------- */
  const home = (
    <>
      {/* Hero */}
      <div className="wrap" style={{ marginTop: 4 }}>
        <div
          className="hero-box"
          style={{
            position: 'relative', overflow: 'hidden', isolation: 'isolate', borderRadius: 28,
            padding: '96px 32px 64px', textAlign: 'center', color: '#fff',
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px)',
            backgroundSize: '48px 48px', backgroundColor: 'transparent',
          }}
        >
          <HeroBackdrop />
          <p className="eyebrow" style={{ color: '#53622B' }}>Where developers find their people</p>
          <h1 className="hero-h1" style={{ font: "700 64px/1.05 'Fraunces',Georgia,serif", marginTop: 18, color: '#14b0a0' }}>
            Your next project,<br />just a teammate away.
          </h1>
          <p style={{ color: '#B6BDCB', fontSize: 18, lineHeight: 1.5, margin: '20px auto 0', maxWidth: 560 }}>
            Find collaborators, join hackathons, and learn from developers who have shipped what you want to build.
          </p>

          

          

          <div style={{ display: 'flex', gap: 28, justifyContent: 'center', marginTop: 24, color: '#B6BDCB', fontSize: 14, flexWrap: 'wrap' }}>
            <span>Free to join</span><span>Verified GitHub profiles</span><span>Remote-friendly teams</span>
          </div>
        </div>

        {/* Quick links */}
        <div style={{ display: 'flex', justifyContent: 'space-around', gap: 24, padding: '36px 0 0', flexWrap: 'wrap' }}>
          {QUICK_LINKS.map((q) => (
            <a key={q.label} className="ql" href="#" onClick={go(q.to)}>
              <i>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0B1220" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  {q.extra}{q.path}
                </svg>
              </i>
              {q.label}
            </a>
          ))}
        </div>
      </div>

      {/* Featured developers */}
      <div className="wrap sec">
        <div className="head">
         <div className="w-full flex flex-col items-center justify-center text-center">
        <p className="eyebrow">Featured developers</p>
        <p className="sub">
         Tile colour shows primary role: orange frontend, teal backend,
         indigo ML, pink mobile, green DevOps.
        </p>
        </div>
          <a className="btn" href="#" onClick={go('Connections')}>Browse all developers</a>
        </div>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))' }}>
          {FEATURED.map((f) => (
            <div className="pc" key={f.key}>
              <div className={`tile${f.lg ? ' lg' : ''}`} style={{ background: f.bg, height: 430 }}>
                <span className="tl">Score {f.score}</span>
                <button
                  type="button"
                  className="btn tr"
                  onClick={() => setFollowing((s) => ({ ...s, [f.key]: !s[f.key] }))}
                >
                  {following[f.key] ? 'Following' : 'Follow'}
                </button>
                <TileAv id={f.av} size={f.avSize} top={f.avTop} label={`${f.av.slice(2)} avatar`} />
                <h3>{f.name}</h3>
                <p className="role">{f.role}</p>
                {f.bio && <p className="role" style={{ maxWidth: 380, fontSize: 16, color: '#fff' }}>{f.bio}</p>}
                <div className="tg">{f.tags.map((t) => <span key={t}>{t}</span>)}</div>
              </div>
              
            </div>
          ))}
        </div>
      </div>

      
{/* Trending hackathons */}
<div className="wrap sec">
  <div style={{
    background: '#ECE7DC',
    borderRadius: 28,
    padding: '56px 0 40px 40px',
    overflow: 'hidden'
  }}>
    <div className="head" style={{ paddingRight: 40 }}>
      <div className="w-full flex flex-col items-center text-center">
  <p className="eyebrow text-center">Trending hackathons</p>
  <h2 className="h2 text-center">Teams still looking for a member</h2>
  <p className="sub text-center">
    Explore upcoming hackathons and find your next teammates.
  </p>
</div>

      <a
        className="btn"
        href="#"
        onClick={go('Events')}
        style={{ background: '#fff' }}
      >
        See all events
      </a>
    </div>

    <div className="hs">
      {events.map((event) => (
        <div className="pc" key={event.name}>

          {/* Event image tile */}
          <div
            className="tile"
            style={{
              height: 340,
              position: 'relative',
              overflow: 'hidden',
              backgroundImage: `url(${event.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              color: '#fff',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              padding: 24
            }}
          >
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(11,18,32,.95), rgba(11,18,32,.1))'
            }} />

            {/* <span className="tl" style={{
              position: 'relative',
              background: '#fff',
              color: '#0B1220',
              width: 'fit-content'
            }}>
              {event.eventType}
            </span> */}

            <h3 style={{ position: 'relative' }}>
              {event.name}
            </h3>

            <p className="role" style={{ position: 'relative' }}>
              {event.date} · {event.location}
            </p>

            <p style={{
              position: 'relative',
              fontSize: 13,
              color: 'rgba(255,255,255,.8)'
            }}>
              {event.organizer}
            </p>
          </div>

          {/* Event caption */}
          <div className="cap ">
            <span>{event.description}</span>
          </div>

          {/* Action */}
          <a
            className="btn pri"
            href={event.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            Register Now →
          </a>

        </div>
      ))}

      <div style={{ flex: '0 0 24px' }} />
    </div>
  </div>
</div>


      {/* Learn & teach */}
      <div className="wrap sec">
        <div className="head">
         <div className="w-full flex flex-col items-center text-center">
  <p className="eyebrow text-center">Learn &amp; teach</p>
  <h2 className="h2 text-center">Give a hand. Get unstuck.</h2>
  <p className="sub text-center">
    Mentors with open slots, and developers who are stuck on something specific.
  </p>
</div>
          <a className="btn" href="#" onClick={go('DiscussionRooms')}>Explore Teach &amp; Learn</a>
        </div>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(min(340px,100%),1fr))' }}>
          <div className="card">
            <span className="tag" style={{ alignSelf: 'flex-start', background: '#FBDDCB' }}>Offering mentorship</span>
            <div className="row">
              <Av id="avRN" size={48} label="RN avatar" />
              <div>
                <p className="name">Rohan Nair</p>
                <p className="muted">Backend engineer · 8 years · Java, Go</p>
              </div>
            </div>
            <p className="q">Weekly 45-minute sessions on API design and system design for juniors preparing for their first team role. 4 slots open.</p>
            <div className="tags"><span className="tag">System design</span><span className="tag">Java</span><span className="tag">Go</span></div>
            <div className="foot">
              <span className="muted">Sat and Sun slots</span>
              <a className="btn pri" href="#" onClick={go('DiscussionRooms')} style={{ minHeight: 40 }}>Request session</a>
            </div>
          </div>
          <div className="card">
            <span className="tag" style={{ alignSelf: 'flex-start', background: '#E4E1F5' }}>Seeking help</span>
            <div className="row">
              <Av id="avLT" size={48} label="LT avatar" />
              <div>
                <p className="name">Lena Torres</p>
                <p className="muted">Final-year student · capstone project</p>
              </div>
            </div>
            <p className="q">My React list of 12 items re-renders 40 times on every keystroke. I need a 30-minute walkthrough of the Profiler.</p>
            <div className="tags"><span className="tag">React</span><span className="tag">Profiler</span></div>
            <div className="foot">
              <span className="muted">Needed this week</span>
              <a className="btn" href="#" onClick={go('DiscussionRooms')} style={{ minHeight: 40 }}>Offer help</a>
            </div>
          </div>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="wrap sec">
        <div className="head">
          <div className="w-full flex flex-col items-center text-center">
  <p className="eyebrow text-center">Community leaderboard</p>
  <h2 className="h2 text-center">Top contributors this month</h2>
  <p className="sub text-center">
    Ranked by helpful answers and peer reviews.
  </p>
</div>
          <a className="btn" href="#" onClick={go('Insights')}>View full leaderboard</a>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(320px,100%),1fr))', gap: 32, alignItems: 'end' }}>
          <div className="pod">
            {[
              { av: 'avRN', size: 72, name: 'Rohan Nair', n: '187 answers', h: 130, bg: '#0B1220', rank: 2 },
              { av: 'avAR', size: 88, name: 'Aanya Rao', n: '214 answers', h: 190, bg: '#C2410C', rank: 1 },
              { av: 'avSM', size: 72, name: 'Sara Mehta', n: '162 answers', h: 100, bg: '#6B6455', rank: 3 },
            ].map((p) => (
              <div key={p.av} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <Av id={p.av} size={p.size} label={`${p.av.slice(2)} avatar`} />
                <p className="name" style={{ fontSize: 17 }}>{p.name}</p>
                <p className="muted" style={{ marginBottom: 6 }}>{p.n}</p>
                <div className="bar" style={{ height: p.h, background: p.bg, width: '100%' }}>{p.rank}</div>
              </div>
            ))}
          </div>
          <div style={{ background: '#fff', border: '1px solid #DDD6C8', borderRadius: 16, overflow: 'hidden' }}>
            {[
              { rank: 4, av: 'avDK', name: 'Daniel Kim', meta: '149 answers · 4.8 avg', score: '4.8' },
              { rank: 5, av: 'avPJ', name: 'Priya Joshi', meta: '133 answers · 4.7 avg', score: '4.7' },
            ].map((r) => (
              <div className="lbr" key={r.rank}>
                <span className="name" style={{ color: '#C2410C' }}>{r.rank}</span>
                <div className="row">
                  <Av id={r.av} size={40} label={`${r.av.slice(2)} avatar`} />
                  <div>
                    <p className="name" style={{ fontSize: 16 }}>{r.name}</p>
                    <p className="muted">{r.meta}</p>
                  </div>
                </div>
                <span className="score">{r.score}</span>
              </div>
            ))}
            <div className="lbr" style={{ background: '#FBDDCB', gridTemplateColumns: '1fr auto' }}>
              <span className="muted" style={{ color: '#6B2105', fontWeight: 600 }}>Answer 3 questions to enter the top 10</span>
              <a className="btn pri" href="#" onClick={go('DiscussionRooms')} style={{ minHeight: 40 }}>Start helping</a>
            </div>
          </div>
        </div>
      </div>

      {/* Community stories */}
      <div className="wrap sec">
        <div className="head">
          <div className="w-full flex flex-col items-center text-center">
  <p className="eyebrow text-center">Community stories</p>
  <h2 className="h2 text-center">How developers build together</h2>
</div>
        </div>
        <div
  style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit,minmax(min(320px,100%),1fr))',
    gap: 20
  }}
>
  {/* Featured testimonial */}
  

  {/* Second testimonial */}
  <div
    className="card"
    style={{
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      cursor: 'pointer'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'scale(1.025)';
      e.currentTarget.style.boxShadow = '0 16px 35px rgba(0,0,0,0.15)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'scale(1)';
      e.currentTarget.style.boxShadow = 'none';
    }}
  >
    <p className="q">
      “A mentor reviewed my pull request line by line. I learned more in one hour than in a month alone.”
    </p>

    <div className="row" style={{ marginTop: 'auto' }}>
      <Av id="avLT" size={48} label="LT avatar" />
      <div>
        <p className="name" style={{ fontSize: 16 }}>Lena Torres</p>
        <p className="muted">Student developer</p>
      </div>
    </div>
  </div>

  {/* Third testimonial */}
  <div
    className="card"
    style={{
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      cursor: 'pointer'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'scale(1.025)';
      e.currentTarget.style.boxShadow = '0 16px 35px rgba(0,0,0,0.15)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'scale(1)';
      e.currentTarget.style.boxShadow = 'none';
    }}
  >
    <p className="q">
      “Teaching here made me a better engineer. Explaining a problem out loud is the best debugger.”
    </p>

    <div className="row" style={{ marginTop: 'auto' }}>
      <Av id="avRN" size={48} label="RN avatar" />
      <div>
        <p className="name" style={{ fontSize: 16 }}>Rohan Nair</p>
        <p className="muted">Mentor</p>
      </div>
    </div>
  </div>
</div>
      </div>

      {/* CTA */}
      <div className="wrap sec">
        <div
          style={{
            position: 'relative', overflow: 'hidden', isolation: 'isolate', borderRadius: 28, padding: '80px 32px',
            textAlign: 'center', color: '#fff', backgroundColor: 'transparent',
            backgroundImage: 'radial-gradient(circle at 50% 120%,#3B63FF,#2443C7 55%,#14267A)',
            backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat',
            fontFamily: "'Inter',system-ui,sans-serif", backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
          }}
        >
          <CtaBackdrop />
          <h2
            className="cta-h2"
            style={{ font: "700 48px/1.1 'Fraunces',Georgia,serif", maxWidth: 720, margin: '0 auto', backdropFilter: 'blur(4px)', WebkitBackdropFilter: 'blur(4px)' }}
          >
            Your next great project starts with a teammate.
          </h2>
          <p style={{ color: '#DCE3FF', fontSize: 18, marginTop: 16 }}>Create a free account and find your people today.</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 32, flexWrap: 'wrap' }}>
            <a className="btn lime" href="#" onClick={go('TeamGroups')} style={{ boxShadow: '0px 2px 8px 0px #00000033', borderColor: '#CAF169', backgroundColor: '#B1F169' }}>
              Create teams
            </a>
            {/* <a className="btn" href="#" onClick={go('Profile')} style={{ borderColor: '#fff', color: '#fff' }}>Login</a> */}
          </div>
        </div>
      </div>
    </>
  );

  /* ---------------------------- Layout ------------------------------ */
  return (
    <div className="dc">
      <style>{css}</style>
      <Symbols />

      {/* Top navigation */}
      
{/* Top navigation */}
<div className="nav" style={{ background: '#F4F1EA' }}>
  <div
    className="wrap"
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      minHeight: 76,
      gap: 24,
      flexWrap: 'wrap',
    }}
  >
    {/* Logo */}
    <a
      href="#"
      onClick={go('Home')}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        font: "700 22px 'Fraunces',Georgia,serif",
      }}
    >
      <svg width="32" height="32" viewBox="0 0 32 32">
        <rect width="32" height="32" rx="9" fill="#0B1220" />
        <path
          d="M13 10l-6 6 6 6M19 10l6 6-6 6"
          stroke="#C8F169"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      DEVconnect
    </a>

    {/* Navigation links */}
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
      {NAV.map((n) => (
        <a
          key={n.label}
          className={`l${activeComponent === n.to ? ' on' : ''}`}
          href="#"
          onClick={go(n.to)}
        >
          {n.label}
        </a>
      ))}
    </div>

    {/* Back, Profile and Logout */}
    <div
      style={{
        display: 'flex',
        gap: 10,
        alignItems: 'center',
        flexWrap: 'wrap',
      }}
    >
      {/* Back button */}
      <button
        type="button"
        onClick={handleBack}
        className="btn"
        style={{
          minHeight: 42,
          padding: '0 16px',
          background: '#fff',
          display: 'flex',
          alignItems: 'center',
          gap: 7,
        }}
      >
        <span style={{ fontSize: 18 }}>←</span>
        Back
      </button>

      {/* Profile button */}
      <button
        type="button"
        onClick={go('Profile')}
        aria-label="Profile"
        style={{
          width: 44,
          height: 44,
          borderRadius: '50%',
          background: '#0B1220',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: 'none',
          cursor: 'pointer',
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#fff"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7" />
        </svg>
      </button>

      {/* Logout button */}
      <button
        type="button"
        onClick={handleLogout}
        className="btn pri"
        style={{
          minHeight: 42,
          padding: '0 18px',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <span>↪</span>
        Logout
      </button>
    </div>
  </div>
</div>

      {/* Body */}
      {activeComponent === 'Home' ? (
        home
      ) : (
        <div className="wrap" style={{ marginTop: 4 }}>
          <div style={{ background: '#fff', border: '1px solid #DDD6C8', borderRadius: 24, padding: 24, minWidth: 0, overflowX: 'auto' }}>
            {renderComponent()}
          </div>
        </div>
      )}

      {/* Footer */}
      <div style={{ background: '#0B1220', color: '#fff', marginTop: 88, padding: '64px 0 32px' }}>
        <div className="wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 48, flexWrap: 'wrap' }}>
            <div style={{ maxWidth: 320 }}>
              <p style={{ font: "70px 'Fraunces',Georgia,serif", width: 1120, maxWidth: '100%', fontSize: 'min(70px, 14vw)' }}>DEVconnect</p>
              <p style={{ color: '#B6BDCB', fontSize: 15, lineHeight: 1.5, marginTop: 12 }}>
                A community where developers find teammates, mentors, and momentum.
              </p>
              <div style={{ display: 'flex', gap: 10, marginTop: 20, flexWrap: 'wrap' }}>
                <Social id="sgh" label="GitHub" onClick={noop} />
                <Social id="sin" label="LinkedIn" onClick={noop} />
                <Social id="sx" label="X" onClick={noop} />
                <Social id="syt" label="YouTube" onClick={noop} />
                <Social id="sdc" label="Discord" onClick={noop} />
              </div>
            </div>
            <div className="fl" style={{ display: 'flex', gap: 64, flexWrap: 'wrap' }}>
              <div>
                <p style={{ fontWeight: 600, marginBottom: 8 }}>Company</p>
                <a href="#" onClick={noop}>About</a>
                <a href="#" onClick={noop}>FAQs</a>
                <a href="#" onClick={noop}>Contact</a>
              </div>
              <div>
                <p style={{ fontWeight: 600, marginBottom: 8 }}>Community</p>
                <a href="#" onClick={noop}>GitHub</a>
                <a href="#" onClick={go('Events')}>Events</a>
                <a href="#" onClick={go('DiscussionRooms')}>Teach &amp; Learn</a>
              </div>
              <div>
                <p style={{ fontWeight: 600, marginBottom: 8 }}>Legal</p>
                <a href="#" onClick={noop}>Terms</a>
                <a href="#" onClick={noop}>Privacy</a>
              </div>
            </div>
          </div>
          <p style={{ color: '#B6BDCB', fontSize: 14, marginTop: 48, paddingTop: 24, borderTop: '1px solid #1B2436' }}>
            © 2026 DEVconnect. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
