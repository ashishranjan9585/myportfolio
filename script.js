// Ashish Ranjan portfolio: cards, scroll animation, popups, background

const D = [
  ["Payment gateway", "Cards, UPI, net banking, wallets, EMI", "#123c69"],
  ["Card vault", "AES-256-GCM and tokenization", "#3b1f2b"],
  ["Payment lifecycle", "State machine from capture to refund", "#e9e5dc"],
  ["Outbox events", "Reliable delivery with Kafka", "#14332b"],
  ["Signed webhooks", "Retries, backoff and dead letter queue", "#2b2b30"],
  ["Settlements", "Automated merchant payouts", "#6b4423"],
  ["Testing Baba", "Live e-learning platform", "#e9e5dc"],
  ["Microservices", "Auth, user, admin, course, assessment", "#1d2a5c"],
  ["File storage", "Learning assets on AWS S3", "#4a1d1d"],
  ["Deployment", "Docker, Nginx reverse proxy", "#203a43"],
];
const $ = (i) => document.getElementById(i),
  N = D.length;
$("mq").textContent =
  "Java · Spring Boot · React.js · Kafka · Redis · Microservices · ".repeat(4);
const els = D.map((d) => {
  const e = document.createElement("div");
  e.className = "c";
  e.style.background = `linear-gradient(140deg,${d[2]},${d[2]}dd)`;
  if (d[2] == "#e9e5dc") e.style.color = "#111";
  e.innerHTML = `<b>${d[0]}</b><div class="eq">${"<i></i>".repeat(9)}</div><span>${d[1]}</span>`;
  [...e.querySelectorAll("i")].forEach(
    (b, k) => (b.style.animationDelay = -k * 0.23 + "s"),
  );
  $("cards").append(e);
  return e;
});
const cl = (v) => Math.max(0, Math.min(1, v)),
  ease = (v) => v * v * (3 - 2 * v),
  mix = (a, b, t) => a + (b - a) * t,
  seg = (p, a, b) => ease(cl((p - a) / (b - a)));
const rnd = (i, k) => Math.sin(i * 91.7 + k * 47.3);
let W,
  H,
  cw,
  cur = 0;
function size() {
  W = innerWidth;
  H = document.querySelector(".stage").offsetHeight;
  cw = Math.min(280, Math.max(170, W * 0.2));
  document.documentElement.style.setProperty("--cw", cw + "px");
}
size();
addEventListener("resize", size);
const K = [0.1, 0.3, 0.5, 0.68, 0.97];
function pose(i, k) {
  const m = i - (N - 1) / 2,
    g = cw * 1.15;
  if (k == 0) return [m * cw * 0.5 - W, H * 0.6, -400, 30, -18, 0];
  if (k == 1) {
    const a = m * 0.27,
      R = Math.max(W * 0.5, cw * 3.2);
    return [
      Math.sin(a) * R,
      m * -6,
      (1 - Math.cos(a)) * R * 0.7 - 150,
      -a * 50,
      -6,
      1,
    ];
  }
  if (k == 2)
    return [
      rnd(i, 1) * W * 0.42,
      rnd(i, 2) * H * 0.34,
      rnd(i, 3) * 350 - 300,
      rnd(i, 4) * 45,
      0,
      1,
    ];
  const x = k == 3 ? (i - 1) * g : (i - N + 2) * g;
  return [x, 0, 0, 14, 0, 1];
}
function frame() {
  const r = $("story"),
    t = cl(scrollY / (r.offsetHeight - H));
  cur += (t - cur) * 0.09;
  const p = cur;
  const join = seg(p, 0, 0.14),
    part = seg(p, 0.3, 0.46),
    end = seg(p, 0.95, 1);
  const off =
    mix(mix(H * 0.3, H * 0.045, join), H * 0.62, part) * (1 - end) +
    H * 0.07 * end;
  $("top").style.transform = `translateY(${-off}px)`;
  $("bot").style.transform = `translateY(${off}px)`;
  $("photo").style.opacity = 1 - seg(p, 0.05, 0.18);
  let j = 0;
  while (j < K.length - 2 && p > K[j + 1]) j++;
  const f = seg(p, K[j], K[j + 1]);
  els.forEach((e, i) => {
    const a = pose(i, j),
      b = pose(i, j + 1),
      v = a.map((x, n) => mix(x, b[n], f));
    e.style.transform = `translate3d(${v[0]}px,${v[1] + end * H * 0.34}px,${v[2]}px) rotateY(${v[3]}deg) rotateZ(${v[4]}deg) scale(${1 - end * 0.45})`;
    e.style.opacity = v[5];
    e.style.pointerEvents = v[5] > 0.5 ? "auto" : "none";
  });
  if (p > 0.66) {
    const n = Math.round(mix(2, N, cl((p - 0.68) / 0.29)));
    $("num").textContent = String(n).padStart(2, "0");
    $("lab").textContent = D[n - 1][0];
  } else {
    $("num").textContent = "00";
    $("lab").textContent = "Scroll down";
  }
  requestAnimationFrame(frame);
}
const X = [
  [
    "A payment crosses many parties. The gateway gives the merchant one API for all of them.",
    "Card details go to the vault first; the rest of the system works with a token.",
    [
      "Customer pays on checkout",
      "Vault returns a token",
      "Payment gateway and processor",
      "Card network and issuer bank approve",
      "Acquirer bank, then merchant",
    ],
  ],
  [
    "Card numbers are the riskiest data, so they stay isolated, with PCI-DSS in mind.",
    "The browser sends the card directly to the vault. There is no API that returns the card number.",
    [
      "Browser sends card to vault",
      "PAN encrypted with AES-256-GCM",
      "Random token created and mapped",
      "Merchant charges using the token",
      "Card number masked in logs",
    ],
  ],
  [
    "Money must never jump to an invalid state, such as a refund before capture.",
    "A state machine allows only valid transitions.",
    [
      "CREATED (or CANCELLED on timeout)",
      "AUTHORIZED (or FAILED)",
      "CAPTURED",
      "SETTLED",
      "PARTIAL_REFUND or REFUNDED",
    ],
  ],
  [
    "A payment should not be lost or delayed because another service is down.",
    "Events are saved through the outbox pattern and published to Kafka.",
    [
      "Payment state changes",
      "Event saved in outbox",
      "Published to Kafka",
      "Webhook consumer picks it up",
    ],
  ],
  [
    "Merchant servers fail, and they must be able to trust what they receive.",
    "Payloads are signed with HMAC-SHA256 and retried with backoff.",
    [
      "Load merchant config and sign payload",
      "Queue in a Redis sorted set",
      "Scheduler checks every 5 seconds",
      "HTTP call: 2xx means delivered",
      "Else retry: 1m, 5m, 30m, 2h, 8h, 24h",
      "After 7 attempts: dead letter queue",
    ],
  ],
  [
    "Merchants are paid in batches, and one failure must not block the others.",
    "A nightly job (11 pm, configurable) with a full audit trail. The bank transfer is mocked.",
    [
      "Collect captured payments",
      "Subtract 2% fee and 18% GST on the fee",
      "Net amount per merchant",
      "Mock bank transfer",
      "Settlement record saved",
    ],
  ],
  [
    "Testing Baba is a live e-learning platform.",
    "Payment integrations report back through webhooks.",
    [
      "Learner uses the React app",
      "Nginx routes the request",
      "Spring Boot service handles it",
      "Kafka sends notifications",
    ],
  ],
  [
    "Separate services can be changed and deployed on their own.",
    "Nginx gives one entry point to all of them.",
    [
      "Nginx gateway",
      "Auth and User services",
      "Course and Assessment services",
      "Admin service",
    ],
  ],
  [
    "Large files do not belong in the database.",
    "Files and learning assets are stored in AWS S3.",
    [
      "Upload from the app",
      "Service handles the file",
      "Stored in AWS S3",
      "Served to learners",
    ],
  ],
  [
    "Every environment should run the same way.",
    "Docker Compose on a company VM, with Nginx as reverse proxy.",
    [
      "Services built as containers",
      "Shared Docker network",
      "Nginx reverse proxy",
      "Frontend, admin and APIs live",
    ],
  ],
];
let tm;
function show(i) {
  const [w, h, st] = X[i];
  $("dt").textContent = D[i][0];
  $("dy").innerHTML = "<b>Why: </b>" + w;
  $("dh").innerHTML = "<b>How: </b>" + h;
  $("ds").innerHTML = st.map((x) => `<li>${x}</li>`).join("");
  const li = [...$("ds").children];
  let n = 0;
  const step = () => {
    li.forEach((l, k) => l.classList.toggle("on", k == n));
    n = (n + 1) % li.length;
  };
  step();
  clearInterval(tm);
  tm = setInterval(step, 1400);
  $("dlg").showModal();
}
$("dlg").onclose = () => clearInterval(tm);
els.forEach((e, i) => (e.onclick = () => show(i)));
[0, 1, 2, 3, 4, 5].forEach((i) => {
  const b = document.createElement("button");
  b.textContent = D[i][0];
  b.onclick = () => show(i);
  $("topics").append(b);
});
let mx = 0,
  my = 0,
  n = 0;
addEventListener("pointermove", (e) => {
  mx = e.clientX / innerWidth - 0.5;
  my = e.clientY / innerHeight - 0.5;
  $("glow").style.translate = `${e.clientX}px ${e.clientY}px`;
  $("cards").style.transform = `rotateY(${mx * 10}deg) rotateX(${-my * 8}deg)`;
  $("photo").style.transform = `translate(${mx * -24}px,${my * -16}px)`;
});
addEventListener(
  "scroll",
  () =>
    ($("bar").style.scale =
      `${scrollY / (document.documentElement.scrollHeight - innerHeight)} 1`),
);
const lt = setInterval(() => {
  n = Math.min(100, n + 4);
  $("load").textContent = n;
  if (n == 100) clearInterval(lt);
}, 45);
const io = new IntersectionObserver((a) =>
  a.forEach((x) => x.isIntersecting && x.target.classList.add("on")),
);
document.querySelectorAll("main h2,.row").forEach((e) => {
  e.classList.add("rv");
  io.observe(e);
});
const cv = $("bg"),
  cx = cv.getContext("2d"),
  P = Array.from({ length: 70 }, () => [
    Math.random(),
    Math.random(),
    Math.random() - 0.5,
    Math.random() - 0.5,
  ]);
const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
(function draw() {
  const w = (cv.width = innerWidth),
    h = (cv.height = innerHeight);
  cx.fillStyle = "#4fd1c5";
  cx.strokeStyle = "#4fd1c5";
  P.forEach((p, i) => {
    p[0] = (p[0] + p[2] * 0.0006 + 1) % 1;
    p[1] = (p[1] + p[3] * 0.0006 + 1) % 1;
    const x = p[0] * w,
      y = p[1] * h;
    cx.globalAlpha = 0.6;
    cx.fillRect(x, y, 2, 2);
    P.slice(i + 1).forEach((q) => {
      const d = Math.hypot(x - q[0] * w, y - q[1] * h);
      if (d < 120) {
        cx.globalAlpha = (1 - d / 120) * 0.25;
        cx.beginPath();
        cx.moveTo(x, y);
        cx.lineTo(q[0] * w, q[1] * h);
        cx.stroke();
      }
    });
  });
  if (!still) requestAnimationFrame(draw);
})();
const co = new IntersectionObserver((a) =>
  a.forEach((x) => {
    if (!x.isIntersecting) return;
    co.unobserve(x.target);
    const el = x.target,
      n = +el.dataset.n,
      t0 = performance.now();
    (function up(t) {
      const k = Math.min(1, (t - t0) / 1200);
      el.textContent = k < 1 ? (n * k).toFixed(n % 1 ? 1 : 0) : n;
      if (k < 1) requestAnimationFrame(up);
    })(t0);
  }),
);
document.querySelectorAll("[data-n]").forEach((e) => co.observe(e));
frame();
