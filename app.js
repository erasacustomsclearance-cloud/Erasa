const db = supabase.createClient(CONFIG.URL, CONFIG.KEY);
const $ = id => document.getElementById(id);
const STAGES = ["جديد","قيد المراجعة","في الجمارك","بانتظار الدفع","تم الإفراج","تم التسليم"];
const ALL = [...STAGES,"مستندات ناقصة","مرفوض"];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const phoneEmail = p => p.replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/\D/g, "").replace(/^00/, "") + "@" + CONFIG.DOMAIN;

async function login(){
  const {error} = await db.auth.signInWithPassword({email: phoneEmail($("phone").value), password: $("pass").value});
  if (error) return alert("تعذر الدخول. تأكد من رقم الهاتف وكلمة المرور.");
  location.reload();
}
async function logout(){ await db.auth.signOut(); location.reload(); }

function card(r){
  const step = STAGES.indexOf(r.status);
  return `<h3>طلب رقم ${r.num}: ${esc(r.goods)}</h3>
  <span class="stamp ${step<0?'bad':''}">${esc(r.status)}</span>
  <div class="track">${STAGES.map((_,i)=>`<i class="${i<=step?'on':''}"></i>`).join("")}</div>
  <div>رقم البوليصة: ${esc(r.bl)}<br>بلد المنشأ: ${esc(r.origin)}<br>طريقة الدفع: ${esc(r.payment)}<br>التاريخ: ${new Date(r.created_at).toLocaleDateString("ar")}</div>
  ${r.notes?`<p>ملاحظات: ${esc(r.notes)}</p>`:""}
  <p>${r.files.map((f,i)=>`<a href="#" onclick="openFile('${esc(f)}');return false">${i?'مستند '+i:'البوليصة'}</a>`).join("")}</p>
  ${r.reply?`<div class="reply">${esc(r.reply)}</div>`:""}`;
}
async function openFile(path){
  const w = window.open();
  const {data,error} = await db.storage.from("docs").createSignedUrl(path, 120);
  if (error) { w.close(); return alert("تعذر فتح الملف"); }
  w.location = data.signedUrl;
}
