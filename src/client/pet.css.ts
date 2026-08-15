/**
 * The pet's stylesheet, injected by the browser half as one owned <style>
 * tag (cleaned up on plugin unload). Plain kebab-case classes so the PetView
 * component can build dynamic class strings (mode suffixes) without a CSS
 * module map. Theme-aware surfaces ride the --dsw-alias-* tokens.
 *
 * @module @deepseek-ai/dsh-client-ui-pet/pet.css
 */
export const PET_CSS = `
.dpet {
  position: fixed;
  width: 180px;
  height: 170px;
  z-index: 2147483000;
  pointer-events: auto;
  user-select: none;
  -webkit-user-select: none;
  touch-action: none;
  cursor: grab;
  font-family: inherit;
}
.dpet--dragging { cursor: grabbing; }
.dpet * { pointer-events: none; }

.dpet-cat {
  position: absolute;
  left: 0; top: 0;
  width: 180px; height: 160px;
  animation: dpet-idle 3.2s ease-in-out infinite;
  transform-origin: 50% 100%;
}
.dpet-move, .dpet-stretch {
  position: absolute;
  left: 0; top: 0;
  width: 180px; height: 160px;
}
.dpet--land .dpet-move {
  animation: dpet-land 0.45s ease-out;
}
.dpet-stretch {
  animation: dpet-stretch 16s ease-in-out infinite;
  transform-origin: 50% 100%;
}
.dpet--thinking .dpet-stretch, .dpet--working .dpet-stretch { animation-play-state: paused; }

.dpet-shadow {
  position: absolute;
  left: 50%; bottom: 4px;
  width: 86px; height: 12px;
  transform: translateX(-50%);
  background: radial-gradient(ellipse at center, rgba(90, 45, 20, 0.28) 0%, rgba(90, 45, 20, 0) 70%);
  animation: dpet-shadow 3.2s ease-in-out infinite;
}

.dpet-tail {
  position: absolute;
  right: 30px; top: 70px;
  width: 20px; height: 54px;
  transform-origin: 50% 100%;
  background: linear-gradient(to top, #e9a058 0%, #f7c78c 100%);
  border-radius: 12px 12px 8px 8px;
  animation: dpet-tail 2.6s ease-in-out infinite;
  z-index: 1;
}
.dpet:hover .dpet-tail { animation-duration: 1.1s; }
.dpet--working .dpet-tail { animation-duration: 0.45s; }

.dpet-body {
  position: absolute;
  left: 50%; top: 74px;
  width: 72px; height: 68px;
  margin-left: -36px;
  background: linear-gradient(180deg, #fbd28f 0%, #f2a75e 100%);
  border-radius: 46% 46% 42% 42% / 40% 40% 54% 54%;
  overflow: hidden;
  z-index: 2;
}
.dpet-stripe {
  position: absolute;
  top: 10px;
  width: 8px; height: 24px;
  background: rgba(214, 126, 54, 0.5);
  border-radius: 5px;
}
.dpet-stripe:nth-child(1) { left: 20%; transform: rotate(-4deg); }
.dpet-stripe:nth-child(2) { left: 46%; }
.dpet-stripe:nth-child(3) { left: 72%; transform: rotate(4deg); }
.dpet-belly {
  position: absolute;
  left: 50%; bottom: -8px;
  width: 48px; height: 40px;
  margin-left: -24px;
  background: #ffefd6;
  border-radius: 50% 50% 46% 46%;
  z-index: 1;
}

.dpet-paws {
  position: absolute;
  left: 50%; bottom: 12px;
  width: 52px; height: 16px;
  margin-left: -26px;
  z-index: 4;
  animation: dpet-paws-up 16s ease-in-out infinite;
}
.dpet-paw {
  position: absolute;
  bottom: 0;
  width: 21px; height: 14px;
  background: radial-gradient(ellipse at 50% 30%, #fff6e6 0%, #ffe7c2 60%, #f7cf9c 100%);
  border-radius: 50% 50% 44% 44%;
}
.dpet-paw::after {
  content: '';
  position: absolute;
  left: 50%; bottom: 2px;
  width: 3px; height: 3px;
  margin-left: -1.5px;
  background: rgba(190, 130, 80, 0.4);
  border-radius: 50%;
  box-shadow: -5px 0 0 rgba(190, 130, 80, 0.4), 5px 0 0 rgba(190, 130, 80, 0.4);
}
.dpet-paw--l { left: 0; }
.dpet-paw--r { right: 0; }

.dpet-head {
  position: absolute;
  left: 50%; top: 22px;
  width: 70px; height: 62px;
  margin-left: -35px;
  background: linear-gradient(180deg, #fcd795 0%, #f5b06b 100%);
  border-radius: 50%;
  z-index: 3;
}
.dpet--thinking .dpet-head { animation: dpet-head-tilt 3s ease-in-out infinite; }
.dpet-ear {
  position: absolute;
  top: -8px;
  width: 26px; height: 28px;
  background: linear-gradient(180deg, #f8cf96 0%, #f2a75e 62%, #e8944d 100%);
  clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
}
.dpet-ear::before {
  content: '';
  position: absolute;
  left: 50%; bottom: 3px;
  width: 15px; height: 16px;
  transform: translateX(-50%);
  background: linear-gradient(180deg, #fad3dd 0%, #f7c6d4 100%);
  clip-path: polygon(50% 0%, 10% 100%, 90% 100%);
}
.dpet-ear--l { left: 1px; transform-origin: 100% 100%; animation: dpet-ear-twitch 9s ease-in-out infinite; }
.dpet-ear--r { right: 1px; transform-origin: 0% 100%; }
.dpet--error .dpet-ear--l { animation: none; transform: rotate(14deg); }
.dpet--error .dpet-ear--r { transform: rotate(-14deg); }
.dpet-headstripe {
  position: absolute;
  left: 50%; top: 2px;
  width: 7px; height: 12px;
  margin-left: -3.5px;
  background: rgba(214, 126, 54, 0.55);
  border-radius: 0 0 5px 5px;
}
.dpet-eye {
  position: absolute;
  top: 26px;
  width: 11px; height: 13px;
  background: #fff;
  border-radius: 50%;
  animation: dpet-blink 4.8s infinite;
  transform-origin: 50% 100%;
}
.dpet-eye--l { left: 16px; }
.dpet-eye--r { right: 16px; animation-delay: 0.12s; }
.dpet--error .dpet-eye { animation: none; transform: scaleY(0.35); }
.dpet-pupil {
  position: absolute;
  left: 50%; bottom: 0;
  width: 7px; height: 8px;
  margin-left: -3.5px;
  background: #4a3326;
  border-radius: 50%;
  transition: transform 0.18s ease;
}
.dpet:hover .dpet-pupil { transform: scale(1.35); }
.dpet--thinking .dpet-pupil { transform: translateY(-3px) scale(1.2); }
.dpet-pupil::after {
  content: '';
  position: absolute;
  right: 0.5px; top: 0.5px;
  width: 2.5px; height: 2.5px;
  background: #fff;
  border-radius: 50%;
}
.dpet-nose {
  position: absolute;
  left: 50%; top: 38px;
  width: 9px; height: 6px;
  margin-left: -4.5px;
  background: #f2918f;
  clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
}
.dpet-mouthline {
  position: absolute;
  left: 50%; top: 43px;
  width: 2px; height: 4px;
  margin-left: -1px;
  background: #a9644a;
}
.dpet-mouth {
  position: absolute;
  left: 50%; top: 44px;
  width: 16px; height: 9px;
  margin-left: -8px;
  border-bottom: 1.6px solid #a9644a;
  border-radius: 0 0 50% 50%;
}
.dpet--error .dpet-mouth {
  border-bottom: none;
  border-top: 1.6px solid #a9644a;
  border-radius: 50% 50% 0 0;
}
.dpet-blush {
  position: absolute;
  top: 34px;
  width: 15px; height: 8px;
  background: rgba(255, 145, 145, 0.4);
  border-radius: 50%;
}
.dpet-blush--l { left: 4px; }
.dpet-blush--r { right: 4px; }
.dpet-whiskers {
  position: absolute;
  top: 30px;
  width: 26px; height: 12px;
  background: repeating-linear-gradient(to bottom, rgba(122, 84, 60, 0.55) 0 1.5px, transparent 1.5px 4.5px);
}
.dpet-whiskers--l { left: -18px; transform: rotate(-8deg); }
.dpet-whiskers--r { right: -18px; transform: rotate(8deg); }

.dpet-sleep {
  position: absolute;
  left: 0; top: 0;
  width: 70px; height: 62px;
  z-index: 5;
  opacity: 0;
  animation: dpet-sleep 26s linear infinite;
  pointer-events: none;
}
/* Idle: the cat stays standing, eyes closed, sleep face (bubbles above). */
.dpet--idle .dpet-sleep { opacity: 1; animation: none; }
.dpet--idle .dpet-zzz { display: none; }
.dpet--thinking .dpet-sleep, .dpet--working .dpet-sleep, .dpet--error .dpet-sleep {
  opacity: 0;
  animation: none;
}
.dpet-sleep-eye {
  position: absolute;
  top: 26px;
  width: 12px; height: 7px;
  border-top: 2px solid #5a4030;
  border-radius: 50%;
}
.dpet-sleep-eye--l { left: 16px; }
.dpet-sleep-eye--r { right: 16px; }
.dpet-zzz {
  position: absolute;
  right: 0; top: -6px;
  font-size: 13px;
  font-weight: 700;
  color: #8f6f8f;
  letter-spacing: -1px;
  animation: dpet-zzz 1.6s ease-in-out infinite;
}

.dpet-think {
  position: absolute;
  right: -6px; top: -6px;
  max-width: 170px;
  padding: 7px 11px;
  background: var(--dsw-alias-bg-overlay, #ffffff);
  color: var(--dsw-alias-label-secondary, #666666);
  font-size: 12.5px;
  line-height: 1.35;
  border-radius: 13px 13px 4px 13px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.18);
  white-space: nowrap;
  z-index: 20;
  pointer-events: none;
  animation: dpet-think-in 0.25s ease-out;
}
.dpet-think::after {
  content: '';
  position: absolute;
  left: 14px; bottom: -7px;
  width: 12px; height: 12px;
  background: inherit;
  border-radius: 0 0 4px 0;
  transform: rotate(45deg);
  box-shadow: -3px 3px 6px rgba(0, 0, 0, 0.08);
}
.dpet-dot {
  display: inline-block;
  animation: dpet-dots 1.2s ease-in-out infinite;
}
.dpet-sweat {
  position: absolute;
  right: 12px; top: 6px;
  width: 9px; height: 13px;
  background: #a8dcf7;
  border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
  transform: rotate(45deg);
  display: none;
  z-index: 21;
  pointer-events: none;
}
.dpet--working .dpet-sweat { display: block; animation: dpet-sweat 1.6s ease-in-out infinite; }

.dpet-bubble {
  position: absolute;
  right: -6px; top: -6px;
  max-width: 210px;
  padding: 7px 11px;
  background: var(--dsw-alias-bg-overlay, #ffffff);
  color: var(--dsw-alias-label-primary, #333333);
  font-size: 12.5px;
  line-height: 1.35;
  border-radius: 13px 13px 13px 4px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.18);
  white-space: nowrap;
  z-index: 20;
  animation: dpet-bubble 3.4s ease forwards;
  pointer-events: none;
}
.dpet-bubble::after {
  content: '';
  position: absolute;
  left: 14px; bottom: -7px;
  width: 12px; height: 12px;
  background: inherit;
  border-radius: 0 0 4px 0;
  transform: rotate(45deg);
  box-shadow: 3px 3px 6px rgba(0, 0, 0, 0.08);
}
.dpet-bubble--below { top: 24px; }
.dpet-heart {
  position: absolute;
  top: 34px;
  width: 15px; height: 15px;
  background: #ff7b9c;
  clip-path: polygon(50% 30%, 61% 19%, 75% 19%, 88% 32%, 88% 46%, 50% 84%, 12% 46%, 12% 32%, 25% 19%, 39% 19%);
  animation: dpet-heart 1.5s ease-out forwards;
  z-index: 15;
  pointer-events: none;
}

@keyframes dpet-idle {
  0%, 100% { transform: translateY(0) scale(1, 1); }
  50% { transform: translateY(-6px) scale(1.02, 0.98); }
}
@keyframes dpet-shadow {
  0%, 100% { transform: translateX(-50%) scale(1); opacity: 1; }
  50% { transform: translateX(-50%) scale(0.86); opacity: 0.65; }
}
@keyframes dpet-tail {
  0%, 100% { transform: rotate(20deg); }
  50% { transform: rotate(40deg); }
}
@keyframes dpet-blink {
  0%, 90%, 100% { transform: scaleY(1); }
  93%, 96% { transform: scaleY(0.08); }
}
@keyframes dpet-ear-twitch {
  0%, 96%, 100% { transform: rotate(0deg); }
  96.6% { transform: rotate(-12deg); }
  97.4% { transform: rotate(0deg); }
  98% { transform: rotate(-7deg); }
  99% { transform: rotate(0deg); }
}
@keyframes dpet-stretch {
  0%, 91% { transform: translateY(0) scale(1, 1); }
  93% { transform: translateY(-14px) scale(0.95, 1.18); }
  95.5% { transform: translateY(1px) scale(1.06, 0.94); }
  97.5%, 100% { transform: translateY(0) scale(1, 1); }
}
@keyframes dpet-paws-up {
  0%, 91% { transform: translateY(0); }
  93% { transform: translateY(-11px); }
  95.5% { transform: translateY(2px); }
  97.5%, 100% { transform: translateY(0); }
}
@keyframes dpet-sleep {
  0%, 40% { opacity: 0; }
  46%, 82% { opacity: 1; }
  90%, 100% { opacity: 0; }
}
@keyframes dpet-zzz {
  0% { transform: translateY(2px) scale(0.85); opacity: 0.4; }
  50% { transform: translateY(-5px) scale(1.1); opacity: 1; }
  100% { transform: translateY(-9px) scale(0.95); opacity: 0.2; }
}
@keyframes dpet-bubble {
  0% { opacity: 0; transform: translateY(8px) scale(0.7); }
  7% { opacity: 1; transform: translateY(0) scale(1.04); }
  11% { transform: translateY(0) scale(1); }
  84% { opacity: 1; transform: translateY(0) scale(1); }
  100% { opacity: 0; transform: translateY(-8px) scale(0.94); }
}
@keyframes dpet-heart {
  0% { opacity: 0; transform: translateY(6px) scale(0.4) rotate(-8deg); }
  22% { opacity: 1; transform: translateY(-4px) scale(1.15) rotate(3deg); }
  100% { opacity: 0; transform: translateY(-52px) scale(0.85) rotate(10deg); }
}
@keyframes dpet-land {
  0% { transform: translateY(0) scale(1.08, 0.88); }
  55% { transform: translateY(0) scale(0.94, 1.08); }
  100% { transform: translateY(0) scale(1, 1); }
}
@keyframes dpet-head-tilt {
  0%, 100% { transform: rotate(0deg); }
  50% { transform: rotate(-4deg); }
}
@keyframes dpet-dots {
  0%, 100% { opacity: 0.35; }
  50% { opacity: 1; }
}
@keyframes dpet-think-in {
  from { opacity: 0; transform: translateY(4px) scale(0.92); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes dpet-sweat {
  0% { transform: rotate(45deg) translateY(2px); opacity: 0.7; }
  50% { transform: rotate(45deg) translateY(-2px); opacity: 1; }
  100% { transform: rotate(45deg) translateY(2px); opacity: 0.7; }
}

/* ── idle: belly-up napping, blowing bubbles ────────────────── */
.dpet-sleepy {
  position: absolute;
  left: 0; top: 0;
  width: 180px; height: 160px;
  display: none;
  z-index: 3;
}

.dpet-sleepy-shadow {
  position: absolute;
  left: 32px; top: 148px;
  width: 116px; height: 10px;
  background: radial-gradient(ellipse at center, rgba(90, 45, 20, 0.26) 0%, rgba(90, 45, 20, 0) 70%);
  animation: dpet-sleepy-shadow 3.2s ease-in-out infinite;
}
.dpet-sleepy-torso {
  position: absolute;
  left: 0; top: 0;
  width: 180px; height: 160px;
  transform-origin: 50% 88%;
  animation: dpet-sleepy-breathe 3.2s ease-in-out infinite;
}
.dpet-sleepy-body {
  position: absolute;
  left: 34px; top: 64px;
  width: 112px; height: 86px;
  background: linear-gradient(180deg, #fbd28f 0%, #f2a75e 100%);
  border-radius: 46% 46% 50% 50% / 58% 58% 42% 42%;
  box-shadow: inset 0 -6px 12px rgba(214, 126, 54, 0.25), inset 0 5px 10px rgba(255, 245, 224, 0.55);
  z-index: 2;
}
.dpet-sleepy-belly {
  position: absolute;
  left: 50%; top: 27px;
  width: 46px; height: 34px;
  margin-left: -23px;
  background: radial-gradient(ellipse at 50% 35%, #fff8e8 0%, #ffefd6 70%);
  border-radius: 50% 50% 46% 46%;
  box-shadow: inset 0 -5px 10px rgba(233, 205, 170, 0.55);
  z-index: 2;
}
.dpet-sleepy-stripe {
  position: absolute;
  top: 16px;
  width: 7px; height: 24px;
  background: rgba(214, 126, 54, 0.5);
  border-radius: 4px;
  z-index: 1;
}
.dpet-sleepy-stripe:nth-child(2) { left: 7%; transform: rotate(12deg); }
.dpet-sleepy-stripe:nth-child(3) { left: 21%; transform: rotate(6deg); }
.dpet-sleepy-stripe:nth-child(4) { left: 72%; transform: rotate(-6deg); }
.dpet-sleepy-stripe:nth-child(5) { left: 86%; transform: rotate(-12deg); }
.dpet-sleepy-pillow {
  position: absolute;
  left: 52px; top: 60px;
  width: 76px; height: 22px;
  background: linear-gradient(180deg, #fffdf7 0%, #fdf1e0 100%);
  border-radius: 11px;
  box-shadow: 0 3px 6px rgba(90, 45, 20, 0.18), inset 0 1px 2px rgba(255, 255, 255, 0.9);
  z-index: 3;
}
.dpet-sleepy-pillow::before {
  content: '';
  position: absolute;
  left: 8px; right: 8px; top: 50%;
  border-top: 1px dashed rgba(210, 160, 120, 0.6);
}
.dpet-sleepy-tail {
  position: absolute;
  right: 22px; top: 100px;
  width: 20px; height: 50px;
  background: linear-gradient(to top, #e9a058 0%, #f7c78c 100%);
  border-radius: 12px 12px 8px 8px;
  transform: rotate(12deg);
  z-index: 1;
}
.dpet-sleepy-head {
  position: absolute;
  left: 56px; top: 14px;
  width: 62px; height: 56px;
  background: linear-gradient(180deg, #fcd795 0%, #f5b06b 100%);
  border-radius: 50%;
  box-shadow: inset 0 -4px 8px rgba(214, 126, 54, 0.25), inset 0 3px 6px rgba(255, 245, 224, 0.5);
  transform: rotate(-8deg);
  z-index: 3;
}
.dpet-sleepy-headstripe {
  position: absolute;
  left: 50%; top: 0;
  width: 6px; height: 11px;
  margin-left: -3px;
  background: rgba(214, 126, 54, 0.55);
  border-radius: 0 0 4px 4px;
}
.dpet-sleepy-ear {
  position: absolute;
  top: -6px;
  width: 22px; height: 24px;
  background: linear-gradient(180deg, #f2a75e 0%, #e8944d 100%);
  clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
}
.dpet-sleepy-ear::before {
  content: '';
  position: absolute;
  left: 50%; bottom: 1px;
  width: 13px; height: 14px;
  transform: translateX(-50%);
  background: #f7c6d4;
  clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
}
.dpet-sleepy-ear--l { left: -5px; transform: rotate(-28deg); }
.dpet-sleepy-ear--r { right: -5px; transform: rotate(28deg); }
.dpet-sleepy-eye {
  position: absolute;
  top: 24px;
  width: 14px; height: 8px;
  border-top: 2.2px solid #5a4030;
  border-radius: 50%;
}
.dpet-sleepy-eye--l { left: 11px; }
.dpet-sleepy-eye--r { right: 11px; }
.dpet-sleepy-blush {
  position: absolute;
  top: 33px;
  width: 13px; height: 7px;
  background: rgba(255, 145, 145, 0.4);
  border-radius: 50%;
}
.dpet-sleepy-blush--l { left: 4px; }
.dpet-sleepy-blush--r { right: 4px; }
.dpet-sleepy-whiskers {
  position: absolute;
  top: 30px;
  width: 24px; height: 10px;
  background: repeating-linear-gradient(to bottom, rgba(122, 84, 60, 0.55) 0 1.5px, transparent 1.5px 4px);
}
.dpet-sleepy-whiskers--l { left: -17px; transform: rotate(-6deg); }
.dpet-sleepy-whiskers--r { right: -17px; transform: rotate(6deg); }
.dpet-sleepy-nose {
  position: absolute;
  left: 50%; top: 32px;
  width: 8px; height: 6px;
  margin-left: -4px;
  background: #f2918f;
  clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
}
.dpet-sleepy-mouthline {
  position: absolute;
  left: 50%; top: 37px;
  width: 1.8px; height: 3.5px;
  margin-left: -0.9px;
  background: #a9644a;
}
.dpet-sleepy-mouth {
  position: absolute;
  left: 50%; top: 38px;
  width: 13px; height: 7px;
  margin-left: -6.5px;
  border-bottom: 1.6px solid #a9644a;
  border-radius: 0 0 50% 50%;
}
.dpet-sleepy-paw {
  position: absolute;
  width: 22px; height: 15px;
  background: radial-gradient(ellipse at 50% 30%, #fff6e6 0%, #ffe7c2 60%, #f7cf9c 100%);
  border-radius: 50% 50% 42% 42%;
  box-shadow: inset 0 -3px 4px rgba(220, 170, 120, 0.4);
  z-index: 3;
}
.dpet-sleepy-paw::after {
  content: '';
  position: absolute;
  left: 50%; bottom: 2px;
  width: 3px; height: 3px;
  margin-left: -1.5px;
  background: rgba(190, 130, 80, 0.4);
  border-radius: 50%;
  box-shadow: -4px 0 0 rgba(190, 130, 80, 0.4), 4px 0 0 rgba(190, 130, 80, 0.4);
}
.dpet-sleepy-paw--fl { left: 40px; top: 60px; transform: rotate(-12deg); }
.dpet-sleepy-paw--fr { left: 118px; top: 60px; transform: rotate(12deg); }
.dpet-sleepy-paw--hl { left: 48px; top: 126px; transform: rotate(10deg); }
.dpet-sleepy-paw--hr { left: 110px; top: 126px; transform: rotate(-10deg); }

.dpet-sleepy-bubble {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.95) 0%, rgba(190, 215, 255, 0.45) 55%, rgba(150, 185, 240, 0.12) 100%);
  border: 1px solid rgba(255, 255, 255, 0.65);
  opacity: 0;
  pointer-events: none;
}
.dpet-sleepy-bubble--1 {
  left: 78px; top: 8px;
  width: 13px; height: 13px;
  animation: dpet-sleepy-bubble 3.6s ease-out infinite;
}
.dpet-sleepy-bubble--2 {
  left: 102px; top: 2px;
  width: 9px; height: 9px;
  animation: dpet-sleepy-bubble 3.6s ease-out infinite 1.2s;
}
.dpet-sleepy-bubble--3 {
  left: 90px; top: -6px;
  width: 6px; height: 6px;
  animation: dpet-sleepy-bubble 3.6s ease-out infinite 2.4s;
}

@keyframes dpet-sleepy-breathe {
  0%, 100% { transform: scale(1, 1) translateY(0); }
  50% { transform: scale(1.015, 0.985) translateY(1px); }
}
@keyframes dpet-sleepy-shadow {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(0.96); opacity: 0.8; }
}
@keyframes dpet-sleepy-bubble {
  0% { transform: translate(0, 6px) scale(0.35); opacity: 0; }
  18% { opacity: 0.85; }
  70% { opacity: 0.5; }
  100% { transform: translate(10px, -56px) scale(1.2); opacity: 0; }
}

/* ── status expressed through motion, no text ─────────── */
.dpet--thinking .dpet-head { animation: dpet-think-look 2.2s ease-in-out infinite; }
.dpet--thinking .dpet-tail { animation-duration: 3.2s; }
.dpet--thinking .dpet-ear--l { animation: dpet-think-ear 3s ease-in-out infinite; }

.dpet--working .dpet-cat { animation: dpet-run-bounce 0.34s linear infinite; }
.dpet--working .dpet-head { animation: dpet-run-head 0.34s ease-in-out infinite; }
.dpet--working .dpet-paws { animation: none; }
.dpet--working .dpet-paw--l { animation: dpet-run-leg-l 0.34s linear infinite; }
.dpet--working .dpet-paw--r { animation: dpet-run-leg-r 0.34s linear infinite; }

.dpet--error .dpet-head { animation: none; transform: translateY(6px) rotate(-10deg); }
.dpet--error .dpet-cat { animation: dpet-error-slump 2.4s ease-in-out infinite; }
.dpet--error .dpet-tail { animation-duration: 4.5s; }

@keyframes dpet-think-look {
  0%, 100% { transform: translateY(-4px) rotate(-7deg); }
  50% { transform: translateY(-8px) rotate(7deg); }
}
@keyframes dpet-think-ear {
  0%, 88%, 100% { transform: rotate(0deg); }
  92% { transform: rotate(-14deg); }
  96% { transform: rotate(0deg); }
  99% { transform: rotate(-8deg); }
  100% { transform: rotate(0deg); }
}
@keyframes dpet-run-head {
  0%, 100% { transform: translateY(3px) rotate(6deg); }
  50% { transform: translateY(-2px) rotate(-2deg); }
}
@keyframes dpet-run-leg-l {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-15px) rotate(12deg); }
}
@keyframes dpet-run-leg-r {
  0%, 100% { transform: translateY(-15px) rotate(-12deg); }
  50% { transform: translateY(0) rotate(0deg); }
}
@keyframes dpet-run-bounce {
  0%, 100% { transform: translateY(0) rotate(-2.5deg) scale(1, 1); }
  50% { transform: translateY(-6px) rotate(2.5deg) scale(1.03, 0.97); }
}
@keyframes dpet-error-slump {
  0%, 100% { transform: translateY(0) scale(1, 1); }
  50% { transform: translateY(2px) scale(1.02, 0.97); }
}
`
