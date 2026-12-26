import {build} from 'esbuild'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
const dir=fileURLToPath(new URL('.',import.meta.url))
await mkdir(dir+'dist',{recursive:true})
for(const format of ['esm','iife']){
 await build({absWorkingDir:dir,entryPoints:['src/index.js'],bundle:true,format,target:'es2020',loader:{'.css':'text'},
    outfile:format==='esm'?'dist/index.js':'dist/veil.global.js',...(format==='iife'?{globalName:'VeilUI'}:{})})
}
const original=await readFile(dir+'tokens.css','utf8')
const flags='[data-veil]{--veil-solid-fill:initial;--veil-filter:initial}\n[data-veil][data-v-solid]{--veil-solid-fill:var(--v-base);--veil-filter:none}\n'
const extras='[data-veil][data-v-size="phone"],[data-veil][data-v-size="pad"]{--v-compactButton:var(--v-button);--v-compactRadius:var(--v-radius)}\n@media(max-width:1279px){[data-veil]:not([data-v-size]){--v-compactButton:var(--v-button);--v-compactRadius:var(--v-radius)}}\n'
await writeFile(dir+'dist/veil.css',original+flags+extras+await readFile(dir+'aliases.css','utf8'))
