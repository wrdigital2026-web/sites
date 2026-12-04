// Personalidade do movimento: sóbria. Uma curva, entradas curtas, sem repique.
const EASE = 'power3.out';

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) start();

async function start() {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
  gsap.registerPlugin(ScrollTrigger);
  const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.85;

  gsap.utils.toArray<HTMLElement>('[data-reveal]').filter(below).forEach((section) => {
    gsap.fromTo(section, { opacity: 0, y: 32 }, {
      opacity: 1, y: 0, duration: 0.6, ease: EASE, clearProps: 'opacity,transform',
      scrollTrigger: { trigger: section, start: 'top 88%', once: true },
    });
  });

  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((node) => {
    const match = node.textContent!.trim().match(/^([0-9]+)(.*)$/);
    if (!match || !below(node)) return;
    const [, digits, suffix] = match;
    const value = { n: 0 };
    node.textContent = `0${suffix}`;
    gsap.to(value, {
      n: Number(digits), duration: 1.2, ease: EASE, snap: { n: 1 },
      onUpdate: () => { node.textContent = `${value.n}${suffix}`; },
      scrollTrigger: { trigger: node, start: 'top 90%', once: true },
    });
  });

  gsap.utils.toArray<HTMLElement>('[data-process]').filter(below).forEach((list) => {
    gsap.fromTo(list.querySelectorAll('li'), { '--elo': 0 }, {
      '--elo': 1, duration: 0.45, ease: EASE, stagger: 0.12,
      scrollTrigger: { trigger: list, start: 'top 80%', once: true },
    });
  });
}
