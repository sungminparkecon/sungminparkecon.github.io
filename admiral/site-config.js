// Admiral lives in /admiral/ inside the existing personal website repository.
// Set this explicitly: a subfolder is not a separate GitHub repository.
// Upload all three archives and their checksums as assets of a GitHub Release tagged v0.5.2.
window.ADMIRAL_SITE = {
  repository: "sungminparkecon/sungminparkecon.github.io",
  releaseTag: "v0.5.2",
  windowsFile: "admiral-0.5.2-windows-x86_64.zip",
  linuxFile: "admiral-0.5.2-linux-x86_64.tar.gz",
  // Compressed download bytes from release/release-0.5.2.json.
  windowsBytes: 705355864,
  sourcesFile: "admiral-0.5.2-linux-third-party-sources.tar.gz",
  sourcesBytes: 492088188,
  linuxBytes: 796159236
};
