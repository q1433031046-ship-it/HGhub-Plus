import {readFileSync,writeFileSync} from 'node:fs'
import {parse,hostVersion,checked,install} from './sdk.ts'

const [action,path,...deps]=process.argv.slice(2)
if(!path?.endsWith('.hgmod'))throw Error('Usage: node mod-tool.mjs init|check|verify file.hgmod [dependencies.hgmod ...]')
function load(file){
 const mod=parse(readFileSync(file,'utf8'))
 if(mod.id.startsWith('plus.'))throw Error('Reserved namespace')
 return mod
}
if(action==='init'){
 const spec={id:'local.quick',name:'十分钟起',version:'1.0.0',api:2,minHost:hostVersion,kind:'preset',value:10,permissions:['media.duration'],requires:{'plus.filter':'1.0.0'},conflicts:[]}
 writeFileSync(path,JSON.stringify(parse(JSON.stringify(spec)),null,2),{flag:'wx'})
}else if(action==='verify'){
 const defaults=JSON.parse(readFileSync(new URL('./catalog.json',import.meta.url),'utf8'))
 let registry={}
 for(const m of defaults)registry=install(registry,m)
 for(const file of [...deps,path])registry=install(registry,load(file))
 checked(registry)
}else if(action!=='check')throw Error('Unknown command')
const mod=load(path)
console.log(action,mod.id,mod.version,mod.kind,'API',mod.api)
