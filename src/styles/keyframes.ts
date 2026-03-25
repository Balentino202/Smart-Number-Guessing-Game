export const KEYFRAMES = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Share+Tech+Mono&display=swap');
*,:before,*:after{box-sizing:border-box;margin:0;padding:0}
::-webkit-scrollbar{width:3px}
::-webkit-scrollbar-track{background:#0c1a2e}
::-webkit-scrollbar-thumb{background:#2a4a7a;border-radius:2px}
@keyframes markIn{0%{transform:scale(0) rotate(-15deg);opacity:0}65%{transform:scale(1.2) rotate(4deg);opacity:1}100%{transform:scale(1) rotate(0deg);opacity:1}}
@keyframes winPulse{0%,100%{opacity:1}50%{opacity:0.4}}
@keyframes titleGlitch{0%,88%,100%{transform:none}90%{transform:translate(-3px,0) skew(-0.5deg)}92%{transform:translate(3px,0)}94%{transform:none}}
@keyframes glitchA{0%,88%,100%{opacity:0;transform:none}90%{opacity:0.6;transform:translate(4px,0)}92%{transform:translate(-2px,0)}94%{opacity:0}}
@keyframes glitchB{0%,86%,100%{opacity:0;transform:none}88%{opacity:0.45;transform:translate(-3px,0)}90%{transform:translate(2px,0)}92%{opacity:0}}
@keyframes thinkBar{0%,100%{height:5px;opacity:0.35}50%{height:18px;opacity:1}}
@keyframes scanH{from{transform:translateX(-110%)}to{transform:translateX(110%)}}
@keyframes drawStrike{to{stroke-dashoffset:0}}
@keyframes dashMove{from{stroke-dashoffset:0}to{stroke-dashoffset:-24}}
@keyframes dashMoveR{from{stroke-dashoffset:0}to{stroke-dashoffset:24}}
@keyframes logIn{from{opacity:0;transform:translateX(-10px)}to{opacity:1;transform:none}}
@keyframes scanBar{from{transform:translateX(-110%)}to{transform:translateX(110%)}}
@keyframes borderGlow{0%,100%{opacity:0.55}50%{opacity:1}}
@keyframes crtScroll{from{background-position:0 0}to{background-position:0 200px}}
@keyframes floatUp{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes cellGlow{0%,100%{box-shadow:inset 0 0 18px rgba(0,229,255,0.08)}50%{box-shadow:inset 0 0 32px rgba(0,229,255,0.18)}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
`;