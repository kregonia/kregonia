#!/usr/bin/env node
/**
 * Material Design 3 x Apple HIG SVG Profile Generator for github.com/kregonia
 * Zero external dependencies — runs on Node 18+ or Bun.
 * Syncs live data from www.kregonia.shop/api/profile, babry.kregonia.shop/api/release,
 * and GitHub API (with graceful fallbacks).
 */

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const ASSETS_DIR = path.join(ROOT, "assets");

const FONT_SANS =
  "'SF Pro Display', 'Plus Jakarta Sans', 'PingFang SC', 'Noto Sans SC', 'Hiragino Sans GB', 'Microsoft YaHei', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const FONT_MONO =
  "'SF Mono', 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

const FALLBACK_DATA = {
  github: {
    username: "kregonia",
    name: "kregonia",
    avatarUrl: "https://avatars.githubusercontent.com/u/121541346?v=4",
    publicRepos: 7,
    totalStars: 47,
    babryStars: 46,
    babryLanguage: "Rust",
  },
  babry: {
    version: "v0.4.1",
    stars: 46,
    forks: 3,
    license: "Apache-2.0",
    language: "Rust",
  },
  bilibili: {
    uid: "384049193",
    name: "kregonia",
    avatarUrl: "https://i2.hdslb.com/bfs/face/144176de9d22abf3cf4209e0b280e9f21d5021b2.jpg",
    sign: "百度在职员工｜中国石油大学（北京）毕业生 · Golang开发工程师｜个人视频创作者",
    level: 5,
    fans: 46,
    archiveCount: 15,
    likeNum: 130,
  },
  blogPosts: [
    {
      title: "asciyer：用 Zig 打造支持 SVG、GIF 与 Nerd Font 的终端 ASCII 艺术图转换器",
      publishedAt: "2026-12-02T10:46:22Z",
      url: "https://blog.kregonia.shop/posts/asciyer-zig-svggif-nerd-font-ascii",
    },
    {
      title: "Babry：为 Linux Wayland 打造的懂边界截图工具",
      publishedAt: "2026-12-01T15:52:15Z",
      url: "https://blog.kregonia.shop/posts/babry-linux-wayland",
    },
    {
      title: "关于 rblog",
      publishedAt: "2026-09-05T16:50:43Z",
      url: "https://blog.kregonia.shop/posts/rblog",
    },
  ],
};

const THEMES = {
  light: {
    name: "light",
    // Sky Blue (浅蓝) + Sakura Blush Pink (浅粉) + Mint Green Accent (绿点缀)
    primary: "#357CC2",
    onPrimary: "#FFFFFF",
    primaryContainer: "#DCEEFF",
    onPrimaryContainer: "#0E3254",
    secondary: "#C95B86",
    onSecondary: "#FFFFFF",
    secondaryContainer: "#FFE3EE",
    onSecondaryContainer: "#4A142B",
    tertiary: "#2B8A67",
    onTertiary: "#FFFFFF",
    tertiaryContainer: "#D6F5E6",
    onTertiaryContainer: "#0B3826",
    surface: "#FAFBFD",
    surfaceLowest: "#FFFFFF",
    surfaceLow: "#F4F7FC",
    surfaceDefault: "#EEF2FA",
    surfaceHigh: "#E8EEF8",
    onSurface: "#181C26",
    onSurfaceVariant: "#4F586B",
    outline: "#7B8599",
    outlineVariant: "#D6DFEE",
    glassBg: "rgba(255,255,255,0.88)",
    glassStroke: "rgba(214,223,238,0.85)",
    glow1: "#93CEFF",
    glow1Op: "0.34",
    glow2: "#FFB4D4",
    glow2Op: "0.34",
    glow3: "#8CE8C0",
    glow3Op: "0.20",
    brandGradStart: "#5BA4E6",
    brandGradEnd: "#E57FA8",
    titleGradMid: "#7D79CE",
    titleGradEnd: "#D46290",
    cookieOuter: "#FFE3EE",
    cookieInner: "#DCEEFF",
    focusGradStart: "#E0F1FF",
    focusGradEnd: "#FFE9F3",
    focusInk: "#17283D",
    cityBgStart: "#FFE7F1",
    cityBgEnd: "#EBF4FF",
    cityInk: "#4A172E",
    chipBg: "#FFFFFF",
    chipBorder: "#D6DFEE",
    starBg: "#D6F5E6",
    starFg: "#0B3826",
    biliIconBg: "#FFE3EE",
    biliIconFg: "#4A142B",
    biliCardStart: "#FFE6F0",
    biliCardEnd: "#F6F9FF",
    biliAccent: "#C95B86",
    biliAccentSoft: "#FFE3EE",
    biliOnAccent: "#FFFFFF",
    watermarkOp: "0.08",
    babryBgStart: "#E9F4FF",
    babryBgEnd: "#FFF0F7",
    babryBorder: "#D6DFEE",
    babryText: "#181C26",
    babryMuted: "#4F586B",
    babryEyebrow: "#C95B86",
    babryAccent1: "#357CC2",
    babryAccent2: "#2B8A67",
    babryPillBg: "#FFFFFF",
    babryPillBorder: "#D6DFEE",
    babryPillText: "#0E3254",
    babryStarBg: "#D6F5E6",
    babryStarBorder: "#A8E5C8",
    babryStarText: "#0B3826",
    babryScreenBg: "#FFFFFF",
    babryScreenBorder: "#D6DFEE",
    babryBarBg: "#EEF4FC",
    babryWinBg: "#F7FAFF",
    babryWinBorder: "#DCE5F3",
    babryCodeInk: "#3D4D68",
    babryCodeKw: "#C95B86",
    babryCodeFn: "#2E7AC4",
    babryCodeStr: "#2B8A67",
    babryCodeCom: "#7B8599",
    babryCtaBg: "#357CC2",
    babryCtaInk: "#FFFFFF",
    blogCardStart: "#FFE9F2",
    blogCardEnd: "#F4F8FF",
    postRowBg: "#FFFFFF",
    postRowBorder: "#DCE4F2",
    shadowColor: "#1C2B48",
    shadowOp: "0.08",
  },
  dark: {
    name: "dark",
    // Midnight Mist × Pastel Sky Blue, Sakura Pink & Mint Green Accent
    primary: "#93CCFF",
    onPrimary: "#072B4A",
    primaryContainer: "#1B3D5E",
    onPrimaryContainer: "#D8EEFF",
    secondary: "#FFB5D2",
    onSecondary: "#4D112A",
    secondaryContainer: "#522339",
    onSecondaryContainer: "#FFE2EE",
    tertiary: "#86E5BC",
    onTertiary: "#063824",
    tertiaryContainer: "#184734",
    onTertiaryContainer: "#D4F5E5",
    surface: "#0E121B",
    surfaceLowest: "#090C13",
    surfaceLow: "#151A26",
    surfaceDefault: "#1B2130",
    surfaceHigh: "#232A3D",
    onSurface: "#EEF2FA",
    onSurfaceVariant: "#B4C0D6",
    outline: "#7F8CA6",
    outlineVariant: "#2F384F",
    glassBg: "rgba(27,33,48,0.88)",
    glassStroke: "rgba(190,212,245,0.22)",
    glow1: "#93CCFF",
    glow1Op: "0.17",
    glow2: "#FFB5D2",
    glow2Op: "0.16",
    glow3: "#86E5BC",
    glow3Op: "0.10",
    brandGradStart: "#6BB4F5",
    brandGradEnd: "#F29BC0",
    titleGradMid: "#C6B8FF",
    titleGradEnd: "#FFB5D2",
    cookieOuter: "#522339",
    cookieInner: "#1B3D5E",
    focusGradStart: "#193554",
    focusGradEnd: "#3C1F33",
    focusInk: "#EAF3FF",
    cityBgStart: "#3C1E31",
    cityBgEnd: "#192D45",
    cityInk: "#FFE6F1",
    chipBg: "#1B2130",
    chipBorder: "#2F384F",
    starBg: "#184734",
    starFg: "#D4F5E5",
    biliIconBg: "#522339",
    biliIconFg: "#FFE2EE",
    biliCardStart: "#2B1826",
    biliCardEnd: "#141A28",
    biliAccent: "#FFB5D2",
    biliAccentSoft: "#522339",
    biliOnAccent: "#4D112A",
    watermarkOp: "0.09",
    babryBgStart: "#0D121D",
    babryBgEnd: "#151C2C",
    babryBorder: "#2E3A54",
    babryText: "#F2F5FC",
    babryMuted: "#AEB9CF",
    babryEyebrow: "#FFB5D2",
    babryAccent1: "#93CCFF",
    babryAccent2: "#86E5BC",
    babryPillBg: "rgba(147,204,255,0.16)",
    babryPillBorder: "rgba(147,204,255,0.36)",
    babryPillText: "#D8EEFF",
    babryStarBg: "rgba(134,229,188,0.16)",
    babryStarBorder: "rgba(134,229,188,0.38)",
    babryStarText: "#B5F5D9",
    babryScreenBg: "#0A0E17",
    babryScreenBorder: "#28334C",
    babryBarBg: "#131A2A",
    babryWinBg: "#141C2C",
    babryWinBorder: "#24304A",
    babryCodeInk: "#C0CDE4",
    babryCodeKw: "#FFB5D2",
    babryCodeFn: "#93CCFF",
    babryCodeStr: "#86E5BC",
    babryCodeCom: "#6F80A2",
    babryCtaBg: "#93CCFF",
    babryCtaInk: "#072B4A",
    blogCardStart: "#2C1927",
    blogCardEnd: "#161E2E",
    postRowBg: "#171D2B",
    postRowBorder: "#2E374E",
    shadowColor: "#000000",
    shadowOp: "0.40",
  },
};

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatDate(iso) {
  if (!iso) return "近期";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "近期";
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
}

function charWidth(ch) {
  const code = ch.codePointAt(0) ?? 0;
  if (
    (code >= 0x2e80 && code <= 0x9fff) ||
    (code >= 0xf900 && code <= 0xfaff) ||
    (code >= 0xff00 && code <= 0xffef) ||
    (code >= 0x3000 && code <= 0x303f)
  ) {
    return 1.85;
  }
  return 1;
}

function truncateText(str, maxUnits) {
  let acc = 0;
  let out = "";
  for (const ch of String(str ?? "")) {
    const w = charWidth(ch);
    if (acc + w > maxUnits) {
      return `${out.trimEnd()}…`;
    }
    out += ch;
    acc += w;
  }
  return out;
}

/**
 * Generates an M3 Expressive "cookie" SVG path centered at (cx, cy) with radius R.
 * Exact mathematical counterpart of homepage/public/app.js cookie(n, depth, steps).
 */
function cookiePath(cx, cy, radius, scallops = 12, depth = 0.06, steps = 200) {
  const pts = [];
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const rFactor = 1 - depth * (1 - Math.cos(scallops * t)) * 0.5;
    const r = radius * rFactor;
    const x = cx + Math.cos(t) * r;
    const y = cy + Math.sin(t) * r;
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return `${pts.join(" ")} Z`;
}

async function fetchJson(url, headers = {}, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: {
        Accept: "application/json",
        "User-Agent": "kregonia-github-profile-generator/1.0",
        ...headers,
      },
      signal: controller.signal,
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchImageDataUri(url, headers = {}, timeoutMs = 8000) {
  if (!url) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; kregonia-profile/1.0)",
        ...headers,
      },
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const contentType = (res.headers.get("content-type") || "image/jpeg").split(";")[0].trim();
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length === 0 || buf.length > 512_000) return null;
    return `data:${contentType};base64,${buf.toString("base64")}`;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function loadLiveData() {
  const data = structuredClone(FALLBACK_DATA);

  // 1. Primary aggregator: our own live www.kregonia.shop & babry.kregonia.shop APIs
  const [profileRes, releaseRes] = await Promise.all([
    fetchJson("https://www.kregonia.shop/api/profile"),
    fetchJson("https://babry.kregonia.shop/api/release"),
  ]);

  if (profileRes?.github) {
    Object.assign(data.github, {
      username: profileRes.github.username || data.github.username,
      name: profileRes.github.name || data.github.name,
      avatarUrl: profileRes.github.avatarUrl || data.github.avatarUrl,
      publicRepos: Number(profileRes.github.publicRepos ?? data.github.publicRepos),
      totalStars: Number(profileRes.github.totalStars ?? data.github.totalStars),
      babryStars: Number(profileRes.github.babryStars ?? data.github.babryStars),
      babryLanguage: profileRes.github.babryLanguage || data.github.babryLanguage,
    });
  }

  if (profileRes?.bilibili) {
    Object.assign(data.bilibili, {
      uid: String(profileRes.bilibili.uid || data.bilibili.uid),
      name: profileRes.bilibili.name || data.bilibili.name,
      avatarUrl: profileRes.bilibili.avatarUrl || data.bilibili.avatarUrl,
      level: Number(profileRes.bilibili.level ?? data.bilibili.level),
      fans: Number(profileRes.bilibili.fans ?? data.bilibili.fans),
      archiveCount: Number(profileRes.bilibili.archiveCount ?? data.bilibili.archiveCount),
      likeNum: Number(profileRes.bilibili.likeNum ?? data.bilibili.likeNum),
    });
  }

  if (Array.isArray(profileRes?.blogPosts) && profileRes.blogPosts.length > 0) {
    data.blogPosts = profileRes.blogPosts.slice(0, 3);
  }

  if (releaseRes?.version) {
    Object.assign(data.babry, {
      version: releaseRes.version || data.babry.version,
      stars: Number(releaseRes.stars ?? data.github.babryStars),
      forks: Number(releaseRes.forks ?? data.babry.forks),
      license: releaseRes.license || data.babry.license,
      language: releaseRes.language || data.babry.language,
    });
    data.github.babryStars = Math.max(data.github.babryStars, data.babry.stars);
  }

  // 2. Direct GitHub API refresh when running inside GitHub Actions (with GITHUB_TOKEN)
  const ghToken = process.env.GITHUB_TOKEN;
  if (ghToken) {
    const ghHeaders = {
      Authorization: `Bearer ${ghToken}`,
      Accept: "application/vnd.github+json",
    };
    const [user, repos, latestRel] = await Promise.all([
      fetchJson("https://api.github.com/users/kregonia", ghHeaders),
      fetchJson("https://api.github.com/users/kregonia/repos?per_page=100&type=owner", ghHeaders),
      fetchJson("https://api.github.com/repos/kregonia/babry/releases/latest", ghHeaders),
    ]);
    if (user?.avatar_url) {
      data.github.avatarUrl = user.avatar_url;
      if (typeof user.public_repos === "number") data.github.publicRepos = user.public_repos;
    }
    if (Array.isArray(repos)) {
      const ownRepos = repos.filter((r) => !r.fork);
      data.github.totalStars = ownRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
      const babryRepo = ownRepos.find((r) => String(r.name).toLowerCase() === "babry");
      if (babryRepo) {
        data.github.babryStars = babryRepo.stargazers_count || data.github.babryStars;
        data.babry.stars = data.github.babryStars;
        data.babry.forks = babryRepo.forks_count ?? data.babry.forks;
      }
    }
    if (latestRel?.tag_name) {
      data.babry.version = latestRel.tag_name;
    }
  }

  // 3. Embed avatars as compact data URIs so SVG-in-<img> renders offline on GitHub
  const ghAvatarUrl = data.github.avatarUrl.includes("?")
    ? `${data.github.avatarUrl}&s=240`
    : `${data.github.avatarUrl}?s=240`;

  const [ghAvatarDataUri, biliAvatarDataUri] = await Promise.all([
    fetchImageDataUri(ghAvatarUrl),
    fetchImageDataUri(`${data.bilibili.avatarUrl}@128w_128h.jpg`, {
      Referer: "https://space.bilibili.com/",
    }),
  ]);

  return {
    ...data,
    avatars: {
      github: ghAvatarDataUri,
      bilibili: biliAvatarDataUri,
    },
  };
}

function renderHeroSvg(data, t) {
  const W = 900;
  const H = 354;
  const cx = 720;
  const cy = 176;
  const outerCookie1 = cookiePath(cx - 18, cy - 10, 126, 9, 0.085);
  const outerCookie2 = cookiePath(cx + 10, cy + 8, 120, 12, 0.065);
  const avatarCookie = cookiePath(cx, cy, 98, 12, 0.055);

  const chips = [
    { label: "Go", dot: "#00ADD8", w: 62 },
    { label: "Rust", dot: "#DEA584", w: 72 },
    { label: "Zig", dot: "#F7A41D", w: 64 },
    { label: "gRPC · Protobuf", dot: t.primary, w: 138 },
    { label: "分布式系统", dot: t.tertiary, w: 104 },
  ];

  let chipX = 44;
  const chipSvg = chips
    .map((c) => {
      const x = chipX;
      chipX += c.w + 8;
      return `
    <g transform="translate(${x}, 238)">
      <rect width="${c.w}" height="30" rx="15" fill="url(#glassFill)" stroke="url(#glassRim)" stroke-width="1"/>
      <circle cx="15" cy="15" r="4" fill="${c.dot}"/>
      <text x="26" y="19.5" font-family="${FONT_SANS}" font-size="12.5" font-weight="500" fill="${t.onSurface}">${esc(c.label)}</text>
    </g>`;
    })
    .join("");

  const avatarContent = data.avatars.github
    ? `<image href="${data.avatars.github}" x="${cx - 102}" y="${cy - 102}" width="204" height="204" preserveAspectRatio="xMidYMid slice" clip-path="url(#avatarCookieClip)"/>`
    : `<rect x="${cx - 102}" y="${cy - 102}" width="204" height="204" fill="url(#brandGrad)" clip-path="url(#avatarCookieClip)"/>
       <text x="${cx}" y="${cy + 18}" text-anchor="middle" font-family="${FONT_MONO}" font-size="54" font-weight="700" fill="#FFFFFF">k/</text>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="kregonia — 构建可靠的系统，也打磨顺手的工具">
  <defs>
    <clipPath id="heroClip">
      <rect width="${W}" height="${H}" rx="28"/>
    </clipPath>
    <clipPath id="avatarCookieClip">
      <path d="${avatarCookie}"/>
    </clipPath>
    <linearGradient id="brandGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${t.brandGradStart}"/>
      <stop offset="100%" stop-color="${t.brandGradEnd}"/>
    </linearGradient>
    <linearGradient id="titleGrad" x1="0" y1="0" x2="1" y2="0.4">
      <stop offset="0%" stop-color="${t.primary}"/>
      <stop offset="50%" stop-color="${t.titleGradMid}"/>
      <stop offset="100%" stop-color="${t.titleGradEnd}"/>
    </linearGradient>
    <radialGradient id="glowLeft" cx="16%" cy="84%" r="58%">
      <stop offset="0%" stop-color="${t.glow2}" stop-opacity="${t.glow2Op}"/>
      <stop offset="100%" stop-color="${t.glow2}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowRight" cx="84%" cy="22%" r="54%">
      <stop offset="0%" stop-color="${t.glow1}" stop-opacity="${t.glow1Op}"/>
      <stop offset="100%" stop-color="${t.glow1}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowMint" cx="55%" cy="18%" r="42%">
      <stop offset="0%" stop-color="${t.glow3}" stop-opacity="${t.glow3Op}"/>
      <stop offset="100%" stop-color="${t.glow3}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="glassFill" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0%" stop-color="${t.name === "dark" ? "#E8F2FF" : "#FFFFFF"}" stop-opacity="${t.name === "dark" ? "0.12" : "0.86"}"/>
      <stop offset="100%" stop-color="${t.name === "dark" ? "#1B2130" : "#F6F9FF"}" stop-opacity="${t.name === "dark" ? "0.68" : "0.52"}"/>
    </linearGradient>
    <linearGradient id="glassRim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${t.name === "dark" ? "#EBF5FF" : "#FFFFFF"}" stop-opacity="${t.name === "dark" ? "0.40" : "0.96"}"/>
      <stop offset="50%" stop-color="${t.outlineVariant}" stop-opacity="${t.name === "dark" ? "0.40" : "0.60"}"/>
      <stop offset="100%" stop-color="${t.name === "dark" ? "#FFE6F2" : "#FFFFFF"}" stop-opacity="${t.name === "dark" ? "0.22" : "0.78"}"/>
    </linearGradient>
    <filter id="cardShadow" x="-20%" y="-20%" width="140%" height="150%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="${t.shadowColor}" flood-opacity="${t.shadowOp}"/>
    </filter>
  </defs>

  <g clip-path="url(#heroClip)">
    <rect width="${W}" height="${H}" fill="${t.surface}"/>
    <rect width="${W}" height="${H}" fill="url(#glowLeft)"/>
    <rect width="${W}" height="${H}" fill="url(#glowRight)"/>
    <rect width="${W}" height="${H}" fill="url(#glowMint)"/>

    <!-- Brand mark + Liquid Glass status pill -->
    <g transform="translate(44, 34)">
      <rect width="30" height="30" rx="15" fill="url(#brandGrad)"/>
      <text x="15" y="20" text-anchor="middle" font-family="${FONT_MONO}" font-size="13" font-weight="700" fill="#FFFFFF">k/</text>
      <text x="40" y="20.5" font-family="${FONT_SANS}" font-size="16" font-weight="700" fill="${t.onSurface}" letter-spacing="-0.3">kregonia</text>

      <g transform="translate(126, 1)">
        <rect width="188" height="28" rx="14" fill="url(#glassFill)" stroke="url(#glassRim)" stroke-width="1"/>
        <circle cx="16" cy="14" r="4" fill="${t.tertiary}"/>
        <circle cx="16" cy="14" r="7" fill="${t.tertiary}" opacity="0.22"/>
        <text x="29" y="18.2" font-family="${FONT_SANS}" font-size="12" font-weight="500" fill="${t.onSurfaceVariant}">百度 · 软件工程师 · 北京</text>
      </g>
    </g>

    <!-- Apple-scale Display Headline -->
    <text x="44" y="114" font-family="${FONT_SANS}" font-size="38" font-weight="800" fill="${t.onSurface}" letter-spacing="-1.2">构建可靠的系统，</text>
    <text x="44" y="160" font-family="${FONT_SANS}" font-size="38" font-weight="800" fill="url(#titleGrad)" letter-spacing="-1.2">也打磨顺手的工具。</text>

    <!-- Lead description (2 balanced lines with clean margin from avatar visual) -->
    <text x="44" y="194" font-family="${FONT_SANS}" font-size="14.5" font-weight="400" fill="${t.onSurfaceVariant}">
      专注 <tspan font-weight="600" fill="${t.onSurface}">Go</tspan> 与 <tspan font-weight="600" fill="${t.onSurface}">分布式系统</tspan> 的后端工程师，
    </text>
    <text x="44" y="216" font-family="${FONT_SANS}" font-size="14.5" font-weight="400" fill="${t.onSurfaceVariant}">
      业余打造开源截图工具 <tspan font-weight="600" fill="${t.onSurface}">Babry</tspan>、写技术博客，也在 B 站记录生活。
    </text>

    <!-- M3 Filter Chips -->
    ${chipSvg}

    <!-- Bottom Action Pills (M3 Filled + Apple Liquid Glass Capsule) -->
    <g transform="translate(44, 286)">
      <rect width="178" height="38" rx="19" fill="${t.primary}"/>
      <text x="89" y="23.5" text-anchor="middle" font-family="${FONT_SANS}" font-size="13.5" font-weight="600" fill="${t.onPrimary}">访问个人官网 ↗</text>

      <g transform="translate(190, 0)" filter="url(#cardShadow)">
        <rect width="174" height="38" rx="19" fill="url(#glassFill)" stroke="url(#glassRim)" stroke-width="1"/>
        <text x="87" y="23.5" text-anchor="middle" font-family="${FONT_MONO}" font-size="12.5" font-weight="600" fill="${t.onSurface}">www.kregonia.shop</text>
      </g>
    </g>

    <!-- Right Visual: M3 Expressive Cookie Shapes (Sakura Pink + Sky Blue) + Synced Avatar -->
    <path d="${outerCookie1}" fill="${t.cookieOuter}" opacity="${t.name === "dark" ? "0.78" : "0.90"}"/>
    <path d="${outerCookie2}" fill="${t.cookieInner}" opacity="${t.name === "dark" ? "0.84" : "0.94"}"/>
    <g filter="url(#cardShadow)">
      ${avatarContent}
      <path d="${avatarCookie}" fill="none" stroke="${t.surfaceLowest}" stroke-width="3.5" opacity="0.9"/>
    </g>

    <!-- Floating Liquid Glass Pill 1: Baidu -->
    <g transform="translate(556, 56)" filter="url(#cardShadow)">
      <rect width="158" height="48" rx="24" fill="url(#glassFill)" stroke="url(#glassRim)" stroke-width="1.1"/>
      <circle cx="24" cy="24" r="15" fill="${t.primaryContainer}"/>
      <!-- Briefcase vector icon -->
      <path d="M18 19h12a1.5 1.5 0 0 1 1.5 1.5v7A1.5 1.5 0 0 1 30 29H18a1.5 1.5 0 0 1-1.5-1.5v-7A1.5 1.5 0 0 1 18 19zm3-2.5h6V19h-6v-2.5z" fill="none" stroke="${t.onPrimaryContainer}" stroke-width="1.6" stroke-linejoin="round"/>
      <text x="48" y="22.5" font-family="${FONT_SANS}" font-size="12.5" font-weight="700" fill="${t.onSurface}">Baidu</text>
      <text x="48" y="36.5" font-family="${FONT_SANS}" font-size="10.5" fill="${t.onSurfaceVariant}">Software Engineer</text>
    </g>

    <!-- Floating Liquid Glass Pill 2: Babry Stars -->
    <g transform="translate(724, 240)" filter="url(#cardShadow)">
      <rect width="148" height="48" rx="24" fill="url(#glassFill)" stroke="url(#glassRim)" stroke-width="1.1"/>
      <circle cx="24" cy="24" r="15" fill="${t.starBg}"/>
      <path d="M24 16.5l2.1 4.3 4.7.7-3.4 3.3.8 4.7-4.2-2.2-4.2 2.2.8-4.7-3.4-3.3 4.7-.7z" fill="${t.starFg}"/>
      <text x="48" y="22.5" font-family="${FONT_SANS}" font-size="12.5" font-weight="700" fill="${t.onSurface}">${esc(data.github.babryStars)} Stars</text>
      <text x="48" y="36.5" font-family="${FONT_SANS}" font-size="10.5" fill="${t.onSurfaceVariant}">babry · ${esc(data.github.babryLanguage)}</text>
    </g>

    <!-- Floating Liquid Glass Pill 3: Bilibili -->
    <g transform="translate(548, 258)" filter="url(#cardShadow)">
      <rect width="158" height="48" rx="24" fill="url(#glassFill)" stroke="url(#glassRim)" stroke-width="1.1"/>
      <circle cx="24" cy="24" r="15" fill="${t.biliIconBg}"/>
      <polygon points="21,18.5 29.5,24 21,29.5" fill="${t.biliIconFg}"/>
      <text x="48" y="22.5" font-family="${FONT_SANS}" font-size="12" font-weight="700" fill="${t.onSurface}">个人视频创作者</text>
      <text x="48" y="36.5" font-family="${FONT_SANS}" font-size="10.5" fill="${t.onSurfaceVariant}">bilibili · LV${esc(data.bilibili.level)}</text>
    </g>
  </g>

  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="28" fill="none" stroke="${t.outlineVariant}" stroke-width="1"/>
</svg>`;
}

function renderBentoSvg(data, t) {
  const W = 900;
  const H = 264;

  const stats = [
    { value: String(data.github.publicRepos), label: "GitHub 公开仓库" },
    { value: `${data.github.totalStars}+`, label: "GitHub 实时 Stars" },
    { value: String(data.bilibili.archiveCount), label: "B 站视频投稿" },
    { value: String(data.bilibili.likeNum), label: "B 站获赞" },
  ];

  const statsSvg = stats
    .map((s, idx) => {
      const colW = (W - 48) / 4;
      const cx = 24 + colW * idx + colW / 2;
      const divider =
        idx > 0
          ? `<line x1="${(24 + colW * idx).toFixed(1)}" y1="22" x2="${(24 + colW * idx).toFixed(1)}" y2="66" stroke="${t.outlineVariant}" stroke-width="1" opacity="0.65"/>`
          : "";
      return `
      ${divider}
      <text x="${cx.toFixed(1)}" y="44" text-anchor="middle" font-family="${FONT_SANS}" font-size="26" font-weight="800" fill="${t.onSurface}" letter-spacing="-0.6">${esc(s.value)}</text>
      <text x="${cx.toFixed(1)}" y="65" text-anchor="middle" font-family="${FONT_SANS}" font-size="12" font-weight="500" fill="${t.onSurfaceVariant}">${esc(s.label)}</text>`;
    })
    .join("");

  const focusTags = [
    { label: "Controller / Worker", w: 112 },
    { label: "Streaming RPC", w: 94 },
    { label: "调度与容错", w: 72 },
    { label: "Runtime Tooling", w: 94 },
  ];
  let tx = 40;
  const focusTagsSvg = focusTags
    .map((tag) => {
      const x = tx;
      tx += tag.w + 6;
      return `
      <rect x="${x}" y="208" width="${tag.w}" height="24" rx="12" fill="${t.surfaceLowest}" opacity="${t.name === "dark" ? "0.14" : "0.78"}"/>
      <text x="${x + tag.w / 2}" y="223.8" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="600" fill="${t.onPrimaryContainer}">${esc(tag.label)}</text>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="关于 kregonia — 数据与工程方向">
  <defs>
    <clipPath id="bentoClip"><rect width="${W}" height="${H}" rx="26"/></clipPath>
    <clipPath id="cityClip"><rect x="656" y="102" width="222" height="142" rx="20"/></clipPath>
    <linearGradient id="focusGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${t.focusGradStart}"/>
      <stop offset="100%" stop-color="${t.focusGradEnd}"/>
    </linearGradient>
    <linearGradient id="cityGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${t.cityBgStart}"/>
      <stop offset="100%" stop-color="${t.cityBgEnd}"/>
    </linearGradient>
  </defs>

  <g clip-path="url(#bentoClip)">
    <rect width="${W}" height="${H}" fill="${t.surface}"/>

    <!-- Top Live Stats Strip -->
    <rect x="22" y="14" width="856" height="72" rx="22" fill="${t.surfaceLowest}" stroke="${t.outlineVariant}" stroke-width="1"/>
    ${statsSvg}

    <!-- Bento Card 1: FOCUS (Pastel Sky Blue -> Sakura Pink Soft Card) -->
    <rect x="22" y="102" width="424" height="142" rx="20" fill="url(#focusGrad)"/>
    <text x="44" y="128" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" fill="${t.focusInk}" opacity="0.72" letter-spacing="1.2">FOCUS · 工程方向</text>
    <text x="44" y="158" font-family="${FONT_SANS}" font-size="21" font-weight="800" fill="${t.focusInk}" letter-spacing="-0.4">从原型，到生产纪律。</text>
    <text x="44" y="182" font-family="${FONT_SANS}" font-size="12.8" fill="${t.focusInk}" opacity="0.86">让分布式任务跑得稳、看得见、可恢复 — 专注 Go 与可靠性工程</text>
    ${focusTagsSvg}

    <!-- Bento Card 2: Work + Alumni (Stacked, with Mint Green Accent) -->
    <rect x="460" y="102" width="182" height="65" rx="18" fill="${t.surfaceLowest}" stroke="${t.outlineVariant}" stroke-width="1"/>
    <rect x="474" y="116" width="36" height="36" rx="11" fill="${t.primary}"/>
    <path d="M486 141v-13h12v13m-9-9h2m4 0h2m-8 4h2m4 0h2" fill="none" stroke="${t.onPrimary}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="520" y="132" font-family="${FONT_SANS}" font-size="14.5" font-weight="700" fill="${t.onSurface}">百度 · Baidu</text>
    <text x="520" y="149" font-family="${FONT_SANS}" font-size="11.5" fill="${t.onSurfaceVariant}">Golang 软件工程师</text>

    <rect x="460" y="179" width="182" height="65" rx="18" fill="${t.tertiaryContainer}" stroke="${t.outlineVariant}" stroke-width="0.6"/>
    <rect x="474" y="193" width="36" height="36" rx="11" fill="${t.tertiary}"/>
    <path d="M482 208l10-5 10 5-10 5-10-5zm3 2.5v5.5c0 1.8 3.1 3.2 7 3.2s7-1.4 7-3.2v-5.5" fill="none" stroke="${t.onTertiary}" stroke-width="1.6" stroke-linejoin="round"/>
    <text x="520" y="209" font-family="${FONT_SANS}" font-size="13.5" font-weight="700" fill="${t.onTertiaryContainer}">中国石油大学</text>
    <text x="520" y="226" font-family="${FONT_SANS}" font-size="11.5" fill="${t.onTertiaryContainer}" opacity="0.82">北京 · 毕业生</text>

    <!-- Bento Card 3: Beijing / Linux Desktop (Soft Sakura Pink Card) -->
    <g clip-path="url(#cityClip)">
      <rect x="656" y="102" width="222" height="142" rx="20" fill="url(#cityGrad)"/>
      <text x="870" y="236" text-anchor="end" font-family="${FONT_SANS}" font-size="54" font-weight="800" fill="${t.cityInk}" opacity="${t.watermarkOp}" letter-spacing="-2">Beijing</text>
      <text x="676" y="128" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" fill="${t.secondary}" letter-spacing="1.2">BASED IN</text>
      <text x="676" y="160" font-family="${FONT_SANS}" font-size="22" font-weight="800" fill="${t.cityInk}" letter-spacing="-0.4">北京，中国</text>
      <text x="676" y="186" font-family="${FONT_SANS}" font-size="12.5" fill="${t.cityInk}" opacity="0.82">工位写 Go 分布式服务，</text>
      <text x="676" y="205" font-family="${FONT_SANS}" font-size="12.5" fill="${t.cityInk}" opacity="0.82">业余折腾 Niri 与 Wayland。</text>
    </g>
    <rect x="656.5" y="102.5" width="221" height="141" rx="20" fill="none" stroke="${t.outlineVariant}" stroke-width="1"/>
  </g>

  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="26" fill="none" stroke="${t.outlineVariant}" stroke-width="1"/>
</svg>`;
}

function renderBabryCardSvg(data, t) {
  const W = 442;
  const H = 290;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Babry 独立官网 — babry.kregonia.shop">
  <defs>
    <clipPath id="babryClip"><rect width="${W}" height="${H}" rx="26"/></clipPath>
    <linearGradient id="babryCardBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${t.babryBgStart}"/>
      <stop offset="100%" stop-color="${t.babryBgEnd}"/>
    </linearGradient>
    <linearGradient id="babryAccent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.babryAccent1}"/>
      <stop offset="100%" stop-color="${t.secondary}"/>
    </linearGradient>
    <radialGradient id="babryGlow" cx="85%" cy="15%" r="65%">
      <stop offset="0%" stop-color="${t.glow1}" stop-opacity="${t.name === "dark" ? "0.26" : "0.35"}"/>
      <stop offset="55%" stop-color="${t.glow2}" stop-opacity="${t.name === "dark" ? "0.16" : "0.28"}"/>
      <stop offset="100%" stop-color="${t.glow3}" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <g clip-path="url(#babryClip)">
    <rect width="${W}" height="${H}" fill="url(#babryCardBg)"/>
    <rect width="${W}" height="${H}" fill="url(#babryGlow)"/>

    <!-- Top Eyebrow + Live Pills -->
    <text x="26" y="36" font-family="${FONT_MONO}" font-size="11" font-weight="600" fill="${t.babryEyebrow}" letter-spacing="0.8">FLAGSHIP · babry.kregonia.shop</text>

    <g transform="translate(274, 18)">
      <rect width="68" height="24" rx="12" fill="${t.babryPillBg}" stroke="${t.babryPillBorder}" stroke-width="1"/>
      <text x="34" y="15.8" text-anchor="middle" font-family="${FONT_MONO}" font-size="11" font-weight="600" fill="${t.babryPillText}">${esc(data.babry.version)}</text>
    </g>
    <g transform="translate(348, 18)">
      <rect width="68" height="24" rx="12" fill="${t.babryStarBg}" stroke="${t.babryStarBorder}" stroke-width="1"/>
      <text x="34" y="15.8" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="${t.babryStarText}">★ ${esc(data.babry.stars)}</text>
    </g>

    <!-- Title & Tagline -->
    <text x="26" y="76" font-family="${FONT_SANS}" font-size="30" font-weight="800" fill="${t.babryText}" letter-spacing="-0.8">Babry<tspan fill="${t.babryAccent2}">.</tspan></text>
    <text x="128" y="74" font-family="${FONT_SANS}" font-size="14" font-weight="600" fill="${t.babryMuted}">让截图，懂得你想截什么</text>

    <!-- Stylized Miniature CV Detection Preview (Light & Dark Adaptive) -->
    <g transform="translate(26, 94)">
      <rect width="390" height="128" rx="16" fill="${t.babryScreenBg}" stroke="${t.babryScreenBorder}" stroke-width="1"/>
      <!-- Mini top bar -->
      <rect x="1" y="1" width="388" height="22" rx="15" fill="${t.babryBarBg}"/>
      <circle cx="15" cy="12" r="3.2" fill="#F294B9"/>
      <circle cx="26" cy="12" r="3.2" fill="#5CCBA0"/>
      <circle cx="37" cy="12" r="3.2" fill="#6CB4F2"/>
      <text x="148" y="15.5" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.5" fill="${t.babryMuted}">niri · babry CV 区域检测中</text>

      <!-- Left mock sidebar window -->
      <rect x="12" y="34" width="102" height="82" rx="8" fill="${t.babryWinBg}" stroke="${t.babryWinBorder}" stroke-width="1"/>
      <rect x="22" y="46" width="60" height="6" rx="3" fill="${t.outlineVariant}" opacity="0.7"/>
      <rect x="22" y="59" width="78" height="6" rx="3" fill="${t.outlineVariant}" opacity="0.5"/>
      <rect x="22" y="72" width="52" height="6" rx="3" fill="${t.outlineVariant}" opacity="0.5"/>
      <rect x="22" y="85" width="70" height="6" rx="3" fill="${t.outlineVariant}" opacity="0.5"/>

      <!-- Right mock code window with snapped selection frame -->
      <rect x="126" y="34" width="252" height="82" rx="8" fill="${t.babryWinBg}" stroke="${t.babryWinBorder}" stroke-width="1"/>
      <text x="138" y="53" font-family="${FONT_MONO}" font-size="10" fill="${t.babryCodeFn}"><tspan fill="${t.babryCodeKw}">fn</tspan> detect_regions(frame) {</text>
      <text x="138" y="69" font-family="${FONT_MONO}" font-size="10" fill="${t.babryCodeInk}">  sobel(gray) + color_diff(<tspan fill="${t.babryCodeStr}">0.18</tspan>)</text>
      <text x="138" y="85" font-family="${FONT_MONO}" font-size="10" fill="${t.babryCodeInk}">  layout::merge(edges, blocks)</text>
      <text x="138" y="101" font-family="${FONT_MONO}" font-size="10" fill="${t.babryCodeCom}">  // hover → snap → annotate</text>

      <!-- Active CV Snap Bounding Box -->
      <rect x="122" y="31" width="259" height="87" rx="9" fill="${t.name === "dark" ? "rgba(147,204,255,0.08)" : "rgba(53,124,194,0.06)"}" stroke="url(#babryAccent)" stroke-width="1.8"/>
      <rect x="268" y="22" width="104" height="17" rx="6" fill="${t.babryAccent2}"/>
      <text x="320" y="33.5" text-anchor="middle" font-family="${FONT_MONO}" font-size="8.8" font-weight="700" fill="${t.onTertiary}">842 × 196 · 已吸附</text>
      <circle cx="122" cy="31" r="3.5" fill="#FFFFFF" stroke="${t.babryAccent1}" stroke-width="1.5"/>
      <circle cx="381" cy="31" r="3.5" fill="#FFFFFF" stroke="${t.secondary}" stroke-width="1.5"/>
      <circle cx="122" cy="118" r="3.5" fill="#FFFFFF" stroke="${t.babryAccent1}" stroke-width="1.5"/>
      <circle cx="381" cy="118" r="3.5" fill="#FFFFFF" stroke="${t.secondary}" stroke-width="1.5"/>
    </g>

    <!-- Bottom Specs + CTA -->
    <text x="26" y="253" font-family="${FONT_MONO}" font-size="11.5" font-weight="500" fill="${t.babryMuted}">Rust · Wayland / X11 · 66ms · 23MB</text>
    <g transform="translate(292, 234)">
      <rect width="124" height="32" rx="16" fill="${t.babryCtaBg}"/>
      <text x="62" y="20.2" text-anchor="middle" font-family="${FONT_SANS}" font-size="12.5" font-weight="700" fill="${t.babryCtaInk}">前往官网 ↗</text>
    </g>
  </g>

  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="26" fill="none" stroke="${t.babryBorder}" stroke-width="1"/>
</svg>`;
}

function renderBlogCardSvg(data, t) {
  const W = 442;
  const H = 290;
  const posts = (data.blogPosts || []).slice(0, 3);

  const postRows = posts
    .map((post, i) => {
      const y = 100 + i * 44;
      const title = truncateText(post.title, 36);
      const date = formatDate(post.publishedAt);
      return `
    <g transform="translate(26, ${y})">
      <rect width="390" height="36" rx="11" fill="${t.postRowBg}" stroke="${t.postRowBorder}" stroke-width="1"/>
      <text x="14" y="22.5" font-family="${FONT_SANS}" font-size="12.5" font-weight="600" fill="${t.onSurface}">${esc(title)}</text>
      <text x="376" y="22" text-anchor="end" font-family="${FONT_MONO}" font-size="10.5" fill="${t.onSurfaceVariant}">${esc(date)}</text>
    </g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="rblog 独立技术博客 — blog.kregonia.shop">
  <defs>
    <clipPath id="blogClip"><rect width="${W}" height="${H}" rx="26"/></clipPath>
    <linearGradient id="blogBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${t.blogCardStart}"/>
      <stop offset="100%" stop-color="${t.blogCardEnd}"/>
    </linearGradient>
    <linearGradient id="blogBadge" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${t.primary}"/>
      <stop offset="100%" stop-color="${t.tertiary}"/>
    </linearGradient>
  </defs>

  <g clip-path="url(#blogClip)">
    <rect width="${W}" height="${H}" fill="url(#blogBg)"/>
    <text x="424" y="274" text-anchor="end" font-family="${FONT_MONO}" font-size="112" font-weight="800" fill="${t.primary}" opacity="${t.name === "dark" ? "0.06" : "0.05"}">r/</text>

    <!-- Header -->
    <text x="26" y="36" font-family="${FONT_MONO}" font-size="11" font-weight="600" fill="${t.primary}" letter-spacing="0.8">WRITING · blog.kregonia.shop</text>

    <g transform="translate(332, 18)">
      <rect width="84" height="24" rx="12" fill="${t.secondaryContainer}"/>
      <text x="42" y="15.8" text-anchor="middle" font-family="${FONT_MONO}" font-size="11" font-weight="600" fill="${t.onSecondaryContainer}">r/ rblog</text>
    </g>

    <text x="26" y="76" font-family="${FONT_SANS}" font-size="26" font-weight="800" fill="${t.onSurface}" letter-spacing="-0.6">把思考，写成文章。</text>

    <!-- Live Top 3 Blog Posts -->
    ${postRows}

    <!-- Bottom Footer + CTA -->
    <text x="26" y="253" font-family="${FONT_SANS}" font-size="12" fill="${t.onSurfaceVariant}">Go · SQLite · React 独立写作空间</text>
    <g transform="translate(292, 234)">
      <rect width="124" height="32" rx="16" fill="${t.primary}"/>
      <text x="62" y="20.2" text-anchor="middle" font-family="${FONT_SANS}" font-size="12.5" font-weight="700" fill="${t.onPrimary}">阅读博客 ↗</text>
    </g>
  </g>

  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="26" fill="none" stroke="${t.outlineVariant}" stroke-width="1"/>
</svg>`;
}

function renderStackSvg(t) {
  const W = 900;
  const H = 192;

  const groups = [
    {
      title: "后端与分布式",
      items: [
        { name: "Go", abbr: "Go", color: "#00ADD8" },
        { name: "gRPC", abbr: "RPC", color: "#244C5A" },
        { name: "Protobuf", abbr: "PB", color: "#4285F4" },
        { name: "SQLite", abbr: "SQL", color: "#0F80CC" },
        { name: "Docker", abbr: "DK", color: "#1D63ED" },
        { name: "Linux", abbr: "LX", color: "#455A64" },
      ],
    },
    {
      title: "系统与桌面工具",
      items: [
        { name: "Rust", abbr: "RS", color: "#CE7E4B" },
        { name: "Zig", abbr: "ZG", color: "#F7A41D" },
        { name: "Niri", abbr: "NI", color: "#6D5BD0" },
        { name: "Wayland", abbr: "WL", color: "#2E7D32" },
        { name: "Shell", abbr: "SH", color: "#4EAA25" },
        { name: "Makefile", abbr: "MK", color: "#6D4C41" },
      ],
    },
    {
      title: "Web 与工程化",
      items: [
        { name: "React", abbr: "RE", color: "#149ECA" },
        { name: "TypeScript", abbr: "TS", color: "#3178C6" },
        { name: "Bun", abbr: "BN", color: "#D9A35B" },
        { name: "Vite", abbr: "VI", color: "#8A63FF" },
        { name: "Nginx", abbr: "NG", color: "#009639" },
        { name: "SSR / SEO", abbr: "SR", color: "#E2557F" },
      ],
    },
  ];

  const colW = 274;
  const gap = 16;

  const columnsSvg = groups
    .map((group, gi) => {
      const gx = 22 + gi * (colW + gap);
      const pills = group.items
        .map((item, idx) => {
          const col = idx % 2;
          const row = Math.floor(idx / 2);
          const px = gx + 14 + col * 126;
          const py = 54 + row * 39;
          return `
          <g transform="translate(${px}, ${py})">
            <rect width="120" height="31" rx="10" fill="${t.surfaceLowest}" stroke="${t.outlineVariant}" stroke-width="0.9"/>
            <rect x="5" y="5" width="21" height="21" rx="6" fill="${item.color}"/>
            <text x="15.5" y="19" text-anchor="middle" font-family="${FONT_MONO}" font-size="8.2" font-weight="700" fill="#FFFFFF">${esc(item.abbr)}</text>
            <text x="33" y="19.5" font-family="${FONT_SANS}" font-size="11.8" font-weight="600" fill="${t.onSurface}">${esc(item.name)}</text>
          </g>`;
        })
        .join("");

      return `
      <rect x="${gx}" y="16" width="${colW}" height="160" rx="20" fill="${t.surfaceLow}" stroke="${t.outlineVariant}" stroke-width="1"/>
      <text x="${gx + 16}" y="40" font-family="${FONT_SANS}" font-size="13" font-weight="700" fill="${t.onSurface}">${esc(group.title)}</text>
      ${pills}`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="技术栈 — 趁手的工具箱">
  <defs>
    <clipPath id="stackClip"><rect width="${W}" height="${H}" rx="26"/></clipPath>
  </defs>
  <g clip-path="url(#stackClip)">
    <rect width="${W}" height="${H}" fill="${t.surface}"/>
    ${columnsSvg}
  </g>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="26" fill="none" stroke="${t.outlineVariant}" stroke-width="1"/>
</svg>`;
}

function renderBilibiliSvg(data, t) {
  const W = 900;
  const H = 132;
  const avatarContent = data.avatars.bilibili
    ? `<image href="${data.avatars.bilibili}" x="30" y="28" width="76" height="76" preserveAspectRatio="xMidYMid slice" clip-path="url(#biliAvatarClip)"/>`
    : `<circle cx="68" cy="66" r="38" fill="${t.biliAccent}"/>
       <polygon points="61,54 81,66 61,78" fill="#FFFFFF"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bilibili 个人视频创作者 — UID 384049193">
  <defs>
    <clipPath id="biliClip"><rect width="${W}" height="${H}" rx="26"/></clipPath>
    <clipPath id="biliAvatarClip"><circle cx="68" cy="66" r="38"/></clipPath>
    <linearGradient id="biliBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${t.biliCardStart}"/>
      <stop offset="100%" stop-color="${t.biliCardEnd}"/>
    </linearGradient>
  </defs>

  <g clip-path="url(#biliClip)">
    <rect width="${W}" height="${H}" fill="url(#biliBg)"/>

    <!-- Avatar -->
    ${avatarContent}
    <circle cx="68" cy="66" r="38" fill="none" stroke="${t.biliAccent}" stroke-width="2.5" opacity="0.6"/>

    <!-- Profile Meta -->
    <text x="124" y="42" font-family="${FONT_MONO}" font-size="10.5" font-weight="700" fill="${t.biliAccent}" letter-spacing="0.9">BILIBILI · 个人视频创作者 · UID ${esc(data.bilibili.uid)}</text>
    <text x="124" y="72" font-family="${FONT_SANS}" font-size="22" font-weight="800" fill="${t.onSurface}">${esc(data.bilibili.name)}</text>
    <rect x="216" y="54" width="42" height="21" rx="7" fill="${t.biliAccent}"/>
    <text x="237" y="68.5" text-anchor="middle" font-family="${FONT_MONO}" font-size="11" font-weight="700" fill="${t.biliOnAccent}">LV${esc(data.bilibili.level)}</text>
    <text x="124" y="98" font-family="${FONT_SANS}" font-size="12.5" fill="${t.onSurfaceVariant}">在镜头前聊聊代码与生活 · 分享开发折腾记录、工具实践与日常</text>

    <!-- Live Metrics -->
    <g transform="translate(534, 34)">
      <rect width="194" height="64" rx="18" fill="${t.surfaceLowest}" stroke="${t.outlineVariant}" stroke-width="1"/>
      <text x="36" y="34" text-anchor="middle" font-family="${FONT_SANS}" font-size="19" font-weight="800" fill="${t.onSurface}">${esc(data.bilibili.fans)}</text>
      <text x="36" y="52" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" fill="${t.onSurfaceVariant}">粉丝</text>

      <line x1="68" y1="16" x2="68" y2="48" stroke="${t.outlineVariant}" stroke-width="1" opacity="0.6"/>
      <text x="98" y="34" text-anchor="middle" font-family="${FONT_SANS}" font-size="19" font-weight="800" fill="${t.onSurface}">${esc(data.bilibili.archiveCount)}</text>
      <text x="98" y="52" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" fill="${t.onSurfaceVariant}">投稿</text>

      <line x1="128" y1="16" x2="128" y2="48" stroke="${t.outlineVariant}" stroke-width="1" opacity="0.6"/>
      <text x="160" y="34" text-anchor="middle" font-family="${FONT_SANS}" font-size="19" font-weight="800" fill="${t.onSurface}">${esc(data.bilibili.likeNum)}</text>
      <text x="160" y="52" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" fill="${t.onSurfaceVariant}">获赞</text>
    </g>

    <!-- CTA -->
    <g transform="translate(744, 47)">
      <rect width="132" height="38" rx="19" fill="${t.biliAccent}"/>
      <text x="66" y="23.5" text-anchor="middle" font-family="${FONT_SANS}" font-size="13" font-weight="700" fill="${t.biliOnAccent}">前往 B 站空间 ↗</text>
    </g>
  </g>

  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="26" fill="none" stroke="${t.outlineVariant}" stroke-width="1"/>
</svg>`;
}

async function main() {
  const data = await loadLiveData();
  await mkdir(ASSETS_DIR, { recursive: true });

  const outputs = [];
  for (const mode of ["light", "dark"]) {
    const theme = THEMES[mode];
    const files = [
      [`hero-${mode}.svg`, renderHeroSvg(data, theme)],
      [`bento-${mode}.svg`, renderBentoSvg(data, theme)],
      [`card-babry-${mode}.svg`, renderBabryCardSvg(data, theme)],
      [`card-blog-${mode}.svg`, renderBlogCardSvg(data, theme)],
      [`stack-${mode}.svg`, renderStackSvg(theme)],
      [`bilibili-${mode}.svg`, renderBilibiliSvg(data, theme)],
    ];
    for (const [name, content] of files) {
      await writeFile(path.join(ASSETS_DIR, name), content, "utf8");
      outputs.push(name);
    }
  }

  console.log(
    JSON.stringify(
      {
        generated: outputs.length,
        githubRepos: data.github.publicRepos,
        totalStars: data.github.totalStars,
        babryStars: data.babry.stars,
        babryVersion: data.babry.version,
        bilibiliFans: data.bilibili.fans,
        blogPosts: data.blogPosts.length,
        embeddedGithubAvatar: Boolean(data.avatars.github),
        embeddedBilibiliAvatar: Boolean(data.avatars.bilibili),
      },
      null,
      2,
    ),
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
