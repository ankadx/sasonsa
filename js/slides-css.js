/* Sasonsa · slayt stilleri
   Tüm şablonlar aynı yerleşimleri kullanır; renk ve yazı tipleri .deck üzerindeki
   CSS değişkenlerinden gelir (bkz. themes.js). Slaytlar 1920x1080 tasarlanır. */
window.SASONSA_SLIDES_CSS = String.raw`
.deck { --ease: cubic-bezier(.16, 1, .3, 1); color: var(--ink); font-family: var(--f-body); -webkit-font-smoothing: antialiased; }
.deck *, .deck *::before, .deck *::after { box-sizing: border-box; margin: 0; padding: 0; }
.deck a { color: inherit; text-decoration: none; }
.deck .slide { position: absolute; inset: 0; width: 1920px; height: 1080px; padding: 110px 130px 120px; opacity: 0; visibility: hidden; transform: translateX(80px); transition: opacity .8s var(--ease), transform 1s var(--ease), visibility 0s .8s; overflow: hidden;
  background: radial-gradient(1200px 700px at 85% 0%, rgba(var(--glow-rgb), var(--glow-a)), transparent 60%), radial-gradient(900px 600px at 0% 100%, rgba(var(--accent-rgb), .08), transparent 60%), var(--bg);
  display: flex; flex-direction: column; justify-content: center; align-items: flex-start; }
.deck .slide > .cards, .deck .slide > .steps, .deck .slide > .pack, .deck .slide > .shared { align-self: stretch; }
.deck .slide.is-past { transform: translateX(-80px); }
.deck .slide.is-active { opacity: 1; visibility: visible; transform: none; transition: opacity .8s var(--ease), transform 1s var(--ease), visibility 0s; z-index: 2; }
.deck .slide::before { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: var(--grid-op);
  background-image: linear-gradient(var(--grid-c) 1px, transparent 1px), linear-gradient(90deg, var(--grid-c) 1px, transparent 1px);
  background-size: 80px 80px; -webkit-mask-image: radial-gradient(ellipse at 70% 40%, #000 20%, transparent 75%); mask-image: radial-gradient(ellipse at 70% 40%, #000 20%, transparent 75%); }

.deck [data-a] { opacity: 0; transition: opacity .9s var(--ease) var(--d, 0s), transform 1.1s var(--ease) var(--d, 0s), clip-path 1.2s var(--ease) var(--d, 0s); }
.deck [data-a="up"] { transform: translateY(46px); }
.deck [data-a="left"] { transform: translateX(-60px); }
.deck [data-a="right"] { transform: translateX(60px); }
.deck [data-a="zoom"] { transform: scale(.92); }
.deck [data-a="reveal"] { opacity: 1; clip-path: inset(0 100% 0 0); }
.deck .is-active [data-a] { opacity: 1; transform: none; }
.deck .is-active [data-a="reveal"] { clip-path: inset(0 0 0 0); }

.deck .kicker { display: inline-flex; align-items: center; gap: 14px; font: 600 22px/1 var(--f-head); letter-spacing: .22em; text-transform: uppercase; color: var(--accent); }
.deck .kicker::before { content: ""; width: 44px; height: 2px; background: var(--accent); }
.deck .title { font: 700 96px/.95 var(--f-head); letter-spacing: -.01em; margin-top: 26px; max-width: 1300px; }
.deck .title em, .deck h1 em { font-style: normal; color: var(--accent); }
.deck .lead { font-size: 30px; line-height: 1.5; color: var(--muted); max-width: 1100px; margin-top: 30px; }
.deck .foot { position: absolute; left: 130px; right: 130px; bottom: 54px; display: flex; justify-content: space-between; align-items: center; font: 600 18px/1 var(--f-head); letter-spacing: .2em; color: var(--faint); z-index: 3; }
.deck .foot b { color: var(--accent); font-weight: 600; }

.deck .cards { display: grid; gap: 28px; margin-top: 64px; grid-template-columns: repeat(var(--cols, 3), 1fr); }
.deck .card { position: relative; background: var(--card); border: 1px solid var(--line); border-radius: var(--radius); padding: 40px 40px 44px; overflow: hidden; transition: border-color .4s, background .4s, transform .5s var(--ease); }
.deck .card:hover { border-color: rgba(var(--accent-rgb), .55); transform: translateY(-6px); }
.deck .card::after { content: ""; position: absolute; left: 0; top: 0; height: 3px; width: 0; background: linear-gradient(90deg, var(--accent), transparent); transition: width 1.2s var(--ease) calc(var(--d, 0s) + .4s); }
.deck .is-active .card::after { width: 100%; }
.deck .card h3 { font: 600 40px/1.05 var(--f-head); margin: 26px 0 14px; }
.deck .card p { font-size: 23px; line-height: 1.5; color: var(--muted); }
.deck .card .no { position: absolute; right: 34px; top: 30px; font: 700 54px/1 var(--f-head); color: var(--ghost); }
.deck .ico { width: 70px; height: 70px; border-radius: 18px; display: grid; place-items: center; background: rgba(var(--accent-rgb), .12); color: var(--accent); flex: none; }
.deck .ico svg { width: 36px; height: 36px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.deck .cards.row .card { display: grid; grid-template-columns: 70px 1fr; gap: 0 30px; padding: 38px 44px; }
.deck .cards.row .card h3 { margin: 4px 0 10px; }
.deck .cards.tall .card { min-height: 420px; padding-top: 46px; }
.deck .stat { font: 700 120px/.85 var(--f-head); color: var(--accent); margin-top: 34px; display: flex; align-items: baseline; gap: 12px; }
.deck .stat small { font-size: 46px; color: var(--ink); }
.deck .stat-2 { font: 600 34px/1.1 var(--f-head); color: var(--ink); margin-top: 6px; }

.deck .ph { background: repeating-linear-gradient(135deg, rgba(var(--accent-rgb), .10) 0 22px, rgba(var(--accent-rgb), .04) 22px 44px), var(--bg-2); display: grid; place-items: center; color: var(--muted); font: 600 30px/1 var(--f-head); letter-spacing: .14em; text-transform: uppercase; width: 100%; height: 100%; }

.deck .bg { position: absolute; inset: 0; z-index: 0; overflow: hidden; }
.deck .bg img { width: 100%; height: 100%; object-fit: cover; transform: scale(1.14); }
.deck .is-active .bg img { animation: sx-kb 14s var(--ease) forwards; }
@keyframes sx-kb { from { transform: scale(1.14); } to { transform: scale(1.02); } }
.deck .bg::after { content: ""; position: absolute; inset: 0; }
.deck .slide > *:not(.bg) { position: relative; z-index: 2; }
.deck .slide > .foot { position: absolute; }

/* Kapak */
.deck .s-cover .bg { left: 620px; -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 30%); mask-image: linear-gradient(90deg, transparent 0, #000 30%); }
.deck .s-cover .bg img { object-position: 40% 50%; transform-origin: 45% 50%; }
.deck .s-cover .bg .ph { place-items: end; padding: 0 90px 90px 0; }
.deck .s-cover .bg::after { background: linear-gradient(90deg, var(--bg) 0%, rgba(var(--bg-rgb), .55) 22%, rgba(var(--bg-rgb), 0) 45%), linear-gradient(0deg, rgba(var(--bg-rgb), .8), transparent 30%); }
.deck .s-cover .logo { width: 430px; color: var(--ink); }
.deck .s-cover .logo svg, .deck .s-cover .logo img { width: 100%; height: auto; display: block; }
.deck .s-cover .group { margin-top: 60px; }
.deck .s-cover h1 { font: 700 150px/.9 var(--f-head); margin-top: 26px; letter-spacing: -.01em; }
.deck .s-cover h1 span { display: block; color: var(--accent); }
.deck .s-cover .sub { font-size: 34px; color: var(--ink-2); margin-top: 30px; }
.deck .chips { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 64px; max-width: 1000px; }
.deck .chip { font: 600 26px/1 var(--f-head); letter-spacing: .06em; padding: 16px 24px; border: 1px solid var(--line-2); border-radius: 999px; background: var(--glass); backdrop-filter: blur(6px); }
.deck .chip i { font-style: normal; color: var(--accent); margin-right: 8px; }
.deck .reticle { position: absolute !important; left: 1385px; top: 500px; width: 300px; height: 300px; margin: -150px 0 0 -150px; pointer-events: none; }
.deck .reticle svg { width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 0 6px rgba(0,0,0,.6)); }
.deck .reticle .spin { transform-origin: 150px 150px; animation: sx-spin 18s linear infinite; }
.deck .reticle .spin-r { transform-origin: 150px 150px; animation: sx-spin 28s linear infinite reverse; }
@keyframes sx-spin { to { transform: rotate(360deg); } }
.deck .reticle .tag { position: absolute; left: 250px; top: -6px; white-space: nowrap; font: 600 20px/1.3 var(--f-head); letter-spacing: .18em; color: var(--accent); }
.deck .reticle .tag small { display: block; color: rgba(255,255,255,.8); letter-spacing: .12em; }
.deck .scan { position: absolute !important; left: 0; right: 0; height: 2px; top: 0; background: linear-gradient(90deg, transparent, rgba(var(--accent-rgb),.5), transparent); animation: sx-scan 6s ease-in-out infinite; z-index: 1 !important; }
@keyframes sx-scan { 0%, 100% { top: 12%; opacity: 0; } 15%, 85% { opacity: 1; } 50% { top: 88%; } }

/* Kurumsal */
.deck .s-about { display: grid; align-content: center; grid-template-columns: 1fr 640px; gap: 110px; align-items: center; }
.deck .s-about .big { font: 700 330px/.8 var(--f-head); color: transparent; -webkit-text-stroke: 2px var(--accent); position: relative; white-space: nowrap; }
.deck .s-about .big b { position: absolute; inset: 0; color: var(--accent); clip-path: inset(100% 0 0 0); transition: clip-path 2s var(--ease) .8s; font-weight: 700; }
.deck .is-active.s-about .big b { clip-path: inset(0 0 0 0); }
.deck .s-about .big-cap { font: 600 34px/1.2 var(--f-head); letter-spacing: .12em; text-transform: uppercase; margin-top: 26px; }
.deck .s-about .big-cap small { display: block; color: var(--muted); font-size: 24px; letter-spacing: .06em; text-transform: none; font-family: var(--f-body); font-weight: 400; margin-top: 10px; }
.deck .s-about .para { font-size: 32px; line-height: 1.55; color: var(--ink-2); margin-top: 40px; max-width: 920px; }
.deck .s-about .para + .para { margin-top: 24px; color: var(--muted); }
.deck .org { display: flex; align-items: center; gap: 22px; margin-top: 56px; font: 600 30px/1 var(--f-head); letter-spacing: .08em; }
.deck .org span { padding: 18px 26px; border-radius: 14px; border: 1px solid var(--line); background: var(--card); }
.deck .org span.on { border-color: var(--accent); color: var(--accent); }
.deck .org i { width: 70px; height: 2px; background: linear-gradient(90deg, var(--line), var(--accent)); position: relative; }
.deck .org i::after { content: ""; position: absolute; right: -2px; top: -5px; border: 6px solid transparent; border-left-color: var(--accent); }

/* Süreç */
.deck .steps { position: relative; display: grid; grid-template-columns: repeat(var(--cols, 3), 1fr); gap: 60px; margin-top: 110px; }
.deck .steps .rail { position: absolute; left: 0; right: 0; top: 44px; height: 2px; background: var(--line); }
.deck .steps .rail b { position: absolute; inset: 0; background: linear-gradient(90deg, var(--accent), var(--accent-2), var(--accent)); transform: scaleX(0); transform-origin: left; transition: transform 2.4s var(--ease) .5s; }
.deck .is-active .steps .rail b { transform: scaleX(1); }
.deck .step .dot { width: 90px; height: 90px; border-radius: 50%; display: grid; place-items: center; background: var(--bg-2); border: 2px solid var(--accent); font: 700 40px/1 var(--f-head); color: var(--accent); position: relative; }
.deck .step .dot::after { content: ""; position: absolute; inset: -12px; border-radius: 50%; border: 1px solid rgba(var(--accent-rgb),.45); animation: sx-pulse 2.6s ease-out infinite; animation-delay: var(--d, 0s); }
@keyframes sx-pulse { 0% { transform: scale(.85); opacity: 1; } 100% { transform: scale(1.35); opacity: 0; } }
.deck .step h3 { font: 600 50px/1 var(--f-head); margin-top: 44px; }
.deck .step p { font-size: 26px; line-height: 1.5; color: var(--muted); margin-top: 18px; max-width: 470px; }

/* Bölüm */
.deck .s-section .title { font-size: 130px; max-width: 1500px; }
.deck .s-section .lead { font-size: 34px; }

/* Sektör */
.deck .s-sector { display: grid; align-content: center; grid-template-columns: 600px 1fr; gap: 80px; }
.deck .s-sector .side { position: relative; border-radius: calc(var(--radius) + 4px); overflow: hidden; height: 850px; margin-top: -10px; }
.deck .s-sector .side img { width: 100%; height: 100%; object-fit: cover; transform: scale(1.15); }
.deck .is-active.s-sector .side img { animation: sx-kb 14s var(--ease) forwards; }
.deck .s-sector .side::after { content: ""; position: absolute; inset: 0; background: linear-gradient(0deg, rgba(8,18,30,.95) 5%, rgba(8,18,30,.15) 55%); }
.deck .s-sector .side .cap { position: absolute; left: 50px; right: 50px; bottom: 50px; z-index: 2; color: #fff; }
.deck .s-sector .side .title { font-size: 80px; margin-top: 20px; }
.deck .s-sector .cards { grid-template-columns: repeat(2, 1fr); margin-top: 0; align-content: center; }
.deck .s-sector .card { min-height: 380px; }

/* Ürün */
.deck .s-prod { display: grid; grid-template-columns: 980px 1fr; gap: 90px; padding: 0 130px 0 0; align-items: center; }
.deck .s-prod .foot { left: 1070px; }
.deck .s-prod.flip .foot { left: 130px; right: 1110px; }
.deck .s-prod.flip { grid-template-columns: 1fr 980px; padding: 0 0 0 130px; }
.deck .s-prod.flip .media { order: 2; }
.deck .s-prod .media { position: relative; height: 1080px; overflow: hidden; }
.deck .s-prod .media img { width: 100%; height: 100%; object-fit: cover; transform: scale(1.16); }
.deck .is-active.s-prod .media img { animation: sx-kb 14s var(--ease) forwards; }
.deck .s-prod h1 em, .deck .s-prod .title em { white-space: nowrap; }
.deck .s-prod .media::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent 60%, var(--bg) 100%); pointer-events: none; }
.deck .s-prod.flip .media::after { background: linear-gradient(270deg, transparent 60%, var(--bg) 100%); }
.deck .s-prod .media .badge { position: absolute; left: 60px; top: 70px; z-index: 2; font: 700 220px/.8 var(--f-head); color: rgba(255,255,255,.92); text-shadow: 0 10px 50px rgba(0,0,0,.45); }
.deck .s-prod .media .badge small { font-size: 90px; color: var(--accent); margin-left: 6px; }
.deck .s-prod .media .badge.txt { font-size: 130px; }
.deck .s-prod .body { padding: 70px 0 110px; }
.deck .s-prod .title { font-size: 110px; }
.deck .s-prod.dense .title { font-size: 96px; }
.deck .s-prod.dense .desc { margin-top: 22px; }
.deck .s-prod.dense .specs { margin-top: 28px; }
.deck .s-prod.dense .focus { margin-top: 24px; }
.deck .s-prod .type { display: inline-block; margin-top: 30px; font: 600 26px/1 var(--f-head); letter-spacing: .14em; text-transform: uppercase; padding: 12px 18px; border-radius: 10px; background: rgba(var(--accent-rgb),.14); color: var(--accent); }
.deck .s-prod .desc { font-size: 30px; line-height: 1.5; color: var(--ink-2); margin-top: 30px; max-width: 760px; }
.deck .specs { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 44px; max-width: 760px; }
.deck .spec { padding: 26px 30px; border-radius: 18px; border: 1px solid var(--line); background: var(--card); }
.deck .spec b { display: block; font: 700 52px/1 var(--f-head); color: var(--ink); }
.deck .spec span { display: block; font-size: 21px; color: var(--muted); margin-top: 10px; }
.deck .spec.q b { font-size: 34px; line-height: 1.1; }
.deck .focus { margin-top: 30px; max-width: 760px; padding: 26px 30px 28px; border-left: 3px solid var(--accent); background: linear-gradient(90deg, rgba(var(--accent-rgb),.12), transparent); border-radius: 0 16px 16px 0; }
.deck .focus h4 { font: 600 24px/1 var(--f-head); letter-spacing: .16em; text-transform: uppercase; color: var(--accent); }
.deck .focus p { font-size: 24px; line-height: 1.5; margin-top: 12px; color: var(--ink-2); }
.deck .ext { display: inline-flex; align-items: center; gap: 10px; margin-top: 30px; font: 600 24px/1 var(--f-head); letter-spacing: .1em; color: var(--accent); border-bottom: 1px solid rgba(var(--accent-rgb),.4); padding-bottom: 6px; }
.deck .ext svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; }
.deck .payloads { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 30px; max-width: 760px; }
.deck .payloads figure { border-radius: 14px; overflow: hidden; border: 1px solid var(--line); background: var(--bg-2); }
.deck .payloads img, .deck .payloads .ph { display: block; width: 100%; height: 96px; object-fit: cover; font-size: 16px; }
.deck .payloads figcaption { font: 600 20px/1 var(--f-head); letter-spacing: .1em; padding: 14px 16px; }

/* Paket */
.deck .pack { display: grid; grid-template-columns: repeat(var(--cols, 2), 1fr); gap: 34px; margin-top: 60px; }
.deck .pk { border-radius: calc(var(--radius) + 2px); border: 1px solid var(--line); background: var(--card); padding: 44px 50px; display: grid; grid-template-columns: auto 1fr; gap: 10px 44px; align-items: center; }
.deck .pk .cap { font: 700 150px/.8 var(--f-head); color: var(--accent); grid-row: span 2; }
.deck .pk .cap small { font-size: 60px; }
.deck .pk h3 { font: 600 48px/1 var(--f-head); }
.deck .pk p { font-size: 24px; line-height: 1.5; color: var(--muted); }
.deck .batts { display: flex; gap: 14px; grid-column: 1 / -1; margin-top: 26px; align-items: center; }
.deck .batt { width: 120px; height: 54px; border: 2px solid var(--line-2); border-radius: 10px; position: relative; padding: 5px; flex: none; }
.deck .batt::after { content: ""; position: absolute; right: -10px; top: 15px; width: 7px; height: 20px; border-radius: 0 4px 4px 0; background: var(--line-2); }
.deck .batt i { display: block; height: 100%; width: 0; border-radius: 5px; background: linear-gradient(90deg, #3fb37f, #8fe0a5); transition: width 1.6s var(--ease) var(--d, 0s); }
.deck .is-active .batt i { width: 100%; }
.deck .batt.opt { border-style: dashed; opacity: .55; }
.deck .batt.opt i { background: none; }
.deck .batts span { font: 600 22px/1.2 var(--f-head); letter-spacing: .08em; color: var(--muted); margin-left: 14px; }
.deck .shared { margin-top: 34px; border-radius: calc(var(--radius) + 2px); padding: 36px 50px; background: linear-gradient(90deg, rgba(var(--glow-rgb),.25), rgba(var(--glow-rgb),.06)); border: 1px solid rgba(var(--glow-rgb),.45); }
.deck .shared h4 { font: 600 24px/1 var(--f-head); letter-spacing: .16em; text-transform: uppercase; color: var(--glow-text); }
.deck .shared ul { list-style: none; display: grid; grid-template-columns: repeat(var(--cols, 4), 1fr); gap: 22px; margin-top: 24px; }
.deck .shared li { display: flex; gap: 16px; align-items: center; font-size: 24px; line-height: 1.3; }
.deck .shared li .ico { width: 58px; height: 58px; border-radius: 14px; }
.deck .shared li .ico svg { width: 30px; height: 30px; }
.deck .src { font-size: 19px; color: var(--faint); margin-top: 26px; }

/* İletişim */
.deck .s-contact { display: grid; align-content: center; grid-template-columns: 1fr 720px; gap: 100px; align-items: center; }
.deck .s-contact .bg img { opacity: .22; }
.deck .s-contact .bg::after { background: linear-gradient(90deg, var(--bg) 30%, rgba(var(--bg-rgb),.7)); }
.deck .s-contact .title { font-size: 120px; }
.deck .howto { list-style: none; margin-top: 54px; display: grid; gap: 22px; }
.deck .howto li { display: flex; align-items: center; gap: 26px; font-size: 30px; }
.deck .howto li b { width: 64px; height: 64px; flex: none; border-radius: 50%; display: grid; place-items: center; border: 2px solid var(--accent); color: var(--accent); font: 700 30px/1 var(--f-head); }
.deck .person { border-radius: 30px; padding: 60px; background: linear-gradient(160deg, var(--card-2), var(--card)); border: 1px solid var(--line-2); backdrop-filter: blur(10px); position: relative; overflow: hidden; }
.deck .person::before { content: ""; position: absolute; width: 380px; height: 380px; right: -140px; top: -140px; border-radius: 50%; background: radial-gradient(circle, rgba(var(--accent-rgb),.35), transparent 70%); }
.deck .person .av { width: 120px; height: 120px; border-radius: 50%; display: grid; place-items: center; font: 700 52px/1 var(--f-head); background: linear-gradient(135deg, var(--accent), var(--accent-3)); color: var(--on-accent); }
.deck .person h3 { font: 700 64px/1 var(--f-head); margin-top: 34px; }
.deck .person .role { font-size: 26px; color: var(--muted); margin-top: 10px; }
.deck .person ul { list-style: none; margin-top: 40px; display: grid; gap: 16px; }
.deck .person li a, .deck .person li span.lnk { display: flex; align-items: center; gap: 18px; font-size: 28px; padding: 20px 24px; border-radius: 16px; background: var(--card); border: 1px solid var(--line); transition: border-color .3s, background .3s; }
.deck .person li a:hover { border-color: var(--accent); background: rgba(var(--accent-rgb),.1); }
.deck .person li svg { width: 30px; height: 30px; flex: none; fill: none; stroke: var(--accent); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }

/* Düzenleyici / yazdırma için animasyonsuz son hâl */
.deck.static .slide { opacity: 1; visibility: visible; transform: none; transition: none; }
.deck.static [data-a] { opacity: 1 !important; transform: none !important; clip-path: none !important; transition: none !important; }
.deck.static .card::after, .deck.static .batt i { width: 100%; transition: none; }
.deck.static .steps .rail b { transform: none; transition: none; }
.deck.static .s-about .big b { clip-path: none; transition: none; }
.deck.static .bg img, .deck.static .side img, .deck.static .media img { animation: none; transform: scale(1.02); }
.deck.static .card:hover { transform: none; }
`;
