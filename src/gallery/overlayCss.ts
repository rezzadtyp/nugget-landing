/** The chat/gift overlay stylesheet, copied verbatim from `
~/Works/nugget/src/server/overlays/feedPages.ts` so the
 * gallery preview is the same pixels OBS shows. */

/** A tiny pixel-art SVG (crisp square pixels) as a CSS url(). */
const pixelArt = (w: number, h: number, rects: [number, number, number, number, string][]) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges">${rects.map(([x, y, rw, rh, f]) => `<rect x="${x}" y="${y}" width="${rw}" height="${rh}" fill="${f}"/>`).join('')}</svg>`,
  )}")`

const WOOD_FRAME = pixelArt(16, 16, [
  [1, 0, 14, 16, '#3d1a07'],
  [0, 1, 16, 14, '#3d1a07'],
  [1, 1, 14, 14, '#b8561b'],
  [1, 1, 13, 1, '#e58b38'],
  [1, 1, 1, 13, '#e58b38'],
  [2, 14, 13, 1, '#7a3210'],
  [14, 2, 1, 13, '#7a3210'],
  [4, 4, 8, 8, '#4a2008'],
])

const PIXEL_HEART = pixelArt(7, 6, [
  [1, 0, 2, 1, '#000'],
  [4, 0, 2, 1, '#000'],
  [0, 1, 7, 2, '#000'],
  [1, 3, 5, 1, '#000'],
  [2, 4, 3, 1, '#000'],
  [3, 5, 1, 1, '#000'],
])

export const FEED_CSS = String.raw`
  html, body { margin: 0; height: 100%; background: transparent; color-scheme: dark; overflow: hidden; }
  body { --r: 0px; --ar: 0%; --font: Roboto; --fs: 22px; --name: #4aa8ff; --text: #fff; --accent: #8b5cf6; --op: .55;
    font-family: var(--font), system-ui, sans-serif; font-size: var(--fs); color: var(--text); }
  #stack { position: fixed; left: 0; right: 0; bottom: 0; padding: 12px; box-sizing: border-box; display: flex; flex-direction: column;
    justify-content: flex-end; gap: .35em; }
  .item { display: flex; align-items: center; gap: .7em; padding: .5em .75em; box-sizing: border-box; max-width: 100%;
    animation: in-up .4s cubic-bezier(.2,.8,.2,1); transition: opacity .4s, transform .4s; transform-origin: left center; }
  .item.out { opacity: 0; transform: translateY(-8px); }
  /* Entrances (body.anim-*). Each leaves the way it came in. */
  @keyframes in-up { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
  @keyframes in-left { from { opacity: 0; transform: translateX(-3em); } to { opacity: 1; transform: none; } }
  @keyframes in-right { from { opacity: 0; transform: translateX(3em); } to { opacity: 1; transform: none; } }
  @keyframes in-fade { from { opacity: 0; } to { opacity: 1; } }
  @keyframes in-pop { 0% { opacity: 0; transform: scale(.8); } 60% { opacity: 1; transform: scale(1.03); } 100% { opacity: 1; transform: none; } }
  body.anim-left .item { animation-name: in-left; animation-duration: .45s; }
  body.anim-left .item.out { transform: translateX(-2em); }
  body.anim-right .item { animation-name: in-right; animation-duration: .45s; }
  body.anim-right .item.out { transform: translateX(2em); }
  body.anim-fade .item { animation-name: in-fade; animation-duration: .5s; animation-timing-function: ease-out; }
  body.anim-fade .item.out { transform: none; }
  body.anim-pop .item { animation-name: in-pop; animation-duration: .45s; }
  body.anim-pop .item.out { transform: scale(.9); }
  body.anim-none .item { animation: none; transition: none; }
  .av { flex: none; width: 2.3em; height: 2.3em; object-fit: cover; background: #888; display: flex; align-items: center; justify-content: center;
    font-weight: 700; color: #fff; font-size: 1em; }
  .body { min-width: 0; flex: 1; }
  .who { font-weight: 700; color: var(--name); line-height: 1.25; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .msg .emo { height: 2em; width: auto; vertical-align: middle; margin: -.4em .1em; }
  .msg { line-height: 1.3; word-break: break-word; overflow-wrap: anywhere; }
  .tag { display: inline-block; font-family: "JetBrains Mono", ui-monospace, monospace; font-size: .55em; font-weight: 700; letter-spacing: .1em;
    padding: .15em .45em; margin-right: .5em; vertical-align: .15em; border: 1px solid currentColor; color: var(--accent); text-transform: uppercase; }
  .plat { display: inline-block; flex: none; width: 1.05em; height: 1.05em; margin-right: .4em; vertical-align: -.17em; line-height: 0; }
  .plat svg { width: 100%; height: 100%; display: block; }
  .paid { display: inline-block; font-weight: 800; font-size: .8em; padding: .1em .5em; margin-right: .45em; border-radius: .3em;
    background: #ffca28; color: #1a1300; vertical-align: .05em; text-shadow: none; }
  .gimg { flex: none; width: 2.4em; height: 2.4em; object-fit: contain; }
  .dia { flex: none; display: flex; align-items: center; gap: .3em; font-weight: 700; font-variant-numeric: tabular-nums; }
  .dia svg { width: 1em; height: 1em; }
  .cnt { font-weight: 800; color: var(--accent); }
  body.noavatars .av, body.noavatars .avw { display: none; }
  .avw { display: contents; }
  .av { border-radius: var(--ar); }
  .item { border-radius: var(--r); }
  .tag { border-radius: calc(var(--r) * .3); }

  /* compact (chat): one line per message, [pic] Name: message. Each entry is only as wide as it needs to be. */
  body.compact .item { align-self: flex-start; align-items: flex-start; gap: .5em; padding: .3em .65em .3em .35em; }
  body.compact .av { width: 1.7em; height: 1.7em; font-size: .8em; margin-top: .05em; }
  body.compact .body { flex: 0 1 auto; display: block; line-height: 1.3; }
  body.compact .who, body.compact .msg { display: inline; white-space: normal; overflow: visible; line-height: 1.3; }
  body.compact .who::after { content: ":"; margin-right: .35em; }
  body.compact .tag { margin-right: .35em; }
  #hint { position: fixed; top: 6px; left: 8px; color: #888; font-size: 11px; font-family: system-ui, sans-serif; }

  /* classic: rounded, floating on the stream */
  body.classic .item { background: rgba(0,0,0,var(--op)); text-shadow: 0 1px 4px rgba(0,0,0,.6); }
  body.classic .cnt { color: #ffd166; }

  /* nugget: the app's own look. Hairline edges, square corners, mono tags, an accent edge on the left. */
  body.nugget .item { background: rgba(8,10,16,var(--op)); border: 1px solid rgba(255,255,255,.18); border-left: 3px solid var(--accent); }
  body.nugget .av { border: 1px solid rgba(255,255,255,.18); }
  body.nugget .who { font-family: var(--font), system-ui, sans-serif; }
  body.nugget .dia { font-family: "JetBrains Mono", ui-monospace, monospace; }

  /* ---- chat themes. Each message sets --c (its viewer's colour) and --c1/--c2 (that colour at 15% / 45%). ---- */
  .item { --c: var(--name); --c1: transparent; --c2: transparent; }
  .who { color: var(--c); }

  /* HUD: a sci-fi readout. Slanted label tab, dark panel with corner brackets, glowing ring round the picture. */
  body.hud .item { align-items: flex-start; gap: .9em; padding: .2em; }
  body.hud .av { width: 2.6em; height: 2.6em; margin-top: 1.1em; box-shadow: 0 0 0 .14em rgba(0,0,0,.55), 0 0 0 .28em var(--c), 0 0 1.1em .1em var(--c2); }
  body.hud .body { position: relative; flex: 0 1 auto; min-width: 9em; }
  body.hud .who { display: inline-flex; align-items: center; gap: .5em; font-family: "JetBrains Mono", ui-monospace, monospace; font-size: .62em;
    font-weight: 700; letter-spacing: .16em; text-transform: uppercase; background: rgba(4,10,16,.94); padding: .45em 1.8em .45em .9em;
    clip-path: polygon(0 0, calc(100% - 1em) 0, 100% 100%, 0 100%); overflow: visible; }
  body.hud .who::before { content: ""; flex: none; width: .55em; height: .55em; border-radius: 50%; background: var(--c); box-shadow: 0 0 .5em var(--c); }
  body.hud .body::after { content: "CHAT_LOG _"; position: absolute; right: .2em; top: .35em; font: 700 .42em "JetBrains Mono", monospace; letter-spacing: .2em; color: var(--c); opacity: .6; }
  body.hud .msg { position: relative; padding: .75em 1.1em .9em; color: var(--text); background: linear-gradient(180deg, rgba(10,32,42,var(--op)), rgba(4,12,18,var(--op)));
    border: 1px solid var(--c2); box-shadow: inset 0 0 1.4em var(--c1); }
  body.hud .msg::before, body.hud .msg::after { content: ""; position: absolute; width: .8em; height: .8em; border: .14em solid var(--c); }
  body.hud .msg::before { left: .3em; top: .3em; border-right: 0; border-bottom: 0; }
  body.hud .msg::after { right: .3em; bottom: .3em; border-left: 0; border-top: 0; }
  body.hud .tag { color: var(--c); border-color: var(--c2); margin-right: 0; }

  /* Comic: speech bubbles with thick ink outlines, hard shadows and halftone dots. */
  body.comic .item { align-items: flex-start; gap: 1em; padding: .25em .5em .5em .25em; }
  body.comic .av { margin-top: 2em; border: .17em solid #000; box-shadow: .22em .22em 0 #000; }
  body.comic .body { flex: 0 1 auto; }
  body.comic .who { display: inline-block; margin-bottom: .55em; padding: .15em .6em; font-weight: 800; background: #fff; border: .15em solid #000; box-shadow: .2em .2em 0 #000; overflow: visible; }
  body.comic .msg { position: relative; padding: .6em .95em; color: var(--text); font-weight: 900; font-style: italic; text-transform: uppercase; line-height: 1.2;
    background-color: rgba(255,255,255,var(--op)); background-image: radial-gradient(rgba(0,0,0,.13) 18%, transparent 20%); background-size: .45em .45em;
    border: .18em solid #000; box-shadow: .3em .3em 0 #000; }
  body.comic .msg::before, body.comic .msg::after { content: ""; position: absolute; width: 0; height: 0; border-style: solid; border-color: transparent; }
  body.comic .msg::before { left: -.95em; top: .55em; border-width: .5em .95em .5em 0; border-right-color: #000; }
  body.comic .msg::after { left: -.62em; top: .76em; border-width: .29em .82em .29em 0; border-right-color: #fff; }
  body.comic .tag { color: #000; border-color: #000; }

  /* Arcade: a solid name plate and a bold boxed message with a hard drop shadow, in the viewer's colour. */
  body.arcade .item { align-items: flex-start; gap: .9em; padding: .2em .5em .5em .2em; }
  body.arcade .av { margin-top: .2em; border: .18em solid var(--c); box-shadow: .25em .25em 0 #000; }
  body.arcade .body { flex: 0 1 auto; }
  body.arcade .who { display: inline-block; margin-bottom: .4em; padding: .15em .6em; font-size: .78em; font-weight: 700; letter-spacing: .06em; text-transform: uppercase;
    color: #111; background: var(--c); box-shadow: .2em .2em 0 #000; overflow: visible; }
  body.arcade .msg { padding: .55em .9em; color: var(--text); text-transform: uppercase; letter-spacing: .04em; background: rgba(255,255,255,var(--op));
    border: .2em solid var(--c); box-shadow: .35em .35em 0 #000; }
  body.arcade .tag { color: #111; border-color: #111; }

  /* Aura: soft white pills, each glowing in its viewer's colour. */
  body.aura .item { align-items: flex-end; gap: .8em; padding: .5em; }
  body.aura .av { margin-bottom: .35em; box-shadow: 0 0 0 .13em var(--c), 0 0 1em .25em var(--c2); }
  body.aura .body { flex: 0 1 auto; }
  body.aura .who { margin: 0 0 .35em .9em; text-shadow: 0 0 .15em var(--c), 0 0 .7em var(--c); }
  body.aura .msg { padding: .7em 1.15em; color: var(--text); background: rgba(255,255,255,var(--op)); border-radius: 1.3em;
    box-shadow: 0 0 1.3em .15em var(--c2), 0 .3em 1em rgba(0,0,0,.2); }
  body.aura .tag { color: var(--c); }

  /* Cyberpunk: hazard-striped name plate, white card with a cut corner and a neon edge. */
  body.cyberpunk .item { align-items: flex-start; gap: .75em; padding: .2em; }
  body.cyberpunk .av { margin-top: .15em; border-left: .22em solid var(--c); box-shadow: -.25em 0 .9em var(--c2); }
  body.cyberpunk .body { flex: 0 1 auto; }
  body.cyberpunk .who { display: inline-block; margin-bottom: .4em; padding: .35em .8em; font-size: .7em; font-weight: 800; letter-spacing: .14em; text-transform: uppercase;
    background: repeating-linear-gradient(135deg, #15191e 0 .35em, #232930 .35em .7em); overflow: visible; }
  body.cyberpunk .msg { position: relative; padding: .6em 1.7em .65em .9em; color: var(--text); background: rgba(255,255,255,var(--op)); border-left: .2em solid var(--c);
    clip-path: polygon(0 0, 100% 0, 100% calc(100% - .85em), calc(100% - .85em) 100%, 0 100%); }
  body.cyberpunk .msg::after { content: ""; position: absolute; right: .3em; bottom: .3em; width: .45em; height: .45em; border-right: .12em solid #333; border-bottom: .12em solid #333; }
  body.cyberpunk .tag { color: var(--c); border-color: var(--c2); }

  /* Elegant: a small coloured dot and spaced capitals, over a soft rounded card underlined in the viewer's colour. */
  body.elegant .item { align-items: flex-end; gap: .8em; padding: .3em; }
  body.elegant .av { margin-bottom: .2em; box-shadow: 0 0 0 .12em var(--c), 0 0 .7em var(--c2); }
  body.elegant .body { flex: 0 1 auto; }
  body.elegant .who { margin: 0 0 .45em .3em; font-size: .72em; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; overflow: visible; }
  body.elegant .who::before { content: ""; display: inline-block; width: .5em; height: .5em; margin-right: .7em; border-radius: 50%; background: var(--c); vertical-align: .1em; }
  body.elegant .msg { padding: .65em 1.25em; color: var(--text); background: rgba(255,255,255,var(--op)); border-radius: 1.4em;
    box-shadow: inset 0 -.14em 0 var(--c), 0 .25em .9em rgba(0,0,0,.18); }
  body.elegant .tag { color: var(--c); }

  /* Glass: frosted, see-through cards with a tinted name pill. */
  body.glass .item { align-items: flex-end; gap: .8em; padding: .3em; }
  body.glass .av { margin-bottom: .3em; box-shadow: 0 0 0 .12em rgba(255,255,255,.7), 0 0 .9em var(--c2); }
  body.glass .body { flex: 0 1 auto; }
  body.glass .who { display: inline-block; margin-bottom: .4em; padding: .2em .75em; font-size: .78em; font-weight: 700; background: var(--c1); border: 1px solid var(--c2);
    border-radius: 999px; backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); overflow: visible; }
  body.glass .msg { padding: .65em 1.1em; color: var(--text); background: rgba(255,255,255,var(--op)); border-left: .18em solid var(--c); border-radius: .25em 1em 1em .25em;
    backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); box-shadow: 0 .3em 1.2em rgba(0,0,0,.18), inset 0 0 0 1px rgba(255,255,255,.5); }
  body.glass .tag { color: var(--c); }

  /* RPG: a game dialogue box with a double frame and corner gems, and a ribbon banner for the name. */
  body.rpg .item { align-items: flex-start; gap: .9em; padding: .4em; }
  body.rpg .av { margin-top: 1.4em; border: .14em solid var(--accent); outline: .16em solid var(--c); outline-offset: .1em; box-shadow: 0 .25em .4em rgba(0,0,0,.4); }
  body.rpg .body { flex: 0 1 auto; display: flex; flex-direction: column; align-items: flex-start; }
  body.rpg .who { position: relative; z-index: 1; margin: 0 0 -.45em 1em; padding: .4em 1.6em; font-size: .74em; font-weight: 800; letter-spacing: .12em; text-transform: uppercase;
    color: #fff !important; text-shadow: 0 .1em .15em rgba(0,0,0,.35); background: linear-gradient(180deg, rgba(255,255,255,.28), rgba(0,0,0,.12)), var(--c);
    clip-path: polygon(0 0, 100% 0, calc(100% - .6em) 50%, 100% 100%, 0 100%, .6em 50%); overflow: visible; }
  body.rpg .msg { position: relative; align-self: stretch; padding: 1em 1.3em .9em; color: var(--text); font-weight: 600; background: rgba(255,255,255,var(--op));
    border: .2em solid var(--c); box-shadow: inset 0 0 0 .2em #fff, inset 0 0 0 .32em var(--c2), 0 .3em 0 rgba(0,0,0,.35); }
  body.rpg .msg::before, body.rpg .msg::after { content: ""; position: absolute; width: .55em; height: .55em; background: var(--c); border: .1em solid #fff; transform: rotate(45deg); }
  body.rpg .msg::before { left: -.45em; top: -.45em; }
  body.rpg .msg::after { right: -.45em; bottom: -.45em; }
  body.rpg .tag { color: #fff; border-color: rgba(255,255,255,.7); }

  /* Rebel: a text-message look. Black speech panel with an uneven white outline and a spike pointing at the picture,
     the picture in a slanted frame, and a big ? or ! popping off the corner when the message ends with one. */
  body.rebel .item { position: relative; align-self: flex-start; align-items: center; gap: .3em; padding: .75em 1.8em .45em .4em; }
  body.rebel .avw { display: block; position: relative; z-index: 0; flex: none; width: 3.4em; height: 3.1em; transform: rotate(-5deg); }
  body.rebel .avw::before, body.rebel .avw::after { content: ""; position: absolute; z-index: -1; clip-path: polygon(10% 0, 100% 8%, 90% 100%, 0 92%); }
  body.rebel .avw::before { inset: -.24em; background: #fff; }
  body.rebel .avw::after { inset: 0; background: #0d0d0d; }
  body.rebel .av { position: absolute; inset: .22em; width: auto; height: auto; border-radius: 0; background-color: var(--accent);
    clip-path: polygon(12% 0, 100% 9%, 88% 100%, 0 91%); }
  body.rebel .body { position: relative; z-index: 0; flex: 0 1 auto; min-width: 7em; margin-left: 1em; padding: .8em 1.7em .85em 1.4em;
    transform: rotate(-1.5deg); }
  body.rebel .item:nth-child(even) .body { transform: rotate(1deg); }
  body.rebel .body::before, body.rebel .body::after { content: ""; position: absolute; z-index: -1; }
  body.rebel .body::before { top: -.24em; bottom: -.24em; left: -1.15em; right: -.3em; background: #fff;
    clip-path: polygon(calc(1.15em + 1%) 3%, 100% 0, 97.5% 100%, calc(1.15em + 5%) 91%, calc(1.15em + 3%) 70%, 0 62%, calc(1.15em + 2%) 42%); }
  body.rebel .body::after { top: 0; bottom: 0; left: -.82em; right: 0; background: rgba(13,13,13,var(--op));
    clip-path: polygon(calc(.82em + 1.5%) 5%, 100% 1.5%, 96.8% 98.5%, calc(.82em + 5.5%) 88%, calc(.82em + 3.5%) 68%, 0 61%, calc(.82em + 2.6%) 45%); }
  body.rebel .who { margin-bottom: .2em; font-size: .66em; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; overflow: visible; }
  body.rebel .msg { color: var(--text); font-weight: 700; line-height: 1.3; }
  body.rebel .item[data-mark]::after { content: attr(data-mark); position: absolute; right: 0; top: -.45em; z-index: 1;
    font: italic 900 3em/1 var(--font), system-ui, sans-serif; color: #fff; -webkit-text-stroke: .055em #0d0d0d; paint-order: stroke fill;
    text-shadow: .06em .06em 0 #0d0d0d; transform: rotate(14deg); }
  body.rebel .tag { color: var(--c); border-color: var(--c2); }

  /* Stardew: farm-game dialogue boxes. Pixel wooden frames, a parchment name plate with a pixel heart, a pixelated portrait, a "!" / "?" emote bubble. */
  body.stardew { --frame: ${WOOD_FRAME}; --px: 3px; }
  body.stardew .item { position: relative; align-items: flex-end; gap: .35em; padding: .2em; animation-timing-function: steps(5, end); }
  body.stardew .item[data-mark] { padding-top: 1.5em; }
  body.stardew .avw, body.stardew .who, body.stardew .msg { border: calc(var(--px) * 5) solid transparent; border-image: var(--frame) 5 / calc(var(--px) * 5) stretch;
    background-clip: padding-box; image-rendering: pixelated; }
  body.stardew .avw { display: block; flex: none; padding: var(--px); background-color: #e3a85c; }
  body.stardew .av { width: 2.4em; height: 2.4em; image-rendering: pixelated; font-family: var(--font), monospace; }
  body.stardew .body { flex: 0 1 auto; display: flex; flex-direction: column; align-items: flex-start; }
  body.stardew .who { position: relative; z-index: 1; display: flex; align-items: center; gap: .4em; margin: 0 0 calc(var(--px) * -5) .5em; padding: .05em .45em;
    color: var(--text); font-weight: 700; background-color: rgba(251,215,140,var(--op)); overflow: visible; }
  body.stardew .who::before { content: ""; flex: none; width: calc(var(--px) * 7); height: calc(var(--px) * 6); background: var(--c);
    -webkit-mask: ${PIXEL_HEART} center / 100% 100% no-repeat; mask: ${PIXEL_HEART} center / 100% 100% no-repeat; }
  body.stardew .msg { align-self: stretch; padding: .5em .8em .45em; color: var(--text); line-height: 1.25; background-color: rgba(251,215,140,var(--op));
    text-shadow: calc(var(--px) * .67) calc(var(--px) * .67) 0 rgba(214,139,60,.55);
    box-shadow: inset var(--px) var(--px) 0 rgba(255,240,200,.6), inset calc(var(--px) * -1) calc(var(--px) * -1) 0 rgba(200,120,50,.35); }
  body.stardew .item[data-mark]::after { content: attr(data-mark); position: absolute; left: calc(1.6em + var(--px) * 6); top: .15em; z-index: 2; min-width: 1em; text-align: center;
    transform: translateX(-50%); font: 700 1em/1.1 var(--font), monospace; color: #e43b44; background: #fff; padding: 0 var(--px);
    box-shadow: 0 calc(var(--px) * -1) 0 #2b1608, 0 var(--px) 0 #2b1608, calc(var(--px) * -1) 0 0 #2b1608, var(--px) 0 0 #2b1608, var(--px) calc(var(--px) * 2) 0 #2b1608; }
  body.stardew .tag { color: var(--accent); border: var(--px) solid currentColor; border-radius: 0; font-family: var(--font), monospace; letter-spacing: .04em; margin-right: 0; }
`