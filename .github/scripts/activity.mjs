// The only input is GitHub's calendar and public, non-fork repository metadata.
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const query = `query Calendar($login: String!) {
  user(login:$login) {
    contributionsCollection {
      totalPullRequestContributions
      totalCommitContributions
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date weekday contributionCount } }
      }
    }
    repositories(first:100, privacy:PUBLIC, ownerAffiliations:[OWNER], isFork:false,
                 orderBy:{field:PUSHED_AT,direction:DESC}) {
      nodes { languages(first:10, orderBy:{field:SIZE,direction:DESC}) { edges { size node { name } } } }
    }
  }
}`;

async function fetchProfile() {
  const login = process.env.GITHUB_REPOSITORY_OWNER;
  const token = process.env.GITHUB_TOKEN;
  if (!login || !token) throw new Error('Missing Actions context');
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch('https://api.github.com/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ query, variables: { login } }),
        signal: AbortSignal.timeout(20000)
      });
      if (!res.ok) throw new Error(`GitHub returned HTTP ${res.status}`);
      const body = await res.json();
      if (body.errors || !body.data?.user) throw new Error(body.errors?.[0]?.message || 'No account data');
      return body.data.user;
    } catch (err) {
      if (attempt === 3) throw err;
      await new Promise(resolve => setTimeout(resolve, attempt * 3000));
    }
  }
}

const escape = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const label = (x,y,s,size,color,anchor='start',weight=500) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${color}" font-weight="${weight}">${escape(s)}</text>`;
const month = iso => new Date(iso).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});

function render({ contributionsCollection: collection, repositories }, compact = false) {
  const { weeks, totalContributions } = collection.contributionCalendar;
  const days = weeks.flatMap(w => w.contributionDays);
  if (!days.length) throw new Error('Missing calendar');
  const active = days.filter(d => d.contributionCount > 0);
  const max = Math.max(1,...days.map(d => d.contributionCount));
  let best = 0, streak = 0;
  for (const d of days) {
    if (d.contributionCount > 0) streak++;
    else if (d !== days.at(-1)) streak = 0; // The current day isn't over yet.
    best = Math.max(streak,best);
  }
  const bytes = new Map();
  for (const repo of repositories.nodes) {
    for (const {size,node:{name}} of repo.languages.edges) bytes.set(name,(bytes.get(name)||0)+size);
  }
  const top = Array.from(bytes).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([n])=>n).join('  /  ');
  const metrics = [[totalContributions,'Contributions'],[active.length,'Active days'],[streak,'Current streak'],[best,'Best streak']];
  const colors = ['#77f7ea','#83c9ff','#cbabff','#ff9db0'];
  const width = compact ? 620 : 1080;
  const height = compact ? 504 : 408;
  const svg = [`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img">
  <title>GitHub activity from ${month(days[0].date)} to ${month(days.at(-1).date)}</title>
  <desc>${totalContributions} contributions on ${active.length} days. Current streak ${streak} ${streak===1?"day":"days"}. Best streak in this period ${best} ${best===1?"day":"days"}. Taller buildings represent more contributions per day on a logarithmic scale.</desc>
  <defs>
    <linearGradient id="bg" x2="1" y2=".35"><stop stop-color="#081a30"/><stop offset=".55" stop-color="#0b1d35"/><stop offset="1" stop-color="#0e2e3b"/></linearGradient>
    <g id="tile"><path d="M0 0h16l-8 7H-8Z" fill="#253255" stroke="#35466c" stroke-width=".7"/></g>
  </defs>
  <style>
    text{font-family:Arial,Helvetica,sans-serif}
    @media (prefers-reduced-motion:no-preference) {
      .pulse{animation:blink 3s ease-in-out infinite}
      @keyframes blink{50%{opacity:.26}}
      .rise{animation:build .85s cubic-bezier(.19,.7,.31,1) var(--start) both; transform-origin:0 7px}
      @keyframes build{from{transform:scaleY(.04)}to{transform:scaleY(1)}}
      .windows{animation:lights 6s ease-in-out var(--start) infinite}
      @keyframes lights{0%,35%,100%{opacity:.54}17%{opacity:1}}
      .ground{animation:scan 9s ease-in-out infinite}
      @keyframes scan{0%,65%,100%{opacity:.78}36%{opacity:1}}
    }
  </style>
  <rect width="${width}" height="${height}" rx="23" fill="url(#bg)"/>
  <path d="M${compact?"28 398h564":"38 338h1004"}" stroke="#3e3a62"/>`];
  metrics.forEach(([n,title],i) => {
    const x = compact ? 155+310*(i%2) : 135+270*i;
    const y = compact && i>1 ? 103 : 0;
    svg.push(label(x,58+y, n+(i>1 ? (n===1?' day':' days') : ''),43,colors[i],'middle',700),
             label(x,91+y,title,23,'#e2e6ff','middle'));
    if(compact ? i%2 : i) svg.push(`<path d="M${x-(compact?155:135)} ${y+28}v64" stroke="#394164"/>`);
  });
  // A week runs from the rear of the city toward the viewer. Draw back to front.
  if(compact) svg.push('<g transform="translate(0 115) scale(.574 .84)">');
  const step = 924 / Math.max(weeks.length,1);
  for (let day=0; day<7; day++) {
    weeks.forEach((week,i) => {
      const d = week.contributionDays.find(item => item.weekday === day);
      if (!d) return;
      const x = Math.round(106+i*step-9*day);
      const y = 209+day*9;
      const n = d.contributionCount;
      if(!n) { svg.push(`<use class="ground" style="animation-delay:-${((weeks.length-i)*.13).toFixed(2)}s" href="#tile" x="${x}" y="${y}"/>`); return; }
      const strength = Math.log1p(n)/Math.log1p(max);
      const h = Math.round(9 + strength*78);
      const [roof,front,side] = strength>.8 ? ['#ffe19d','#ff7867','#be3958']
        : strength>.56 ? ['#ff99da','#d74aa4','#672674']
        : strength>.32 ? ['#baa5ff','#8060eb','#4635a7']
        : ['#76fff2','#1bbcc8','#13547f'];
      svg.push(`<g transform="translate(${x} ${y})"><title>${d.date} · ${n}</title>
        <g class="rise" style="--start:${(i*.036+day*.04).toFixed(2)}s">
        <path d="M-8 7H8v-${h}H-8Z" fill="${front}"/><path d="M8 7l8-7v-${h}l-8 7Z" fill="${side}"/>
        <path d="M0 -${h}h16l-8 7H-8Z" fill="${roof}"/>`);
      if(h>26) svg.push(`<path class="windows" d="M-5 2v-${h-10}m5 0v${h-10}m5 0v-${h-10}" stroke="${roof}" stroke-width="1.8" stroke-dasharray="2 4" opacity=".65"/>`);
      if(strength>.67) svg.push(`<circle class="pulse" cx="4" cy="-${h+5}" r="2.6" fill="#fff1b0" style="animation-delay:-${i%5*.6}s"/>`);
      svg.push('</g></g>');
    });
  }
  if(compact) svg.push('</g>',
    label(27,377,month(days[0].date),20,'#b1c3e7'),
    label(593,377,month(days.at(-1).date),20,'#b1c3e7','end'),
    label(310,439,`${collection.totalCommitContributions} commits · ${collection.totalPullRequestContributions} pull requests`,25,'#eef4ff','middle'),
    label(310,478,top ? 'Top languages · '+top : '',21,'#92e6f1','middle'),'</svg>');
  else svg.push(label(38,313,month(days[0].date),19,'#b1c3e7'),
           label(540,313,'One block per day',19,'#b1c3e7','middle'),
           label(1042,313,month(days.at(-1).date),19,'#b1c3e7','end'),
           label(38,382,`${collection.totalCommitContributions} commits   ·   ${collection.totalPullRequestContributions} pull requests`,22,'#eef4ff'),
           label(1042,382,top ? 'Top languages   ·   '+top : '',21,'#92e6f1','end'),'</svg>');
  return svg.join('\n');
}

const profile = await fetchProfile();
await mkdir('dist', { recursive:true });
await writeFile('dist/activity.svg',render(profile));
await writeFile('dist/activity-mobile.svg',render(profile,true));

// Keep the public contribution grid readable without motion. Apply this only
// to the two SVG files created by the previous step in the same build.
for (const name of ['github-snake.svg','github-snake-dark.svg']) {
  const path = 'dist/' + name;
  const snake = await readFile(path, 'utf8');
  if (!snake.includes('</style>')) throw new Error('Missing snake stylesheet');
  const reduced = '@media(prefers-reduced-motion:reduce){*{animation:none!important}.s,.u{display:none}}';
  if (!snake.includes(reduced)) await writeFile(path, snake.replace('</style>', reduced+'</style>'));
}
