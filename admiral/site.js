'use strict';
const thumbs = Array.from(document.querySelectorAll('[data-shot]'));
thumbs.forEach(button => button.addEventListener('click', () => {
  const image = document.getElementById('main-shot');
  const caption = button.dataset.caption;
  image.src = 'assets/screenshots/' + button.dataset.shot + '.webp';
  image.alt = caption;
  document.getElementById('full-shot').href = 'assets/screenshots/' + button.dataset.shot + '.png';
  document.getElementById('shot-caption').textContent = caption;
  document.getElementById('gallery-status').textContent = caption;
  thumbs.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
}));
const config = window.ADMIRAL_SITE || {};
const translations = {
  en: {labels: ['Windows preview', 'Linux preview', 'Third-party library sources', 'Mac (Apple Silicon) preview', 'Mac (Intel) preview'], release: 'Release notes and checksums: '},
  ko: {labels: ['Windows 체험판', 'Linux 체험판', '외부 라이브러리 소스 코드', 'Mac (Apple Silicon) 체험판', 'Mac (Intel) 체험판'], release: '업데이트 내역 및 체크섬: '},
  'zh-Hant': {labels: ['Windows 預覽版', 'Linux 預覽版', '第三方函式庫原始碼', 'Mac (Apple Silicon) 預覽版', 'Mac (Intel) 預覽版'], release: '更新說明與校驗碼：'},
  ja: {labels: ['Windows プレビュー版', 'Linux プレビュー版', '外部ライブラリーのソースコード', 'Mac (Apple Silicon) プレビュー版', 'Mac (Intel) プレビュー版'], release: '更新内容とチェックサム：'}
};
const text = translations[document.documentElement.lang] || translations.en;
const labels = text.labels;
let repository = config.repository || '';
if (!repository && location.hostname.endsWith('.github.io')) {
  const owner = location.hostname.slice(0, -10);
  const project = location.pathname.split('/').filter(Boolean)[0];
  repository = owner + '/' + (project && project !== 'index.html' ? project : owner + '.github.io');
}
if (/^[\w.-]+\/[\w.-]+$/.test(repository)) {
  const releases = 'https://github.com/' + repository + '/releases/download/';
  for (const [platform, label, file] of [['windows', labels[0], config.windowsFile], ['linux', labels[1], config.linuxFile], ['sources', labels[2], config.sourcesFile], ['macArm', labels[3], config.macArmFile], ['macIntel', labels[4], config.macIntelFile]]) {
    if (!file) continue;
    const link = document.getElementById('download-' + platform);
    const tag = config[platform + 'Tag'] || config.releaseTag;
    link.href = releases + encodeURIComponent(tag) + '/' + encodeURIComponent(file);
    link.removeAttribute('aria-disabled');
    const bytes = config[platform + 'Bytes'];
    const size = Number.isFinite(bytes) && bytes > 0
      ? ' · ' + Math.round(bytes / 1000000) + ' MB' : '';
    const version = config[platform + 'Version'];
    const labelNode = link.querySelector('.download-label') || link;
    labelNode.textContent = label + (version ? ' v' + version : '') + size;
  }
  const status = document.getElementById('download-status');
  status.textContent = text.release;
  const release = document.createElement('a');
  release.href = 'https://github.com/' + repository + '/releases/tag/' + encodeURIComponent(config.releaseTag);
  release.textContent = config.releaseTag;
  status.append(release);
}

// Manual battle slideshow: one painting and its history, with no timed changes.
const battleCarousel = document.querySelector('.battle-carousel');
if (battleCarousel) {
  const slides = Array.from(battleCarousel.querySelectorAll('.battle-slide'));
  const select = battleCarousel.querySelector('#battle-select');
  const count = battleCarousel.querySelector('.battle-count');
  const status = battleCarousel.querySelector('#battle-status');
  let current = 0;
  function showBattle(index, announce = true) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    select.value = String(current);
    count.textContent = `${current + 1} / ${slides.length}`;
    if (announce) status.textContent = `${count.textContent} · ${slides[current].querySelector('h3').textContent}`;
  }
  battleCarousel.classList.add('is-interactive');
  battleCarousel.querySelector('.battle-controls').hidden = false;
  battleCarousel.querySelector('[data-battle-prev]').addEventListener('click', () => showBattle(current - 1));
  battleCarousel.querySelector('[data-battle-next]').addEventListener('click', () => showBattle(current + 1));
  select.addEventListener('change', () => showBattle(Number(select.value)));
  battleCarousel.addEventListener('keydown', event => {
    if (event.target === select || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    showBattle(current + (event.key === 'ArrowRight' ? 1 : -1));
  });
  showBattle(0, false);
}
