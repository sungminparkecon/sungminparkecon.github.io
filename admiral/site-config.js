// Admiral lives in /admiral/ inside the existing personal website repository.
// Set this explicitly: a subfolder is not a separate GitHub repository.
// Upload both archives as assets of a GitHub Release tagged v0.5.1.
window.ADMIRAL_SITE = {
  repository: "sungminparkecon/sungminparkecon.github.io",
  releaseTag: "v0.5.1",
  windowsFile: "admiral-0.5.1-windows-x86_64.zip",
  linuxFile: "admiral-steam-deck.tar.gz",
  // Compressed download bytes from release/release-0.5.1.json.
  windowsBytes: 705345045,
  linuxBytes: 906361881
};
