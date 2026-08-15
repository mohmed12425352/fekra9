const fs = require('fs');
const { createClient } = require('@supabase/supabase-js');
const env = Object.fromEntries(fs.readFileSync('.env','utf8').split(/\r?\n/).filter(Boolean).filter(l=>!l.startsWith('#')).map(l=>{const i=l.indexOf('='); return [l.slice(0,i), l.slice(i+1).replace(/^\"|\"$/g,'')];}));
const supabase=createClient(env.SUPABASE_URL,env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false}});
const tables=['profiles','courses','modules','lessons','enrollments','orders','reviews','lesson_progress','access_codes','notifications','chat_messages','live_sessions','support_conversations','app_settings','student_works','success_stories'];
(async()=>{for(const t of tables){const {count,error}=await supabase.from(t).select('*',{count:'exact',head:true}); console.log(t, error?('ERROR '+error.message):('OK '+count));}})();
