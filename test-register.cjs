(async()=>{
 const email='test'+Date.now()+'@example.com';
 const res=await fetch('http://127.0.0.1:8080/api/auth/register',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:'Test User',email,password:'Test123456',phone:'01000000000'})});
 const text=await res.text(); console.log(res.status); console.log(text.slice(0,500));
})();
