// Admiral lives in /admiral/ inside the existing personal website repository.
// Set this explicitly: a subfolder is not a separate GitHub repository.
// Upload and verify all v0.20.0 platform packages before deploying this site.
window.ADMIRAL_SITE = {
  repository: "sungminparkecon/sungminparkecon.github.io",
  releaseTag: "v0.20.0",
  windowsTag: "v0.20.0",
  windowsVersion: "0.20.0",
  linuxVersion: "0.20.0",
  windowsFile: "admiral-0.20.0-windows-x86_64.zip",
  linuxFile: "admiral-0.20.0-linux-x86_64.tar.gz",
  // Compressed download bytes from release/release-0.20.0.json.
  windowsBytes: 812570093,
  sourcesFile: "admiral-0.20.0-linux-third-party-sources.tar.gz",
  sourcesBytes: 511571684,
  macArmVersion: "0.20.0",
  macIntelVersion: "0.20.0",
  macArmFile: "admiral-0.20.0-macos-arm64.zip",
  macIntelFile: "admiral-0.20.0-macos-x86_64.zip",
  macArmBytes: 812393275,
  macIntelBytes: 814439547,
  linuxBytes: 901175672
};
