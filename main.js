const projects = [
  {
    title: 'Personal AI',
    name: 'Personal AI Knowledge Assistant',
    chapter: 'Self-hosted AI / Android',
    line: 'Answers from your notes in under a second.',
    src: 'https://portfolio.es9.app/pigeon_post_3_screens.png',
    stack: 'Java · Android · Spring Boot · PostgreSQL · pgvector · nomic-embed-text · Llama 3',
    details: [
      'I built a retrieval-augmented generation (RAG) system that connects an Android app to a Spring Boot REST API. It uses nomic-embed-text to index notes, pgvector to find relevant passages and Llama 3 to answer questions.',
      'I optimized semantic search and inference to run in under a second on self-hosted edge hardware. JWT authentication and refresh tokens keep each user’s notes separate.',
      'I deployed the backend with Docker, PostgreSQL, Ollama and Cloudflare Tunnel.',
    ],
  },
  {
    title: 'NUA',
    name: 'NUA (Node UniFi API)',
    chapter: 'Network management',
    line: 'Control device access and bandwidth in real time.',
    src: 'https://portfolio.es9.app/NUA_portfolio_3_screens.png',
    stack: 'Node.js · React · Express · Prisma ORM · SQLite',
    details: [
      'I built a dashboard for isolating devices, setting bandwidth limits, applying traffic rules and blocking specific sites. The server authenticates with the UniFi Controller REST APIs and applies policy changes in real time.',
      'Scheduled cron jobs enforce time limits, save device state and switch network access on or off automatically.',
    ],
    note: 'Works only with UniFi Cloud Gateways.',
  },
  {
    title: 'Northtown',
    name: 'Northtown Company Website',
    chapter: 'Product catalog / Next.js',
    line: '100+ pages with sub-second load times.',
    src: 'https://portfolio.es9.app/nt_portfolio_3_screens.png',
    stack: 'Next.js · React · JavaScript · Tailwind CSS · Vercel',
    details: [
      'I built the site from scratch with dynamic product showcases and a site-wide dark theme. Static generation and incremental regeneration (SSG and ISR) keep pages fast and help search engines index the catalog.',
      'I built a library of reusable components so the client can rearrange pages and change featured products without a developer.',
    ],
    note: 'Products and datasheets may be outdated. Do not use them as a reference.',
  },
  {
    title: 'Claims Gifts',
    name: 'Claims Gifts',
    chapter: 'Event planning',
    line: 'Claim a gift or split the cost.',
    src: 'https://portfolio.es9.app/claims_gifts_portfolio_3_screens.png',
    stack: 'React · DaisyUI · Firebase · React Router',
    details: [
      'Invitations, wish lists and guest coordination live in one place. Guests can see which gifts others have claimed, avoid duplicate purchases and share the cost of larger gifts.',
      'Organizers can track progress, manage participants, search lists and export who’s buying what for offline use.',
    ],
  },
  {
    title: 'Chic Wordle',
    name: 'Chic Wordle Multiplayer',
    chapter: 'Real-time multiplayer',
    line: 'Play with friends beyond the daily word.',
    src: 'https://portfolio.es9.app/chic_wordle_portfolio_3_screens.png',
    stack: 'Java · Spring Boot · TypeScript · JavaScript · WebSockets',
    details: [
      'I built a themed word game that keeps going after the word of the day. Friends can play together and chat in real time, or players can practice solo with randomly generated words.',
    ],
  },
  {
    title: 'Music\nBookings',
    name: 'Small Business Booking Website',
    chapter: 'Private client / Small business',
    line: 'A static website with built-in booking.',
    src: 'https://artresume.web.app/assets/jmarx_music_portfolio_3_screens-bc5f3c56.png',
    details: ['I built a static website for a small business so customers can book directly through the site. This was a private client contract.'],
  },
  {
    title: 'Property\nBookings',
    name: 'Private Property Websites',
    chapter: 'Property showcases',
    line: 'Explore a property and book a stay.',
    src: 'https://artresume.web.app/assets/beach_front_portfolio_3_screens-2a2414db.png',
    details: ['I built custom websites where private owners can showcase their properties and guests can make bookings.'],
  },
  {
    title: 'AI Shopping\nList',
    name: 'AI Shopping List',
    chapter: 'AI / Browser storage',
    line: 'Recipe ideas from your shopping list.',
    src: 'https://artresume.web.app/assets/react_ai_shop_list_portfolio_3_screens-7a387d10.png',
    details: ['Shoppers can edit and save lists in their browser. A language model suggests recipes and additional items to buy.'],
  },
  {
    title: 'Local\nBusiness',
    name: 'Independent Business Landing Pages',
    chapter: 'Client websites',
    line: 'Read Yelp reviews and get in touch.',
    src: 'https://artresume.web.app/assets/mobile_detail_portfolio_3_screens-13d743b1.png',
    details: ['I built landing pages for independent businesses that bring Yelp reviews and contact options together so potential customers can reach the business directly.'],
  },
];

const playbackSeconds = 10;
const profile = { chapter: 'Software Engineer', title: 'Arthur\nModyman' };
const slides = [
  {
    ...profile,
    line: `Nine projects in ${playbackSeconds} seconds.`,
    src: 'photos/art-439kb.jpg',
    positionX: .72,
    positionY: .4,
  },
  ...projects,
  { ...profile, line: 'Want the full story?', src: projects[2].src },
];

const $ = selector => document.querySelector(selector);
const canvas = $('#canvas');
const ctx = canvas.getContext('2d', { alpha: false });
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const details = $('#details');
const more = $('#more');
const play = $('#play');
const playLabel = play.textContent;
const photos = slides.map(({ src }) => {
  const photo = new Image();
  photo.onload = () => { if (photo === photos[current] && !frame) draw(current); };
  photo.src = src;
  return photo;
});

let current = 0, frame = 0, timer;
let x = .5, y = .5;
const bars = slides.map((slide, index) => {
  const bar = document.createElement('button');
  bar.title = slide.name || (index === 0 ? 'Introduction' : 'Full portfolio');
  bar.setAttribute('aria-label', bar.title);
  bar.onclick = () => {
    stop();
    if (index !== current) show(index);
  };
  return $('#track').appendChild(bar);
});

// Pause on press so autoplay can't switch projects before the click fires.
more.addEventListener('pointerdown', stop);
more.addEventListener('focus', stop);
more.onclick = () => {
  stop();
  const project = slides[current];
  $('#project-name').textContent = project.name;
  $('#stack').textContent = project.stack || '';
  $('#note').textContent = project.note || '';
  $('#description').replaceChildren(...project.details.map(text => {
    const p = document.createElement('p');
    p.textContent = text;
    return p;
  }));
  const preview = $('#preview');
  preview.alt = project.name + ' screenshots';
  preview.hidden = false;
  preview.onerror = () => { preview.hidden = true; };
  preview.src = project.src;
  details.showModal();
  details.scrollTop = 0;
};

function caption() {
  const { chapter, title, line, details } = slides[current];
  document.body.classList.toggle('intro', current === 0);
  $('#chapter').textContent = chapter;
  $('h1').textContent = title;
  $('#line').textContent = line;
  more.hidden = !details;
  $('#work').hidden = current !== slides.length - 1;
  $('#count').textContent = `${String(current + 1).padStart(2, '0')} / ${slides.length}`;
  bars.forEach((bar, i) => bar.setAttribute('aria-current', String(i === current)));
  if (!reduced) $('#copy').animate([
    { opacity: 0, transform: 'translateY(18px)' },
    { opacity: 1, transform: 'translateY(0)' },
  ], { duration: timer ? 240 : 550, easing: 'ease-out' });
}

// Use local artwork for slides without a loaded screenshot.
function backdrop(i) {
  const art = document.createElement('canvas');
  art.width = 1440;
  art.height = 960;
  const brush = art.getContext('2d');
  const sky = brush.createLinearGradient(0, 0, 0, 960);
  sky.addColorStop(0, ['#19255b', '#063744', '#32195a', '#672534', '#1c2755'][i]);
  sky.addColorStop(.76, ['#ff9563', '#62deca', '#cf86fc', '#ffc172', '#84b2ef'][i]);
  brush.fillStyle = sky;
  brush.fillRect(0, 0, 1440, 960);
  brush.fillStyle = '#fff0bd';
  brush.beginPath();
  brush.arc(1000 - i * 60, 400, 145, 0, Math.PI * 2);
  brush.fill();
  for (let layer = 0; layer < 5; layer++) {
    brush.fillStyle = '#10152970';
    brush.beginPath();
    brush.moveTo(0, 960);
    for (let u = 0; u <= 1440; u += 4) {
      brush.lineTo(u, 540 + layer * 72 + 75 * Math.sin(u / 220 + i + layer)
        + 28 * Math.sin(u / 73 + layer * 2));
    }
    brush.lineTo(1440, 960);
    brush.fill();
  }
  return art;
}
const art = Array.from({ length: 5 }, (_, i) => backdrop(i));

// Sample the original zoom-blur kernel with scaled canvas draws around the click.
// This works from file:// without Three.js, GSAP or the CodePen helper.
function draw(index, strength = 0, opacity = 1) {
  const img = photos[index].naturalWidth ? photos[index] : art[index % art.length];
  const { width: w, height: h } = canvas;
  // Clear the previous frame behind transparent areas of the PNGs.
  if (strength === 0) ctx.clearRect(0, 0, w, h);
  const fit = Math.max(w / img.width, h / img.height);
  const { positionX = .5, positionY = .5 } = slides[index];
  const left = (w - img.width * fit) * positionX;
  const top = (h - img.height * fit) * positionY;
  const samples = strength ? 16 : 1;
  for (let i = 0; i < samples; i++) {
    const t = (i + .5) / samples;
    const zoom = strength < 0 ? 1 - strength * t : 1 / (1 - t * strength);
    const weight = samples === 1 ? 1 : 6 * t * (1 - t) / samples;
    ctx.globalAlpha = opacity * weight;
    ctx.drawImage(img, left * zoom + x * w * (1 - zoom),
      top * zoom + y * h * (1 - zoom),
      img.width * fit * zoom, img.height * fit * zoom);
  }
  ctx.globalAlpha = 1;
}

function show(index) {
  const previous = current;
  current = (index + slides.length) % slides.length;
  caption();
  cancelAnimationFrame(frame);
  const start = performance.now();
  const duration = timer ? 380 : 850;
  function animate(now) {
    const t = reduced ? 1 : Math.max(0, Math.min(1, (now - start) / duration));
    if (t >= 1) {
      frame = 0;
      draw(current);
      return;
    }
    const p = 1 - (1 - t) ** 3;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = 'lighter';
    draw(previous, p, 1 - p);
    draw(current, p - 1, p);
    ctx.globalCompositeOperation = 'source-over';
    frame = requestAnimationFrame(animate);
  }
  animate(start);
}

function stop() {
  clearTimeout(timer);
  timer = null;
  play.textContent = playLabel;
}

play.onclick = () => {
  if (timer) return stop();
  play.textContent = '■ Stop';
  // Give the intro and nine projects equal time, then hold the closing link.
  const start = performance.now();
  const slideMs = playbackSeconds * 1000 / (slides.length - 1);
  function schedule(index) {
    // Measure from Play so a late frame doesn't delay the rest of the tour.
    const delay = start + index * slideMs - performance.now();
    timer = setTimeout(() => {
      show(index);
      if (index === slides.length - 1) stop();
      else schedule(index + 1);
    }, delay);
  }
  schedule(1);
  if (current) show(0);
};

function step(direction, event) {
  if (details.open) return;
  stop();
  if (event) {
    x = event.clientX / innerWidth;
    y = event.clientY / innerHeight;
  }
  show(current + direction);
}

canvas.onclick = event => step(1, event);
$('#prev').onclick = event => step(-1, event);
$('#next').onclick = event => step(1, event);
document.addEventListener('keydown', event => {
  if (['ArrowRight', 'ArrowDown'].includes(event.key)) step(1);
  if (['ArrowLeft', 'ArrowUp'].includes(event.key)) step(-1);
});

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  draw(current);
}
window.addEventListener('resize', resize);
resize();
caption();

console.log(`Click effect credits go to:\thttps://codepen.io/collection/AGZywR`);
