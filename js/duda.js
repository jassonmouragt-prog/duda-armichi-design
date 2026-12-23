/* Duda Armichi Design: animações em GSAP.
   As animações rodam também com "movimento reduzido" ligado, a pedido.
   O botão "Pausar movimento" no rodapé para tudo o que se repete sozinho. */
{
gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, MorphSVGPlugin, Draggable, InertiaPlugin, Physics2DPlugin, CustomEase);
ScrollTrigger.config({ ignoreMobileResize: true });
CustomEase.create("cola", "M0,0 C0.16,0 0.2,1.12 0.46,1.06 0.66,1.01 0.7,1 1,1"); // adesivo assentando
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const cel = matchMedia("(max-width:760px)").matches;
const loops = [];
const loop = t => (loops.push(t), t);

/* faixa que acelera com a rolagem */
$("#fita").innerHTML = "<span>identidade visual / design de posts /</span>".repeat(12);
const fita = loop(gsap.to("#fita", { xPercent: -50, duration: 38, ease: "none", repeat: -1 }));
ScrollTrigger.create({ onUpdate: s => {
  if (fita.paused()) return;
  gsap.to(fita, { timeScale: 1 + Math.min(7, Math.abs(s.getVelocity()) / 350), duration: .2, overwrite: true });
  gsap.to(fita, { timeScale: 1, duration: 1.2, delay: .25 });
} });

/* ---------- abertura: o nome nasce como vetor, é redimensionado e ganha cor ---------- */
const traco = $$(".let .o path");
gsap.set(".let .f path", { opacity: 0 });
gsap.set(".nome", { transformOrigin: "0 0", scale: cel ? .72 : .6 });
gsap.timeline({ defaults: { ease: "power3.out" } })
  .from(traco, { drawSVG: "0%", duration: 1.1, stagger: .05, ease: "power2.inOut" }, .1)
  .from(".caixa", { autoAlpha: 0, duration: .2 }, .9)
  .from(".caixa i", { scale: 0, duration: .3, stagger: .05, ease: "back.out(3)" }, .9)
  .from(".cur", { x: 260, y: 200, autoAlpha: 0, duration: .7 }, .6)
  .to(".nome", { scale: 1, duration: .95, ease: "power4.inOut" }, 1.35)
  .to(".let .f path", { opacity: 1, duration: .25, stagger: .09, ease: "none" }, 1.95)
  .to(traco, { opacity: 0, duration: .4 }, 2.4)
  .to(".caixa", { autoAlpha: 0, duration: .3 }, 2.7)
  .to(".cur", { x: cel ? -90 : 40, y: cel ? 30 : 90, duration: .9, ease: "power2.inOut" }, 2.6)
  .to(".cur", { autoAlpha: 0, duration: .3 }, 3.6)
  .from(".flor svg", { scale: 0, rotation: -160, duration: 1.3, ease: "back.out(1.3)" }, .35)
  .from(".foto img", { yPercent: 105, rotation: 7, duration: 1.15, ease: "cola" }, .75)
  .from(".diz > *", { y: 34, autoAlpha: 0, duration: .7, stagger: .09 }, .5)
  .from(".ticket svg, .ticket p", { scale: 2.1, rotation: 24, autoAlpha: 0, duration: .5, ease: "power4.in" }, 1.75)
  .fromTo(".foto", { y: 0 }, { y: 9, duration: .08, yoyo: true, repeat: 1, ease: "none" }, 2.25) // impacto do carimbo
  .from(".tk", { drawSVG: "0%", duration: 1, ease: "power2.inOut" }, 2.2)
  .from(".hf svg", { scale: 0, rotation: -120, duration: .8, stagger: .12, ease: "back.out(2.2)" }, 1.5);

loop(gsap.to(".hf1 path", { rotation: 360, svgOrigin: "50 50", duration: 22, ease: "none", repeat: -1 }));
loop(gsap.to(".hf2 path", { rotation: -360, svgOrigin: "50 50", duration: 17, ease: "none", repeat: -1 }));
loop(gsap.to(".hf3 path", { scale: .6, rotation: 45, svgOrigin: "50 50", duration: 1.1, ease: "sine.inOut", repeat: -1, yoyo: true }));
loop(gsap.to("#florG", { rotation: 360, svgOrigin: "50 50", duration: 70, ease: "none", repeat: -1 }));

/* o ponteiro mexe nas camadas */
if (matchMedia("(hover:hover)").matches) {
  const cam = [[".foto", -14], [".ticket", 26], [".hf1", 44], [".hf2", 36], [".hf3", 60]].map(([s, f]) => [gsap.quickTo(s, "x", { duration: .8, ease: "power3" }), f]);
  $(".hero").addEventListener("pointermove", e => cam.forEach(([q, f]) => q((e.clientX / innerWidth - .5) * f)));
}

/* a flor cresce até virar o fundo da próxima cena */
gsap.timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "+=110%", pin: true, scrub: .6 }, defaults: { ease: "none" } })
  .to(".flor", { scale: 5.5, duration: .66, ease: "power2.in" }, 0)
  .to(".flor circle", { attr: { r: 40 }, duration: .5, ease: "power1.in" }, .12)
  .to(".foto", { yPercent: 95, duration: .5, ease: "power2.in" }, .14)
  .to(".fita", { yPercent: 110, duration: .2 }, .45)
  .to({}, { duration: .01 }, 1)
  .to(".nome", { yPercent: -230, duration: .45, ease: "power2.in" }, .16)
  .to(".ticket", { y: -innerHeight * 1.05, rotation: -50, duration: .55, ease: "power2.in" }, .1)
  .to(".diz", { xPercent: cel ? 0 : -130, autoAlpha: cel ? 0 : 1, duration: .5, ease: "power2.in" }, .05)
  .to(".hf", { y: -innerHeight, duration: .5, stagger: .04, ease: "power2.in" }, .1);

/* ---------- iguais viram únicos ---------- */
const frase = SplitText.create(".igual h2", { type: "words", wordsClass: "w", ignore: ".circ", aria: "none" });
const quad = $$(".q");
const ig = gsap.timeline({ scrollTrigger: { trigger: ".igual", start: "top top", end: "+=190%", pin: true, scrub: .7 } });
const meio = Math.max(1, frase.words.length - 3);
ig.fromTo(frase.words.slice(0, meio), { opacity: .22 }, { opacity: 1, duration: .3, stagger: .1, ease: "none" }, 0)
  .fromTo(".circ", { opacity: .22 }, { opacity: 1, duration: .3 }, 1.7)
  .from(".circ path", { drawSVG: "0%", duration: .9, ease: "power1.inOut" }, 1.75)
  .fromTo(frase.words.slice(meio), { opacity: .22 }, { opacity: 1, duration: .3, stagger: .1 }, 2.3)
  .from(".igual p", { autoAlpha: 0, y: 26, duration: .5 }, 2.7);
quad.forEach((p, i) => {
  const t = 1.05 + [5, 0, 8, 3, 10, 1, 6, 11, 2, 7, 4, 9][i] * .13;
  ig.to(p, { morphSVG: { shape: p.dataset.to, type: "rotational" }, fill: p.dataset.c, duration: .75, ease: "back.out(1.4)" }, t)
    .to(p.parentNode, { rotation: i % 2 ? 24 : -20, transformOrigin: "50% 50%", duration: 1.3, ease: "power1.out" }, t);
  loop(gsap.to(p, { scale: .9, transformOrigin: "50% 50%", duration: 1.1 + i % 4 * .2, ease: "sine.inOut", repeat: -1, yoyo: true, delay: i * .1 }));
});
gsap.from(quad.map(q => q.parentNode.parentNode)[0], { yPercent: 18, scale: .86, transformOrigin: "50% 100%", ease: "none", scrollTrigger: { trigger: ".igual", start: "top 90%", end: "top top", scrub: true } });
ig.to({}, { duration: .4 });

/* ---------- mundos: o símbolo de cada marca engole a tela ---------- */
const abre = SplitText.create(".abre h2", { type: "words,chars", aria: "auto" });
gsap.from(abre.chars, { yPercent: 120, rotation: () => gsap.utils.random(-50, 50), scale: .3, opacity: 0, duration: .8, stagger: { each: .035, from: "random" }, ease: "back.out(1.8)", scrollTrigger: { trigger: ".palco", start: "top 55%", toggleActions: "play none none reverse" } });
const mundos = $$(".mundo");
const mu = gsap.timeline({ scrollTrigger: { trigger: ".palco", start: "top top", end: () => "+=" + innerHeight * (cel ? 5.6 : 6.4), pin: true, scrub: .7, invalidateOnRefresh: true }, defaults: { ease: "none" } });
const voo = [{ xPercent: 70, yPercent: -90, rotation: 28 }, { xPercent: -110, yPercent: 110, rotation: -46 }, { xPercent: 110, yPercent: 90, rotation: 40 }];
const pouso = [[-2, -5, 4], [1.5, 4, -5], [-3, 5, -3], [2, -6, 5]];
mundos.forEach((m, i) => {
  const q = s => $$(s, m), t = i * 1.85 + .25, g = $(".flood g", m);
  const nome = SplitText.create($("h3", m), { type: "words,chars", aria: "auto" });
  gsap.set(q(".mi"), { autoAlpha: 0 });
  mu.fromTo(g, { scale: 0, rotation: -120, svgOrigin: "0 0" }, { scale: 2.6, rotation: 40, svgOrigin: "0 0", duration: .8, ease: "power2.in" }, t)
    .fromTo($("circle", g), { attr: { r: 0 } }, { attr: { r: 48 }, duration: .45, ease: "power1.in" }, t + .38)
    .set(q(".mi"), { autoAlpha: 1 }, t + .55);
  q("figure").forEach((f, k) => mu.fromTo(f, { ...voo[k], scale: .55, autoAlpha: 0 }, { xPercent: 0, yPercent: 0, rotation: pouso[i][k], scale: 1, autoAlpha: 1, duration: .55, ease: "power3.out" }, t + .56 + k * .1));
  mu.from(nome.chars, { yPercent: 130, rotation: 22, opacity: 0, duration: .32, stagger: .018, ease: "back.out(1.7)" }, t + .58)
    .from(q(".tipo,.conc,.lk"), { x: -46, autoAlpha: 0, duration: .3, stagger: .06, ease: "power2.out" }, t + .72)
    .from(q(".chips li"), { scale: 0, duration: .25, stagger: .04, ease: "back.out(3)" }, t + .85)
    .from(q(".st"), { scale: 0, rotation: k => k % 2 ? 90 : -90, autoAlpha: 0, duration: .3, stagger: .06, ease: "back.out(2)" }, t + .95)
    .to(q(".mc"), { y: -18, duration: .8 }, t + 1.15);
  if (i < mundos.length - 1) mu.to(q(".mi"), { scale: .86, rotation: i % 2 ? 3 : -3, duration: .6, ease: "power1.in" }, t + 1.88).set(q(".mi"), { autoAlpha: 0 }, t + 2.62);
  q(".st").forEach((s, k) => {
    const v = s.tagName === "IMG" ? s : $("path", s);
    if (v !== s) loop(gsap.to(v, { rotation: 360, svgOrigin: "50 50", duration: 14, repeat: -1, ease: "none" }));
  });
});
mu.to({}, { duration: .35 });

/* ---------- títulos colados letra por letra ---------- */
$$(".mais h2,.serv h2").forEach(h => {
  const s = SplitText.create(h, { type: "words,chars", aria: "auto" });
  gsap.from(s.chars, { y: -90, rotation: () => gsap.utils.random(-70, 70), scale: 1.8, opacity: 0, duration: .55, stagger: { each: .04, from: "random" }, ease: "cola", scrollTrigger: { trigger: h, start: "top 84%", toggleActions: "play none none reverse" } });
});

/* carrossel: entra em leque e inclina com a velocidade */
const tr = $("#tr");
gsap.from("#tr li", { x: innerWidth * .7, rotation: 14, duration: 1.1, stagger: .08, ease: "power3.out", scrollTrigger: { trigger: "#tr", start: "top 82%", toggleActions: "play none none reverse" } });
const inc = gsap.quickTo("#tr a", "skewX", { duration: .5, ease: "power3" });
let ux = 0, uT;
tr.addEventListener("scroll", () => { inc(gsap.utils.clamp(-9, 9, (ux - tr.scrollLeft) * .28)); ux = tr.scrollLeft; clearTimeout(uT); uT = setTimeout(() => inc(0), 90); }, { passive: true });
const anda = d => tr.scrollBy({ left: d * Math.min(tr.clientWidth * .75, 640), behavior: "smooth" });
$("#prox").onclick = () => anda(1); $("#ant").onclick = () => anda(-1);

/* ---------- serviços: janela abre, post-it cola, pasta fecha ---------- */
const st = (el, x = {}) => ({ trigger: el, start: "top 76%", toggleActions: "play none none reverse", ...x });
gsap.fromTo(".bor", { yPercent: 14 }, { yPercent: -16, ease: "none", scrollTrigger: { trigger: ".serv", start: "top bottom", end: "bottom top", scrub: true } });
const linha = (el, tl) => tl.fromTo($(".sel", el), { "--s": "0%" }, { "--s": "100%", duration: .8, ease: "steps(14)" }, "-=.1");
let a = $$(".sv");
linha(a[0], gsap.timeline({ scrollTrigger: st(a[0]) }).from(".jan", { scaleX: .04, scaleY: .02, autoAlpha: 0, transformOrigin: "10% 0%", duration: .55, ease: "power4.out" }).from(".jan blockquote", { autoAlpha: 0, y: 14, duration: .3 }, "-=.2").from([a[0].children[1], a[0].children[2]], { y: 24, autoAlpha: 0, stagger: .1, duration: .4 }, "-=.1"));
linha(a[1], gsap.timeline({ delay: cel ? 0 : .25, scrollTrigger: st(a[1]) }).from(".post", { rotationX: -115, y: -120, autoAlpha: 0, duration: .5, ease: "power2.in" }).to(".post", { rotationX: 24, duration: .16, ease: "power2.out" }).to(".post", { rotationX: 0, duration: .7, ease: "elastic.out(1,.4)" }).from([a[1].children[1], a[1].children[2]], { y: 24, autoAlpha: 0, stagger: .1, duration: .4 }, "-=.6"));
linha(a[2], gsap.timeline({ delay: cel ? 0 : .5, scrollTrigger: st(a[2]) }).from(".pas", { y: 130, autoAlpha: 0, duration: .5, ease: "power3.out" }).fromTo(".fr", { rotationX: -62 }, { rotationX: 0, duration: .9, ease: "bounce.out" }, "-=.1").from(".papel", { yPercent: -55, rotation: 9, duration: .55, ease: "power2.in" }, "<").from([a[2].children[1], a[2].children[2]], { y: 24, autoAlpha: 0, stagger: .1, duration: .4 }, "-=.6"));

/* ---------- sobre ---------- */
$$("#x li").forEach(li => li.insertAdjacentHTML("afterbegin", '<svg viewBox="0 0 100 100" aria-hidden="true"><path fill="#D41C7E" d="M8.51 49.67 C12.39 53.57 30.73 50.03 39.21 62.69 C44.21 70.17 43.65 80.14 44.45 88.68 C44.61 90.42 44.70 92.57 45.15 94.24 C45.83 96.81 48.82 99.28 51.00 97.38 C55.22 93.69 52.35 72.00 61.83 60.57 C70.82 49.72 88.01 51.25 91.49 44.99 C85.96 42.77 71.29 46.37 65.39 42.56 C62.70 40.82 60.73 38.23 59.53 35.29 C56.39 27.58 54.85 8.61 51.44 3.63 C50.05 1.61 47.23 1.51 45.91 3.31 C44.65 5.03 44.23 21.06 43.25 25.21 C42.42 28.68 39.49 34.57 37.29 37.36 C28.64 48.31 12.11 44.37 8.51 49.67 Z"/></svg>'));
gsap.from(".aba", { yPercent: 130, ease: "none", scrollTrigger: { trigger: ".pasta", start: "top 95%", end: "top 55%", scrub: .5 } });
gsap.from(".eu img", { y: 420, rotation: 16, ease: "none", scrollTrigger: { trigger: ".eu", start: "top 90%", end: cel ? "top 30%" : "top 12%", scrub: .6 } });
SplitText.create(".txt > p", { type: "lines", mask: "lines", autoSplit: true, onSplit: s => gsap.from(s.lines, { yPercent: 110, duration: .8, stagger: .07, ease: "power3.out", scrollTrigger: st(".txt", { start: "top 70%" }) }) });
gsap.timeline({ scrollTrigger: st("#x", { start: "top 86%" }) }).from("#x path", { scale: 0, rotation: -120, svgOrigin: "50 50", duration: .5, stagger: .22, ease: "back.out(2.4)" }).from("#x li", { x: 26, opacity: 0, duration: .35, stagger: .22 }, 0);

/* ---------- final ---------- */
const formas = $$(".ar path").map(p => p.getAttribute("d")), cores = ["#FF85BC", "#E7E253", "#CBCBFF", "#624FB3", "#EFECDC"];
const festa = (x, y, n) => {
  const f = $("#fogo");
  for (let i = 0; i < n; i++) {
    f.insertAdjacentHTML("beforeend", `<svg viewBox="0 0 100 100"><path d="${gsap.utils.random(formas)}" fill="${cores[i % 5]}"/></svg>`);
    const e = f.lastElementChild;
    gsap.set(e, { left: x - 22, top: y - 22, scale: gsap.utils.random(.4, 1.5) });
    gsap.to(e, { duration: 2.6, physics2D: { velocity: gsap.utils.random(380, cel ? 780 : 1150), angle: gsap.utils.random(-155, -25), gravity: 1050 }, rotation: gsap.utils.random(-540, 540), ease: "none", onComplete: () => e.remove() });
  }
};
gsap.timeline({ scrollTrigger: { trigger: ".bora", start: "top 74%", toggleActions: "play none none reverse" } })
  .from(".bc path", { scale: 0, transformOrigin: "50% 50%", duration: .6, stagger: .02, ease: "back.out(1.6)" })
  .from(".bf path", { scale: 0, y: 22, rotation: -34, transformOrigin: "50% 100%", duration: .6, stagger: .06, ease: "back.out(2.4)" }, .2)
  .from(".bora > .sh svg", { scale: 0, rotation: -180, duration: .7, stagger: .15, ease: "back.out(3)" }, .8);
ScrollTrigger.create({ trigger: "#zap", start: "top 88%", once: true, onEnter: () => { const b = $("#zap"), f = $(".fim").getBoundingClientRect(), r = b.getBoundingClientRect(); festa(r.left + r.width / 2, r.top - f.top, cel ? 22 : 40); } });
$("#zap").addEventListener("pointerenter", () => { const f = $(".fim").getBoundingClientRect(), r = $("#zap").getBoundingClientRect(); festa(r.left + r.width / 2, r.top - f.top, 12); });
loop(gsap.to(".bora .sh path", { scale: .62, svgOrigin: "50 50", duration: .9, repeat: -1, yoyo: true, ease: "sine.inOut", stagger: .4 }));
$$(".ar").forEach((e, i) => {
  loop(gsap.to($("path", e), { rotation: i % 2 ? 360 : -360, svgOrigin: "50 50", duration: 16 + i * 3, repeat: -1, ease: "none" }));
  gsap.from($("svg", e), { scale: 0, duration: .8, ease: "back.out(2)", scrollTrigger: { trigger: ".fim", start: "top 45%", toggleActions: "play none none reverse" }, delay: i * .08 });
  Draggable.create(e, { type: "x,y", bounds: ".fim", inertia: true, edgeResistance: .7, onPress() { gsap.to(e, { scale: 1.25, duration: .25 }); }, onRelease() { gsap.to(e, { scale: 1, duration: .7, ease: "elastic.out(1,.35)" }); } });
});

/* botões macios */
$$(".btn").forEach(b => {
  const vai = v => gsap.to(b, { ...v, duration: .5, ease: "elastic.out(1,.45)", overwrite: "auto" });
  b.addEventListener("pointerenter", () => vai({ scale: 1.07, rotation: -2 }));
  b.addEventListener("pointerleave", () => vai({ scale: 1, rotation: 0 }));
  b.addEventListener("pointerdown", () => vai({ scale: .94 }));
});
const flut = gsap.fromTo(".flut", { y: 110, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .5, ease: "back.out(1.6)", paused: true });
ScrollTrigger.create({ trigger: ".mais", start: "top 60%", endTrigger: ".fim", end: "top 70%", onToggle: s => s.isActive ? flut.play() : flut.reverse() });

$("#pausa").onclick = e => {
  const p = e.currentTarget.getAttribute("aria-pressed") !== "true";
  e.currentTarget.setAttribute("aria-pressed", p); e.currentTarget.textContent = p ? "Retomar movimento" : "Pausar movimento";
  loops.forEach(t => p ? t.pause() : t.play());
};
$$('a[href="#mundos"]').forEach(l => l.addEventListener("click", e => { e.preventDefault(); scrollTo({ top: ScrollTrigger.getAll().find(t => t.trigger === $(".palco") && t.pin).start, behavior: "smooth" }); }));
document.fonts.ready.then(() => ScrollTrigger.refresh());
addEventListener("load", () => ScrollTrigger.refresh());
}
