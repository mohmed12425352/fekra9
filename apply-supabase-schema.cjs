const fs = require('fs');
const { Client } = require('pg');
const password = process.env.SUPABASE_DB_PASSWORD;
const sql = fs.readFileSync('supabase/new-project-core-schema.sql','utf8');
const client = new Client({
  host: 'db.uthgyqxpkbyssyefsnli.supabase.co',
  port: 5432,
  database: 'postgres',
  user: 'postgres',
  password,
  ssl: { rejectUnauthorized: false },
  connectionTimeoutMillis: 20000,
});
(async()=>{
  await client.connect();
  await client.query(sql);
  const res = await client.query("select table_name from information_schema.tables where table_schema='public' and table_name in ('profiles','courses','modules','lessons','enrollments','orders','reviews','lesson_progress','access_codes','app_settings') order by table_name");
  console.log(res.rows.map(r=>r.table_name).join(','));
  await client.end();
})().catch(async e=>{ console.error(e.message); try{await client.end()}catch{}; process.exit(1); });
