// 앱용 www/ 폴더 만들기
// - index.html(웹 버전)을 그대로 가져와서
// - 구글 폰트 대신 앱 안에 넣은 폰트를 쓰게 바꾸고 (인터넷 없어도 글꼴 유지)
// - 앱 전용 기능(진동, 공유창, 뒤로가기 버튼)을 연결하는 스크립트를 넣습니다.
import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync } from 'node:fs';
import { dirname, join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'www');
const nm = join(root, 'node_modules');

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'fonts'), { recursive: true });

// 게임에서 쓰는 글꼴과 굵기 (index.html의 구글 폰트 주소와 같게 유지)
const FONT_CSS = [
  '@fontsource/black-han-sans/400.css',
  '@fontsource/noto-sans-kr/400.css',
  '@fontsource/noto-sans-kr/700.css',
  '@fontsource/noto-sans-kr/900.css',
  '@fontsource/alfa-slab-one/400.css',
  '@fontsource/orbitron/700.css',
  '@fontsource/orbitron/900.css',
  '@fontsource/press-start-2p/400.css',
];

let fontCss = '';
let fontCount = 0;
for (const rel of FONT_CSS) {
  const cssPath = join(nm, rel);
  const css = readFileSync(cssPath, 'utf8');
  // woff2만 남기고 파일을 www/fonts 로 복사
  fontCss += css.replace(/src:\s*url\(\.\/files\/([^)]+\.woff2)\)\s*format\('woff2'\)[^;]*;/g, (_, file) => {
    copyFileSync(join(dirname(cssPath), 'files', file), join(out, 'fonts', basename(file)));
    fontCount++;
    return `src: url(fonts/${file}) format('woff2');`;
  });
}
if (/url\(\.\/files/.test(fontCss)) throw new Error('font CSS rewrite missed a src line');
writeFileSync(join(out, 'fonts.css'), fontCss);

// Capacitor 런타임 (플러그인 연결용)
copyFileSync(join(nm, '@capacitor/core/dist/capacitor.js'), join(out, 'capacitor.js'));

const appShim = readFileSync(join(root, 'scripts/app-shim.js'), 'utf8');

let html = readFileSync(join(root, 'index.html'), 'utf8');
const fontLinks = /<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">\s*<link href="https:\/\/fonts\.googleapis\.com\/css2[^"]*" rel="stylesheet">/;
if (!fontLinks.test(html)) throw new Error('Google Fonts <link> not found in index.html — update build-www.mjs');
html = html.replace(fontLinks, '<link href="fonts.css" rel="stylesheet">\n<script src="capacitor.js"></script>\n<script>\n' + appShim + '\n</script>');
writeFileSync(join(out, 'index.html'), html);

console.log(`www/ ready: index.html + ${fontCount} font files`);
