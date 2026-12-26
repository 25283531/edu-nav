// 三站部署：EdgeOne nav.250886.xyz 为正式主站，Cloudflare edu 为备用（均根路径），GitHub Pages 为镜像（/edu-nav/ 子路径）。
// 构建时通过 BASE_PATH 环境变量注入 base，站内链接统一走 withBase() 适配两种路径。
export const PRIMARY_SITE = 'https://nav.250886.xyz';

const rawBase = import.meta.env.BASE_URL;
const base = rawBase.endsWith('/') ? rawBase : rawBase + '/';

export function withBase(path: string): string {
  if (!path) return base;
  if (/^(https?:)?\/\//.test(path) || path.startsWith('mailto:') || path.startsWith('#')) {
    return path;
  }
  return base + path.replace(/^\//, '');
}

// canonical / OG 始终指向主站，避免双站被搜索引擎当作重复内容。
export function primaryUrl(pathname: string): string {
  const baseTrimmed = base.replace(/\/$/, '');
  let path = pathname;
  if (baseTrimmed && pathname === baseTrimmed) path = '/';
  else if (base !== '/' && pathname.startsWith(base)) path = '/' + pathname.slice(base.length);
  return new URL(path, PRIMARY_SITE).href;
}
