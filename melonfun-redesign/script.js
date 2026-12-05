// Melon Fun Events: hero crossfade, section entrances, and the running-order builder.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- hero: slow crossfade between pictures, caption follows ---- */
  const room = document.querySelector('.hero__room');
  if (room && !reduce) {
    const imgs = [...room.querySelectorAll('img')];
    const cap = room.querySelector('.hero__cap');
    let i = 0, timer = null;
    const step = () => {
      imgs[i].classList.remove('is-on');
      i = (i + 1) % imgs.length;
      imgs[i].classList.add('is-on');
      cap.textContent = imgs[i].dataset.cap;
    };
    const play = () => { if (!timer) timer = setInterval(step, 5600); };
    const stop = () => { clearInterval(timer); timer = null; };
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : play()));
    play();
  }

  /* ---- entrances: the parts of each section rise in turn ---- */
  const rise = [...document.querySelectorAll('[data-rise]')];
  const groups = new Map();
  rise.forEach((el) => {
    const sec = el.closest('section, header, footer') || document.body;
    const n = groups.get(sec) || 0;
    el.style.setProperty('--d', `${Math.min(n, 6) * 75}ms`);
    groups.set(sec, n + 1);
  });
  document.querySelectorAll('.slip').forEach((el, n) => el.style.setProperty('--d', `${n * 80}ms`));

  const show = (el) => el.classList.add('is-in');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    rise.forEach((el) => (el.closest('.hero') ? setTimeout(() => show(el), 60) : io.observe(el)));
    const slips = document.querySelector('.slips');
    if (slips) io.observe(slips);
    const vip = document.querySelector('.vip');
    if (vip) new IntersectionObserver(([e]) => e.isIntersecting && vip.classList.add('in-view'), { threshold: 0.2 }).observe(vip);
  } else {
    rise.forEach(show);
    document.querySelector('.slips')?.classList.add('is-in');
  }

  /* ---- the running order ---- */
  const P = {
    dj: ['assets/dj-turntable.webp', 1024, 683, 'Hands on a DJ controller', '40% 50%'],
    table: ['assets/digital-photograph-children-s-birthday-party-dining.jpg', 3000, 2019, 'Children at a birthday table', '28% 60%'],
    cake: ['assets/digital-photograph-children-s-birthday-party-dining.jpg', 3000, 2019, 'Birthday cakes with candles', '62% 70%'],
    rabbit: ['assets/zan-zig-performing-with-rabbit-and-roses.jpg', 1721, 2567, 'A magician holding up a white rabbit', '25% 25%'],
    doves: ['assets/zan-zig-performing-with-rabbit-and-roses.jpg', 1721, 2567, 'Two white doves in flight', '8% 42%'],
    silk: ['assets/tim-barnes-the-magician-pulls-a-rabbit.jpg', 1473, 1393, 'A magician with a microphone on stage', '40% 30%'],
    balloon: ['assets/balloon-animal-guy-in-washington-square-park.jpg', 1920, 1775, 'A balloon twister with a child', '45% 50%'],
    twister: ['assets/woman-with-tops-of-balloon-animals-2769956080.jpg', 1920, 1292, 'An entertainer holding balloons', '42% 50%'],
    bubble: ['assets/louis-pearl-the-amazing-bubble-man-performs.jpg', 1920, 1139, 'A giant bubble at a show', '62% 40%'],
    dance: ['assets/digital-photograph-efstathia-peter-spiropoulos-dancing-weddi.jpg', 2153, 3000, 'A couple dancing at a reception', '50% 30%'],
    dance2: ['assets/digital-photograph-efstathia-peter-spiropoulos-dancing-weddi.jpg', 2153, 3000, 'Guests on the dance floor', '85% 40%'],
  };
  const ORDERS = {
    kids: { label: "kid's birthday", hours: 'two-hour', moments: [
      [0, 'Guests arrive', "Kids' DJ music is on and the face-painting table opens.", 'dj'],
      [15, 'The MC opens', 'Games and a freeze dance to bring everyone into one room.', 'table'],
      [40, 'Magic show', 'The rabbit and the doves make their entrance.', 'rabbit'],
      [70, 'Balloons', 'One balloon for every child, made in front of them.', 'balloon'],
      [90, 'Cake', 'The MC gathers everyone for the song.', 'cake'],
      [105, 'Bubbles and one more dance', 'A bubble show, then the last song.', 'bubble'],
      [120, 'Goodbyes', 'Face painting closes, balloons go out the door.', 'twister'],
    ] },
    milestone: { label: 'milestone birthday', hours: 'four-hour', moments: [
      [0, 'Doors and drinks', 'The bar opens and the DJ keeps the music low.', 'dj'],
      [30, 'Grand entrance', 'Lights down, fog up, the guest of honour walks in.', 'bubble'],
      [45, 'Dinner music', 'Quiet enough to talk across the table.', 'dj'],
      [105, 'Speeches and toasts', 'The MC runs the order and hands over the microphone.', 'silk'],
      [135, 'A magic set', 'Ten minutes nobody at the table will explain.', 'doves'],
      [150, 'Dance floor opens', 'Lighting up, music up.', 'dance'],
      [240, 'Last song', 'The DJ takes requests for the final one.', 'dance2'],
    ] },
    wedding: { label: 'wedding', hours: 'five-hour', moments: [
      [0, 'Ceremony music', 'Guests seated, the processional on cue.', 'dj'],
      [45, 'Cocktail hour', 'Background music while photos are taken.', 'dj'],
      [105, 'The couple arrives', 'The MC announces the entrance to the room.', 'silk'],
      [120, 'Dinner and speeches', 'The MC keeps speeches in order and on time.', 'table'],
      [195, 'First dance', 'The song you chose, the lights you wanted.', 'dance'],
      [210, 'Everyone dances', 'The DJ reads the room until the end.', 'dance2'],
      [300, 'Send-off', 'One last song for the door.', 'bubble'],
    ] },
    private: { label: 'private party', hours: 'three-hour', moments: [
      [0, 'Arrivals', 'Background music and a drink at the door.', 'dj'],
      [20, 'Welcome', 'The host says hello and sets the evening up.', 'silk'],
      [60, 'Magic', 'Close-up between courses, or one stage set.', 'rabbit'],
      [90, 'Balloons or face painting', 'If the kids came too.', 'twister'],
      [120, 'Music for dancing', 'The DJ turns it up.', 'dance'],
      [180, 'Good night', 'Lights up, last song.', 'dance2'],
    ] },
  };

  const form = document.querySelector('.plan__controls');
  const list = document.getElementById('moments');
  const bar = document.querySelector('.progress span');
  const summary = document.getElementById('plan-summary');
  const mail = document.getElementById('plan-mail');
  if (!form || !list) return;

  const fmt = (mins) => {
    const h24 = Math.floor(mins / 60) % 24, m = mins % 60;
    const h = ((h24 + 11) % 12) + 1;
    return `${h}:${String(m).padStart(2, '0')} ${h24 < 12 ? 'am' : 'pm'}`;
  };

  const render = (animate) => {
    const occ = form.occ.value;
    const start = Number(form.start.value);
    const o = ORDERS[occ];
    const html = o.moments.map(([t, title, text, pic]) => {
      const [src, w, h, alt, pos] = P[pic];
      return `<li><h3>${fmt(start + t)} · ${title}</h3><p>${text}</p><img src="${src}" width="${w}" height="${h}" alt="${alt}" loading="lazy" style="object-position:${pos}"></li>`;
    }).join('');
    const put = () => {
      list.innerHTML = html;
      list.scrollLeft = 0;
      updateBar();
      list.classList.remove('is-swapping');
    };
    if (animate && !reduce) { list.classList.add('is-swapping'); setTimeout(put, 220); } else put();

    const end = start + o.moments[o.moments.length - 1][0];
    summary.textContent = `A ${o.hours} ${o.label}, ${fmt(start)} to ${fmt(end)}. Send it to Margie with your date and Margie will reply with a quote.`;
    const body = [
      `Hi Margie,`, ``, `I'd like a quote for a ${o.label} starting at ${fmt(start)}.`, ``,
      `Date:`, `Venue and city:`, `Number of guests (and ages):`, ``, `The running order I'm picturing:`,
      ...o.moments.map(([t, title]) => `${fmt(start + t)}  ${title}`),
    ].join('\n');
    mail.href = `mailto:marjDran@hotmail.com?subject=${encodeURIComponent(`Quote: ${o.label}, ${fmt(start)}`)}&body=${encodeURIComponent(body)}`;
  };

  const updateBar = () => {
    const max = list.scrollWidth - list.clientWidth;
    const shown = list.clientWidth / list.scrollWidth;
    const done = max > 0 ? list.scrollLeft / max : 1;
    bar.style.transform = `scaleX(${Math.min(1, shown + (1 - shown) * done)})`;
  };

  form.addEventListener('change', () => render(true));
  list.addEventListener('scroll', updateBar, { passive: true });
  addEventListener('resize', updateBar);
  document.querySelectorAll('.plan__arrows .sq').forEach((b) =>
    b.addEventListener('click', () => list.scrollBy({ left: Number(b.dataset.dir) * 312, behavior: reduce ? 'auto' : 'smooth' })));
  render(false);
})();
