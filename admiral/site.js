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
let repository = config.repository || '';
if (!repository && location.hostname.endsWith('.github.io')) {
  const owner = location.hostname.slice(0, -10);
  const project = location.pathname.split('/').filter(Boolean)[0];
  repository = owner + '/' + (project && project !== 'index.html' ? project : owner + '.github.io');
}
if (/^[\w.-]+\/[\w.-]+$/.test(repository)) {
  const base = 'https://github.com/' + repository + '/releases/download/' + encodeURIComponent(config.releaseTag);
  for (const [platform, label, file] of [['windows', 'Download for Windows', config.windowsFile], ['linux', 'Download for Linux', config.linuxFile], ['sources', 'Third-party library sources', config.sourcesFile]]) {
    if (!file) continue;
    const link = document.getElementById('download-' + platform);
    link.href = base + '/' + encodeURIComponent(file);
    link.removeAttribute('aria-disabled');
    const bytes = config[platform + 'Bytes'];
    const size = Number.isFinite(bytes) && bytes > 0
      ? ' · ' + Math.round(bytes / 1000000) + ' MB' : '';
    link.textContent = label + size;
  }
  const status = document.getElementById('download-status');
  status.textContent = 'Release notes and checksums: ';
  const release = document.createElement('a');
  release.href = 'https://github.com/' + repository + '/releases/tag/' + encodeURIComponent(config.releaseTag);
  release.textContent = config.releaseTag;
  status.append(release);
}
