// src/stage.js 를 인터넷 없이 열리는 파일 하나(stage.js)로 묶는다: node tools/build.mjs
// esbuild 와 three 는 앱 저장소(hitess-field-samples)에 깔린 것을 쓴다. 다른 PC 라면 TB_MODULES 로 node_modules 위치를 알려 준다.
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), mods = process.env.TB_MODULES ?? path.join(root, '../hitess-field-samples/node_modules');
const { build } = createRequire(path.join(mods, 'x.js'))('esbuild');
const r = await build({ absWorkingDir: root, entryPoints: ['src/stage.js'], outfile: 'stage.js', bundle: true, minify: true, format: 'iife', target: 'chrome110', charset: 'utf8', legalComments: 'none', loader: { '.webp': 'dataurl' }, nodePaths: [mods], metafile: true });
console.log('stage.js', Math.round(Object.values(r.metafile.outputs)[0].bytes / 1024) + 'KB');
