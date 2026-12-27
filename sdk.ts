export const hostVersion='0.5.11'
export const capabilities={
 covers:['assets.pool',1,200],queue:['playback.sequence',1,5],dates:['media.published',1,72],
 filter:['media.duration',16,120],viewport:['player.viewport',5,50],home:['navigation.sources',1,10],
 landing:['navigation.home',1,2],badge:['media.duration',1,86400],
 counter:['queue.count',1,9999],preset:['media.duration',1,1440],fresh:['media.published',1,720]
} as const
export type Kind=keyof typeof capabilities
export type Mod={id:string,name:string,api:number,version:string,kind:Kind,permissions:string[],value:number,minHost?:string,requires?:Record<string,string>,conflicts?:string[]}
export type RecordMod={mod:Mod,enabled:boolean,previous?:Mod}
export type Registry=Record<string,RecordMod>
const own=(a:object,k:string)=>Object.prototype.hasOwnProperty.call(a,k)
function requireValid(ok:boolean,msg:string):asserts ok{if(!ok)throw Error(msg)}
export function parse(raw:string):Mod{
 requireValid(typeof raw==='string'&&raw.length<=32768&&new TextEncoder().encode(raw).length<=32768,'安装包过大')
 const m=JSON.parse(raw)
 requireValid(m&&typeof m.kind==='string'&&own(capabilities,m.kind),'不支持此能力')
 const validId=(v:unknown)=>typeof v==='string'&&/^[a-z][a-z0-9-]{1,22}\.[a-z][a-z0-9-]{0,30}$/.test(v)
 const version=(v:unknown)=>typeof v==='string'&&/^(0|[1-9]\d{0,3})(\.(0|[1-9]\d{0,3})){2}$/.test(v)
 const keys=m.api===2?'api,conflicts,id,kind,minHost,name,permissions,requires,value,version':'api,id,kind,name,permissions,value,version'
 requireValid(Object.keys(m).sort().join(',')===keys,'声明字段不匹配')
 const [perm,min,max]=capabilities[m.kind as Kind]
 requireValid(validId(m.id),'标识无效')
 if(m.api===2){
  requireValid(['counter','preset','fresh','badge'].includes(m.kind)&&!m.id.startsWith('plus.'),'类型或标识不匹配')
  if(m.kind==='preset'||m.kind==='counter'){
   const dep=m.kind==='preset'?'plus.filter':'plus.queue'
   requireValid(m.requires?.[dep],'需要声明依赖 '+dep)
  }
  requireValid(version(m.minHost),'宿主版本无效')
  requireValid(!!m.requires&&typeof m.requires==='object'&&!Array.isArray(m.requires)&&Object.keys(m.requires).length<=16&&Object.entries(m.requires).every(([k,v])=>validId(k)&&k!==m.id&&version(v)),'依赖无效')
  requireValid(Array.isArray(m.conflicts)&&m.conflicts.length<=16&&m.conflicts.every((id:string)=>validId(id)&&id!==m.id&&!own(m.requires,id)),'冲突声明无效')
 }else{
  requireValid(m.api===1&&!['counter','preset','fresh'].includes(m.kind),'不支持此接口')
  requireValid(m.kind==='badge'?!m.id.startsWith('plus.'):m.id==='plus.'+m.kind,'接口标识不匹配')
 }
 requireValid(typeof m.name==='string'&&/^[\p{L}\p{N} ·_-]{1,26}$/u.test(m.name)&&!!m.name.trim(),'名称无效')
 requireValid(typeof m.version==='string'&&/^(0|[1-9]\d{0,3})(\.(0|[1-9]\d{0,3})){2}$/.test(m.version),'版本无效')
 requireValid(Array.isArray(m.permissions)&&m.permissions.length===1&&m.permissions[0]===perm,'权限不匹配')
 requireValid(Number.isInteger(m.value)&&m.value>=min&&m.value<=max,'规则参数超出范围')
 return m
}
export function number(v:string){return v.split('-')[0].split('.').reduce((a,b)=>a*10000+Number(b),0)}
function problem(reg:Registry,id:string,stack=new Set<string>(),seen=new Set<string>()):string{
 const m=reg[id].mod
 if(stack.has(id))return '循环依赖 '+id
 if(seen.has(id))return ''
 seen.add(id)
 if(m.minHost&&number(m.minHost)>number(hostVersion))return '需要宿主 '+m.minHost
 for(const other of Object.values(reg)){
  if(other.enabled&&(m.conflicts?.includes(other.mod.id)||other.mod.conflicts?.includes(id)))return '冲突 '+other.mod.id
 }
 stack.add(id)
 for(const [dep,min] of Object.entries(m.requires??{})){
  if(!reg[dep]?.enabled||number(reg[dep].mod.version)<number(min))return '需要启用依赖 '+dep+' ≥ '+min
  const error=problem(reg,dep,stack,seen)
  if(error)return error
 }
 stack.delete(id)
 return ''
}
export function checked(reg:Registry){
 for(const [id,r] of Object.entries(reg))if(r.enabled){
  const error=problem(reg,id)
  requireValid(!error,id+' · '+error)
 }
 return reg
}
export function isolate(reg:Registry,errors:string[]){
 for(const [id,r] of Object.entries(reg))if(r.enabled){
  const error=problem(reg,id)
  if(error){reg[id]={...r,enabled:false};errors.push(id+' 已停用 · '+error)}
 }
 return reg
}
export function install(reg:Registry,input:Mod):Registry{
 const mod=parse(JSON.stringify(input)),old=reg[mod.id]
 requireValid(!mod.minHost||number(mod.minHost)<=number(hostVersion),'需要宿主 '+mod.minHost)
 requireValid(!!old||Object.keys(reg).length<32,'最多安装 32 个模组')
 requireValid(!old||number(mod.version)>number(old.mod.version),'请选择更高版本')
 requireValid(!old||mod.kind===old.mod.kind,'升级不能变更类型')
 return checked({...reg,[mod.id]:{mod,enabled:old?.enabled??true,previous:old?.mod}})
}
export function rollback(reg:Registry,id:string){
 const r=reg[id];requireValid(!!r?.previous,'没有可用旧版')
 return checked({...reg,[id]:{mod:r.previous,enabled:r.enabled}})
}
export function remove(reg:Registry,id:string){const out={...reg};delete out[id];return checked(out)}
export function restore(raw:string){
 const errors:string[]=[],registry:Registry={}
 try{
  const parsed=JSON.parse(raw)
  requireValid(parsed&&typeof parsed==='object'&&!Array.isArray(parsed)&&Object.keys(parsed).length<=32,'记录损坏')
  for(const [id,r] of Object.entries(parsed) as [string,RecordMod][]){
   if(typeof r?.enabled!=='boolean'){errors.push('已隔离无效记录');continue}
   function check(v:unknown){
    try{const m=parse(JSON.stringify(v));if(m.id===id)return m}catch{}
   }
   const mod=check(r.mod),previous=check(r.previous)
   if(mod){
    registry[id]={mod,previous,enabled:r.enabled}
    if(r.previous&&!previous)errors.push('已隔离损坏的旧版')
   }else if(previous){
    registry[id]={mod:previous,enabled:r.enabled}
    errors.push('当前包损坏，已恢复旧版')
   }else errors.push('已隔离一个无效模组')
  }
 }catch{errors.push('本地模组表损坏，请恢复默认模组')}
 return {registry:isolate(registry,errors),errors}
}
export function renderRule(m:Mod,seconds?:number){return m.kind==='badge'&&seconds&&seconds>=m.value?m.name:''}
