export const REPO_SLUG = 'suryanshp1/Lumen-Player-app';
export const TAP_REPO_SLUG = 'suryanshp1/homebrew-tap';
export const CASK_PATH = 'Casks/lumen.rb';
export const SITE_URL = 'https://lumen-player-web.pages.dev';
export const HOMEBREW_TAP_CMD = 'brew tap suryanshp1/tap';
export const HOMEBREW_ONELINE_CMD = 'brew install --cask suryanshp1/tap/lumen';
export const HOMEBREW_UPGRADE_CMD = 'brew update && brew upgrade --cask lumen';
export const GATEKEEPER_CMD = 'xattr -cr "/Applications/Lumen Player.app"';

export interface ReleaseAssetInfo {
  name: string;
  url: string;
  sizeBytes: number;
}

export interface ReleaseInfo {
  version: string;
  tag: string;
  publishedAt: string | null;
  releaseUrl: string;
  dmgName: string;
  dmgUrl: string;
  dmgSizeBytes: number;
  sha256: string | null;
  sha256Url: string;
  dylibSumsUrl: string;
  nativeDepsUrl: string;
  sbomUrl: string;
  isLive: boolean;
}

const FALLBACK_VERSION = '1.0.0';
const FALLBACK_TAG = `v${FALLBACK_VERSION}`;
const FALLBACK_DMG_NAME = `LumenPlayer_${FALLBACK_VERSION}_aarch64.dmg`;
const FALLBACK_BASE_URL = `https://github.com/${REPO_SLUG}/releases/download/${FALLBACK_TAG}`;

export const FALLBACK_RELEASE: ReleaseInfo = {
  version: FALLBACK_VERSION,
  tag: FALLBACK_TAG,
  publishedAt: null,
  releaseUrl: `https://github.com/${REPO_SLUG}/releases`,
  dmgName: FALLBACK_DMG_NAME,
  dmgUrl: `${FALLBACK_BASE_URL}/${FALLBACK_DMG_NAME}`,
  dmgSizeBytes: 0,
  sha256: null,
  sha256Url: `${FALLBACK_BASE_URL}/${FALLBACK_DMG_NAME}.sha256`,
  dylibSumsUrl: `${FALLBACK_BASE_URL}/DYLIB-SHA256SUMS.txt`,
  nativeDepsUrl: `${FALLBACK_BASE_URL}/NATIVE-DEPS.txt`,
  sbomUrl: `${FALLBACK_BASE_URL}/cargo-sbom.json`,
  isLive: false,
};

interface GitHubAsset {
  name: string;
  browser_download_url: string;
  size: number;
}

interface GitHubReleaseResponse {
  tag_name: string;
  published_at: string;
  html_url: string;
  assets: GitHubAsset[];
}

export function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return 'Available on release';
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

export async function getLatestRelease(): Promise<ReleaseInfo> {
  const token = import.meta.env.GITHUB_TOKEN as string | undefined;
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'Lumen-Player-web',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const res = await fetch(
      `https://api.github.com/repos/${REPO_SLUG}/releases/latest`,
      { headers, signal: AbortSignal.timeout(8000) }
    );
    if (!res.ok) {
      return FALLBACK_RELEASE;
    }

    const data = (await res.json()) as GitHubReleaseResponse;
    const tag = data.tag_name || FALLBACK_TAG;
    const version = tag.replace(/^v/, '');
    const expectedDmgName = `LumenPlayer_${version}_aarch64.dmg`;
    const base = `https://github.com/${REPO_SLUG}/releases/download/${tag}`;

    const dmgAsset =
      data.assets.find((a) => a.name === expectedDmgName) ||
      data.assets.find((a) => a.name.endsWith('_aarch64.dmg'));
    const shaAsset = data.assets.find(
      (a) => a.name === `${dmgAsset?.name || expectedDmgName}.sha256`
    );
    const dylibAsset = data.assets.find((a) => a.name === 'DYLIB-SHA256SUMS.txt');
    const depsAsset = data.assets.find((a) => a.name === 'NATIVE-DEPS.txt');
    const sbomAsset = data.assets.find((a) => a.name === 'cargo-sbom.json');

    let sha256: string | null = null;
    if (shaAsset?.browser_download_url) {
      try {
        const shaRes = await fetch(shaAsset.browser_download_url, {
          signal: AbortSignal.timeout(8000),
        });
        if (shaRes.ok) {
          const text = (await shaRes.text()).trim();
          const match = text.match(/^([0-9a-f]{64})/i);
          if (match) sha256 = match[1].toLowerCase();
        }
      } catch {
        sha256 = null;
      }
    }

    return {
      version,
      tag,
      publishedAt: data.published_at || null,
      releaseUrl: data.html_url || `https://github.com/${REPO_SLUG}/releases/tag/${tag}`,
      dmgName: dmgAsset?.name || expectedDmgName,
      dmgUrl: dmgAsset?.browser_download_url || `${base}/${expectedDmgName}`,
      dmgSizeBytes: dmgAsset?.size || 0,
      sha256,
      sha256Url: shaAsset?.browser_download_url || `${base}/${expectedDmgName}.sha256`,
      dylibSumsUrl: dylibAsset?.browser_download_url || `${base}/DYLIB-SHA256SUMS.txt`,
      nativeDepsUrl: depsAsset?.browser_download_url || `${base}/NATIVE-DEPS.txt`,
      sbomUrl: sbomAsset?.browser_download_url || `${base}/cargo-sbom.json`,
      isLive: true,
    };
  } catch {
    return FALLBACK_RELEASE;
  }
}
