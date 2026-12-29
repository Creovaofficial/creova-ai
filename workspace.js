@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap');

:root {
  --bg: #080b16;
  --panel: #101525;
  --panel2: #151c30;
  --border: rgba(255,255,255,.085);
  --text: #f4f5ff;
  --muted: #929bb3;
  --purple: #9875ff;
  --cyan: #59d8ed;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  background: var(--bg);
  color: var(--text);
  font-family: 'DM Sans', sans-serif;
  min-height: 100vh;
}

button, textarea { font: inherit; }
button { cursor: pointer; }

.app-shell { display: flex; min-height: 100vh; }

.sidebar {
  width: 265px;
  flex-shrink: 0;
  background: #0c1020;
  border-right: 1px solid var(--border);
  padding: 24px 15px;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  position: relative;
  z-index: 10;
}

.brand { display: flex; align-items: center; gap: 11px; padding: 0 7px 27px; }

.brand-icon {
  width: 39px; height: 39px; border-radius: 12px;
  display: grid; place-items: center;
  font-size: 24px; font-weight: 800;
  background: linear-gradient(135deg,#a27aff,#52d7eb);
  color: #080b16;
}

.brand h2 { font-family: 'Space Grotesk',sans-serif; font-size: 19px; letter-spacing: .5px; }
.brand h2 span { color: var(--cyan); }
.brand small { color: var(--muted); font-size: 10px; }
.close-sidebar { display: none; margin-left: auto; background: none; border: 0; color: white; font-size: 25px; }

.new-chat {
  width: 100%; padding: 12px; border: 1px solid rgba(160,128,255,.4);
  background: linear-gradient(110deg,rgba(139,105,255,.2),rgba(65,193,222,.08));
  color: white; border-radius: 11px; text-align: left;
  font-weight: 700; margin-bottom: 24px;
}
.new-chat:hover, .nav-item:hover { background-color: rgba(255,255,255,.08); }

.side-label {
  color: #69748f; font-size: 10px; font-weight: 800;
  letter-spacing: 1.5px; padding: 0 10px; margin: 13px 0 9px;
}

.nav-item {
  border: 0; background: transparent; color: #aeb7ce;
  width: 100%; display: flex; align-items: center; gap: 13px;
  text-align: left; padding: 10px; margin: 2px 0;
  border-radius: 9px; font-size: 13px; transition: .2s;
}
.nav-item.active {
  background: linear-gradient(100deg,rgba(143,108,255,.22),rgba(72,196,219,.08));
  color: white; border: 1px solid rgba(151,119,255,.16);
}
.nav-item:first-letter { font-size: 17px; }

.sidebar-bottom { margin-top: auto; padding-top: 22px; }

.plan-card {
  background: linear-gradient(145deg,#201c42,#111c32);
  border: 1px solid rgba(156,126,255,.2);
  border-radius: 13px; padding: 15px; margin-bottom: 16px;
}
.plan-top { display: flex; justify-content: space-between; color: #a6acc3; font-size: 10px; letter-spacing: 1px; font-weight: 800; }
.plan-badge { color: #a8f1e4; background: rgba(89,216,189,.12); padding: 4px 7px; border-radius: 5px; }
.plan-card h3 { font-size: 14px; margin: 12px 0 6px; }
.plan-card p { color: var(--muted); font-size: 11px; line-height: 1.6; }
.plan-card button { background: #9b7aff; border: 0; color: white; width: 100%; padding: 9px; border-radius: 7px; margin-top: 12px; font-weight: 700; font-size: 12px; }

.bottom-link {
  display: flex; align-items: center; gap: 12px;
  text-decoration: none; color: #9ba5bd;
  font-size: 12px; padding: 10px; width: 100%;
  border: 0; background: none; text-align: left;
}
.bottom-link:hover { color: white; }

.main-area { flex: 1; min-width: 0; }

.topbar {
  height: 67px; border-bottom: 1px solid var(--border);
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 35px; background: rgba(8,11,22,.88);
  position: sticky; top: 0; z-index: 5; backdrop-filter: blur(15px);
}
.breadcrumb { font-size: 12px; color: #a0a9c0; }
.breadcrumb span { padding: 0 9px; color: #59647d; }
.breadcrumb strong { color: white; }
.topbar-right { display: flex; align-items: center; gap: 18px; }
.online-status { color: #aeb7ca; font-size: 11px; }
.online-status i { display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: #55dca5; margin-right: 6px; }
.profile-avatar { width: 34px; height: 34px; border-radius: 50%; background: linear-gradient(135deg,#9d79ff,#4ccfe2); display: grid; place-items: center; font-weight: 800; color: #101322; }
.menu-button { display: none; background: none; border: 0; color: white; font-size: 22px; }

.content-area { max-width: 1250px; margin: auto; padding: 55px 45px 75px; }
.view { display: none; }
.active-view { display: block; }

.welcome-section { text-align: center; padding: 20px 0 27px; }
.welcome-tag { color: #a990ff; font-size: 10px; font-weight: 800; letter-spacing: 2px; margin-bottom: 16px; }
.welcome-tag span { color: var(--cyan); }
.welcome-section h1, .studio-page h1, .chat-heading h1, .settings-page h1 {
  font-family: 'Space Grotesk',sans-serif;
  font-size: clamp(30px,4.5vw,49px); line-height: 1.15; letter-spacing: -1.7px;
}
.welcome-section h1 span {
  background: linear-gradient(90deg,#aa8bff,#5bd8ec);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.welcome-section p, .chat-heading p, .settings-page > p {
  color: var(--muted); font-size: 14px; line-height: 1.8; margin-top: 14px;
}

.home-composer, .chat-composer {
  max-width: 790px; margin: 0 auto;
  border: 1px solid rgba(160,135,255,.3);
  background: #111729; border-radius: 16px;
  padding: 17px 18px 12px;
  box-shadow: 0 15px 55px rgba(0,0,0,.2);
}
.home-composer textarea, .chat-composer textarea {
  width: 100%; min-height: 65px; resize: vertical;
  border: 0; outline: none; background: transparent;
  color: white; font-size: 14px; line-height: 1.6;
}
textarea::placeholder { color: #77829e; }
.composer-bottom { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
.composer-tools, .composer-actions { display: flex; align-items: center; gap: 10px; }
.attach-button { color: #aab5cb; font-size: 12px; cursor: pointer; }
.attach-button:hover { color: white; }
.file-name { font-size: 10px; color: var(--cyan); max-width: 150px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.icon-button { border: 1px solid var(--border); color: #c1c9dd; background: #1a2237; border-radius: 9px; width: 36px; height: 36px; }
.icon-button:hover { border-color: var(--purple); }
.send-button { border: 0; border-radius: 9px; padding: 10px 17px; background: linear-gradient(100deg,#9775ff,#5acfe5); color: #080b16; font-weight: 800; font-size: 12px; }
.send-button:hover { filter: brightness(1.12); }

.suggestion-row { display: flex; justify-content: center; flex-wrap: wrap; gap: 9px; margin: 19px 0 56px; }
.suggestion { color: #aeb8ce; border: 1px solid var(--border); background: #101626; padding: 9px 12px; border-radius: 20px; font-size: 11px; }
.suggestion:hover { border-color: var(--purple); color: white; }

.section-heading { display: flex; justify-content: space-between; margin-bottom: 20px; }
.section-heading h2 { font-family: 'Space Grotesk',sans-serif; font-size: 21px; }
.section-heading p { color: var(--muted); font-size: 12px; margin-top: 6px; }

.studio-grid { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 14px; }
.studio-card {
  text-align: left; color: white; border: 1px solid var(--border);
  background: linear-gradient(145deg,#121a2c,#0f1423);
  border-radius: 14px; padding: 20px 18px; min-height: 185px;
  transition: transform .2s,border-color .2s,background .2s;
}
.studio-card:hover { transform: translateY(-4px); border-color: rgba(159,128,255,.55); background: #171e34; }
.studio-icon { width: 39px; height: 39px; border-radius: 11px; display: grid; place-items: center; font-size: 21px; margin-bottom: 16px; }
.purple { background: rgba(157,121,255,.16); color: #b79aff; }
.orange { background: rgba(255,169,98,.14); color: #ffb67b; }
.green { background: rgba(82,220,163,.13); color: #70e4b5; }
.pink { background: rgba(255,117,181,.13); color: #ff91c2; }
.blue { background: rgba(86,164,255,.14); color: #8abaff; }
.cyan { background: rgba(77,214,229,.13); color: #6fe4f0; }
.yellow { background: rgba(245,206,92,.13); color: #f3d77d; }
.studio-card h3 { font-size: 14px; margin-bottom: 8px; }
.studio-card p { color: #929db5; font-size: 11px; line-height: 1.65; min-height: 37px; }
.studio-card > span { color: #ad94ff; font-size: 10px; display: inline-block; margin-top: 13px; font-weight: 700; }

.platform-note { display: flex; align-items: flex-start; gap: 13px; margin-top: 25px; border: 1px solid var(--border); padding: 17px; border-radius: 12px; background: rgba(255,255,255,.018); }
.platform-note > span { color: var(--cyan); font-size: 20px; }
.platform-note strong { font-size: 12px; }
.platform-note p { color: var(--muted); font-size: 11px; margin-top: 5px; }

.studio-page { max-width: 800px; margin: 25px auto; text-align: center; }
.back-button { display: block; border: 0; background: none; color: #aeb8ce; font-size: 12px; margin-bottom: 55px; }
.back-button:hover { color: white; }
.studio-page-icon { width: 66px; height: 66px; border-radius: 20px; display: grid; place-items: center; margin: 0 auto 25px; font-size: 31px; background: linear-gradient(135deg,rgba(157,121,255,.3),rgba(78,207,229,.2)); }
.studio-page > p { color: var(--muted); line-height: 1.8; font-size: 14px; max-width: 600px; margin: 15px auto 32px; }
.development-card { max-width: 570px; margin: auto; background: #111829; border: 1px solid var(--border); border-radius: 16px; padding: 34px 25px; }
.development-symbol { color: var(--cyan); font-size: 30px; margin-bottom: 14px; }
.development-card h2 { font-size: 19px; }
.development-card p { color: var(--muted); font-size: 12px; line-height: 1.8; margin: 12px 0 20px; }
.development-status { color: #f0cc7b; background: rgba(240,204,123,.1); padding: 7px 11px; border-radius: 20px; font-size: 9px; letter-spacing: 1px; font-weight: 800; }

.chat-heading { text-align: center; padding: 25px 0 35px; }
.chat-messages { max-width: 790px; margin: 0 auto 25px; }
.message { padding: 15px 17px; border-radius: 13px; margin: 12px 0; max-width: 85%; font-size: 13px; line-height: 1.7; white-space: pre-wrap; }
.user-message { margin-left: auto; background: #252344; border: 1px solid rgba(160,135,255,.2); }
.ai-message { background: #121a2b; border: 1px solid var(--border); color: #d4d9e7; }
.chat-composer { position: sticky; bottom: 15px; }
.disclaimer { text-align: center; color: #6f7a94; font-size: 10px; margin-top: 12px; }

.settings-page { max-width: 760px; margin: 20px auto; }
.settings-card { background: #111829; border: 1px solid var(--border); border-radius: 13px; padding: 21px; margin-top: 17px; }
.settings-card h3 { font-size: 15px; margin-bottom: 9px; }
.settings-card p { color: var(--muted); font-size: 12px; line-height: 1.7; }
.settings-card button { margin-top: 15px; }

.mobile-overlay { display: none; }

@media (max-width: 1050px) {
  .sidebar { width: 240px; }
  .content-area { padding: 40px 25px 60px; }
  .studio-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
}

@media (max-width: 720px) {
  .sidebar { position: fixed; left: -280px; top: 0; bottom: 0; width: 265px; transition: left .25s; overflow-y: auto; }
  .sidebar.open { left: 0; }
  .close-sidebar { display: block; }
  .mobile-overlay.show { display: block; position: fixed; inset: 0; background: rgba(0,0,0,.65); z-index: 8; }
  .menu-button { display: block; }
  .topbar { padding: 0 16px; height: 60px; }
  .topbar-right { gap: 10px; }
  .online-status { display: none; }
  .content-area { padding: 30px 16px 50px; }
  .welcome-section { padding-top: 15px; }
  .welcome-section h1 { font-size: 34px; }
  .welcome-section p { font-size: 12px; }
  .studio-grid { grid-template-columns: 1fr; gap: 10px; }
  .studio-card { min-height: auto; }
  .suggestion-row { margin-bottom: 38px; }
  .section-heading h2 { font-size: 19px; }
  .message { max-width: 95%; }
}

@media (min-width: 721px) and (max-width: 900px) {
  .studio-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
}
