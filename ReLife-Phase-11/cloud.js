// Optional cloud saves. Credentials and access tokens stay in memory.
(()=>{
let session=null, config=null, busy=false;
const key='relife-cloud-config';
try{config=JSON.parse(localStorage.getItem(key)||'null')}catch(e){}
const valid=c=>c&&/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(c.url)&&typeof c.key==='string'&&c.key.length>20;
async function request(path,method='GET',body,auth=false){
 if(!valid(config))throw Error('Configure your Supabase project first.');
 const headers={apikey:config.key,'Content-Type':'application/json'};
 if(auth){if(!session)throw Error('Sign in first.');headers.Authorization='Bearer '+session.access_token;}
 const r=await fetch(config.url+path,{method,headers,...(body?{body:JSON.stringify(body)}:{})});
 const t=await r.text();let data;try{data=t?JSON.parse(t):null}catch(e){throw Error('Unexpected server response');}
 if(!r.ok)throw Error(data?.msg||data?.message||data?.error_description||'Request failed ('+r.status+')');return data;
}
function snapshot(){return {main:state,expeditions:JSON.parse(localStorage.getItem(EXP_KEY)||'null')};}
function show(){const b=modal('Cloud saves');b.append(el('p','Optional manual cloud backup. Sign in again after refreshing. Your local save remains available.'));
 const field=(label,type,value='')=>{const l=el('label',label);const i=el('input');i.type=type;i.value=value;i.autocomplete=type==='password'?'current-password':'off';l.append(i);b.append(l);return i;};
 const url=field('Supabase project URL','url',config?.url||'');const api=field('Publishable / anon key (never service role key)','text',config?.key||'');
 const run=async(fn)=>{if(busy)return;busy=true;try{await fn()}catch(e){toast(e.message)}finally{busy=false}};
 b.append(btn('Save connection',()=>{const c={url:url.value.trim().replace(/\/$/,''),key:api.value.trim()};if(!valid(c)){toast('Enter a valid Supabase URL and public key');return;}config=c;session=null;localStorage.setItem(key,JSON.stringify(c));show();toast('Connection settings saved');}));
 if(session){b.append(el('p','Signed in as '+session.user.email));b.append(btn('Upload local save',()=>run(async()=>{if(!confirm('Replace the cloud backup with this browser’s save?'))return;await request('/rest/v1/relife_saves?on_conflict=user_id','POST',{user_id:session.user.id,save_data:snapshot(),updated_at:new Date().toISOString()},true);toast('Cloud backup uploaded');})),btn('Download cloud save',()=>run(async()=>{const rows=await request('/rest/v1/relife_saves?select=save_data&user_id=eq.'+encodeURIComponent(session.user.id),'GET',null,true);if(!rows?.length)throw Error('No cloud backup found');const s=rows[0].save_data;const m=s?.main;if(!m||m.version!==2||typeof m.name!=='string'||!m.completed||typeof m.completed!=='object'||!m.visited||!Array.isArray(m.inventory)||!Number.isFinite(m.xp)||m.xp<0||!Number.isInteger(m.avatar)||m.avatar<0||m.avatar>=avatars.length||!Number.isInteger(m.guide)||m.guide<0||m.guide>=guides.length||!Number.isInteger(m.difficulty)||m.difficulty<0||m.difficulty>2||typeof m.notes!=='string')throw Error('Invalid cloud save');if(!confirm('Replace local progress and expedition data? Export a backup first.'))return;state={...fresh(),...m};save();if(s.expeditions&&Array.isArray(s.expeditions.done)&&s.expeditions.notes&&typeof s.expeditions.day==='string')localStorage.setItem(EXP_KEY,JSON.stringify(s.expeditions));else localStorage.removeItem(EXP_KEY);location.reload();})),btn('Sign out',()=>{session=null;show();}));return;}
 const email=field('Email','email');const password=field('Password','password');
 const login=async signup=>{if(!email.value||!password.value)throw Error('Enter email and password');const d=await request(signup?'/auth/v1/signup':'/auth/v1/token?grant_type=password','POST',{email:email.value.trim(),password:password.value});if(d?.access_token){session=d;show();toast('Signed in');}else{toast('Check your email to confirm, then sign in');}};
 b.append(btn('Sign in',()=>run(()=>login(false))),btn('Create account',()=>run(()=>login(true))));
}
$('cloud').onclick=show;
})();
