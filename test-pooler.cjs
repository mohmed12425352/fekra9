const { Client } = require('pg');
const password = process.env.SUPABASE_DB_PASSWORD;
const hosts=['aws-0-us-east-1.pooler.supabase.com','aws-0-eu-central-1.pooler.supabase.com','aws-0-ap-southeast-1.pooler.supabase.com'];
(async()=>{for(const host of hosts){const c=new Client({host,port:6543,database:'postgres',user:'postgres.uthgyqxpkbyssyefsnli',password,ssl:{rejectUnauthorized:false},connectionTimeoutMillis:8000});try{await c.connect(); console.log('OK '+host); await c.end(); return;}catch(e){console.log('FAIL '+host+' '+e.message); try{await c.end()}catch{}}}})();
