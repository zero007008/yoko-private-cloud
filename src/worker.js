const SUPABASE_URL = "https://xcftbumiztecansioxme.supabase.co";
const SUPABASE_KEY = "sb_publishable_RXHbOjhiYeyrxNZNEF6Fpg_8jDS_d9z";
const BUCKET = "family-files";
const MAX_FILE_SIZE = 50 * 1024 * 1024;

const APP_HTML = String.raw`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#101322">
<title>Yoko Private Cloud</title>
<style>
:root{color-scheme:dark;--bg:#101322;--panel:#191e31;--panel2:#202740;--line:#303954;--text:#f4f5fb;--muted:#a8b0c5;--accent:#a99bff;--accent2:#e5a6dc;--danger:#ff8796;--ok:#80d8b0}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 10% 0%,#29234b 0,transparent 35%),var(--bg);color:var(--text);font:15px/1.5 system-ui,-apple-system,Segoe UI,sans-serif;min-height:100vh}button,input,select{font:inherit}button{cursor:pointer;border:0;border-radius:12px;padding:11px 15px;background:linear-gradient(135deg,var(--accent),var(--accent2));color:#171528;font-weight:750}button.secondary{background:var(--panel2);color:var(--text);border:1px solid var(--line)}button.danger{background:#482536;color:#ffdce2}button:disabled{opacity:.55;cursor:not-allowed}.wrap{width:min(100%,900px);margin:auto;padding:22px 16px 56px}.top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:24px}.brand{display:flex;align-items:center;gap:11px}.logo{width:42px;height:42px;border-radius:14px;background:linear-gradient(145deg,#a99bff,#e5a6dc);display:grid;place-items:center;color:#171528;font-size:21px;font-weight:900}.brand h1{font-size:17px;margin:0}.brand p{margin:2px 0 0;color:var(--muted);font-size:12px}.card{background:rgba(25,30,49,.92);border:1px solid var(--line);border-radius:20px;padding:20px;box-shadow:0 18px 60px #0003}.auth{max-width:440px;margin:8vh auto}.eyebrow{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);font-weight:800}.h2{font-size:25px;margin:6px 0 5px}.muted{color:var(--muted)}.field{display:grid;gap:6px;margin:14px 0}.field label{font-size:12px;color:var(--muted)}input,select{width:100%;border:1px solid var(--line);background:#11172a;color:var(--text);border-radius:11px;padding:12px;outline:none}input:focus,select:focus{border-color:var(--accent)}.actions{display:flex;gap:9px;flex-wrap:wrap;align-items:center}.auth .actions button{flex:1}.status{min-height:22px;color:var(--muted);font-size:13px;margin-top:12px}.status.error{color:var(--danger)}.status.ok{color:var(--ok)}.grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:16px 0}.metric{padding:16px;border-radius:15px;background:var(--panel2);border:1px solid var(--line)}.metric strong{display:block;font-size:23px}.metric span{color:var(--muted);font-size:12px}.section{margin-top:18px}.section-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px}.section-head h2{font-size:17px;margin:0}.file{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 0;border-top:1px solid var(--line)}.file:first-child{border-top:0}.file-name{min-width:0}.file-name strong{display:block;overflow-wrap:anywhere;font-size:14px}.file-name small{color:var(--muted);font-size:11px}.file-actions{display:flex;gap:7px;flex-shrink:0}.file-actions button{padding:8px 10px;font-size:12px}.empty{padding:26px 10px;text-align:center;color:var(--muted);border:1px dashed var(--line);border-radius:14px}.invite-box{display:grid;grid-template-columns:1fr 1fr;gap:10px}.hidden{display:none!important}.pill{display:inline-flex;padding:4px 9px;border-radius:30px;background:#2b3150;color:#dcd7ff;font-size:11px}.foot{color:#7e89a5;font-size:11px;text-align:center;margin-top:22px}@media(max-width:560px){.wrap{padding:16px 12px 40px}.card{padding:16px}.grid{gap:9px}.metric{padding:13px}.file{align-items:flex-start}.file-actions{flex-direction:column}.invite-box{grid-template-columns:1fr}.top{margin-bottom:16px}}
</style>
</head>
<body>
<div class="wrap">
<header class="top">
 <div class="brand"><div class="logo">Y</div><div><h1>Yoko Private Cloud</h1><p>Private files. Shared with family.</p></div></div>
 <button id="logoutBtn" class="secondary hidden">Sign out</button>
</header>
<section id="authView" class="card auth">
 <div class="eyebrow">Private family storage</div>
 <h2 class="h2">Your files, in one place.</h2>
 <p class="muted">Sign in or create an account to open your private cloud.</p>
 <div class="field"><label for="email">Email</label><input id="email" type="email" autocomplete="email" placeholder="you@example.com"></div>
 <div class="field"><label for="password">Password</label><input id="password" type="password" autocomplete="current-password" minlength="8" placeholder="At least 8 characters"></div>
 <div class="actions"><button id="loginBtn">Sign in</button><button id="signupBtn" class="secondary">Create account</button></div>
 <div id="authStatus" class="status" role="status"></div>
</section>
<main id="appView" class="hidden">
 <section class="card">
  <div class="eyebrow">Overview</div>
  <div class="section-head"><div><h2 class="h2" style="font-size:22px">Your cloud</h2><p id="welcome" class="muted" style="margin:3px 0 0"></p></div><span class="pill" id="rolePill">Member</span></div>
  <div class="field"><label for="familySelect">Family space</label><select id="familySelect"></select></div>
  <div class="grid"><div class="metric"><strong id="fileCount">0</strong><span>Files stored</span></div><div class="metric"><strong>50 MB</strong><span>Maximum per file</span></div></div>
  <div id="mainStatus" class="status" role="status"></div>
 </section>
 <section class="card section">
  <div class="section-head"><h2>Files</h2><button id="refreshBtn" class="secondary">Refresh</button></div>
  <div class="actions" style="margin-bottom:12px"><input id="fileInput" type="file" style="padding:9px;max-width:100%"><button id="uploadBtn">Upload file</button></div>
  <div id="fileList" class="empty">No files yet. Upload your first file.</div>
 </section>
 <section class="card section">
  <div class="section-head"><h2>Invite family</h2><span class="pill">7-day invite</span></div>
  <p class="muted" style="font-size:13px;margin-top:0">Owners and admins can create an invite code. Share it privately with a trusted family member.</p>
  <div class="invite-box">
   <div class="field"><label for="inviteEmail">Invitee email (optional)</label><input id="inviteEmail" type="email" placeholder="member@example.com"></div>
   <div class="field"><label for="inviteRole">Role</label><select id="inviteRole"><option value="member">Member</option><option value="admin">Admin</option></select></div>
  </div>
  <button id="createInviteBtn" class="secondary">Create invite code</button>
  <div id="inviteResult" class="status"></div>
  <div class="field"><label for="redeemCode">Have an invite code?</label><input id="redeemCode" placeholder="Paste 48-character code"></div>
  <button id="redeemBtn" class="secondary">Join family</button>
 </section>
</main>
<p class="foot">Yoko Private Cloud · Private bucket · Family-based access control</p>
</div>
<script>
const SUPABASE_URL = "https://xcftbumiztecansioxme.supabase.co";
const SUPABASE_KEY = "sb_publishable_RXHbOjhiYeyrxNZNEF6Fpg_8jDS_d9z";
const BUCKET = "family-files";
let session = null;
let memberships = [];
let activeFamily = null;
const $ = id => document.getElementById(id);
function status(id, message, kind) { const el=$(id); el.textContent=message||""; el.className="status"+(kind?" "+kind:""); }
function saveSession(value){session=value; if(value) sessionStorage.setItem("ypc_session",JSON.stringify(value)); else sessionStorage.removeItem("ypc_session");}
function readSession(){try{return JSON.parse(sessionStorage.getItem("ypc_session")||"null")}catch{return null}}
async function authRequest(path, body, token){const r=await fetch(SUPABASE_URL+"/auth/v1"+path,{method:"POST",headers:{"Content-Type":"application/json","apikey":SUPABASE_KEY,...(token?{Authorization:"Bearer "+token}:{})},body:JSON.stringify(body)});const data=await r.json().catch(()=>({}));if(!r.ok)throw new Error(data.msg||data.message||data.error_description||data.error||"Authentication request failed");return data;}
async function refreshSession(){if(!session||!session.refresh_token)throw new Error("Session expired. Please sign in again.");const data=await authRequest("/token?grant_type=refresh_token",{refresh_token:session.refresh_token});saveSession(data);}
async function ensureSession(){if(session&&session.expires_at&&session.expires_at*1000<Date.now()+60000)await refreshSession();}
async function api(path, options){options=options||{};await ensureSession();const headers={"Content-Type":"application/json",Authorization:"Bearer "+session.access_token,...(options.headers||{})};const r=await fetch(path,{method:options.method||"GET",headers,body:options.body?JSON.stringify(options.body):undefined});const data=await r.json().catch(()=>({}));if(r.status===401&&session.refresh_token){await refreshSession();headers.Authorization="Bearer "+session.access_token;const retry=await fetch(path,{method:options.method||"GET",headers,body:options.body?JSON.stringify(options.body):undefined});const retryData=await retry.json().catch(()=>({}));if(!retry.ok)throw new Error(retryData.error||retryData.message||"Request failed ("+retry.status+")");return retryData;}if(!r.ok)throw new Error(data.error||data.message||"Request failed ("+r.status+")");return data;}
async function signIn(){const email=$("email").value.trim();const password=$("password").value;if(!email||!password)throw new Error("Enter your email and password.");const data=await authRequest("/token?grant_type=password",{email,password});saveSession(data);await openApp();}
async function signUp(){const email=$("email").value.trim();const password=$("password").value;if(!email||password.length<8)throw new Error("Enter a valid email and a password with at least 8 characters.");const data=await authRequest("/signup",{email,password});if(data.access_token){saveSession(data);await openApp();}else status("authStatus","Account created. Check your email to confirm, then sign in.","ok");}
async function openApp(preferredFamily){if(!session||!session.access_token)throw new Error("Please sign in again.");$("authView").classList.add("hidden");$("appView").classList.remove("hidden");$("logoutBtn").classList.remove("hidden");const me=await api("/api/me");$("welcome").textContent=me.email||"Signed in";memberships=me.memberships||[];const sel=$("familySelect");sel.replaceChildren();memberships.forEach(m=>{const o=document.createElement("option");o.value=m.family_id;o.textContent=m.family_name+" · "+m.role;sel.appendChild(o)});if(!memberships.length){status("mainStatus","No family space is linked to this account yet.","error");return;}activeFamily=(preferredFamily&&memberships.some(m=>m.family_id===preferredFamily))?preferredFamily:memberships[0].family_id;sel.value=activeFamily;updateRole();await loadFiles();}
function updateRole(){const m=memberships.find(x=>x.family_id===activeFamily);$("rolePill").textContent=m?m.role:"Member";$("createInviteBtn").disabled=!m||!["owner","admin"].includes(m.role);}
async function loadFiles(){if(!activeFamily)return;status("mainStatus","Loading files…");const data=await api("/api/files?family_id="+encodeURIComponent(activeFamily));const list=$("fileList");list.replaceChildren();$("fileCount").textContent=String(data.files.length);if(!data.files.length){list.className="empty";list.textContent="No files yet. Upload your first file.";status("mainStatus","Ready.","ok");return;}list.className="";data.files.forEach(f=>{const row=document.createElement("div");row.className="file";const info=document.createElement("div");info.className="file-name";const title=document.createElement("strong");title.textContent=f.file_name;const meta=document.createElement("small");meta.textContent=formatSize(f.size_bytes)+" · "+new Date(f.created_at).toLocaleString();info.append(title,meta);const actions=document.createElement("div");actions.className="file-actions";const dl=document.createElement("button");dl.textContent="Download";dl.onclick=()=>downloadFile(f);const rename=document.createElement("button");rename.textContent="Rename";rename.className="secondary";rename.onclick=()=>renameFile(f);const del=document.createElement("button");del.textContent="Delete";del.className="danger";del.onclick=()=>deleteFile(f);actions.append(dl,rename,del);row.append(info,actions);list.append(row)});status("mainStatus","Files loaded.","ok");}
function formatSize(n){if(n<1024)return n+" B";if(n<1048576)return (n/1024).toFixed(1)+" KB";return (n/1048576).toFixed(1)+" MB";}
async function uploadFile(){await ensureSession();const file=$("fileInput").files[0];if(!file)throw new Error("Choose a file first.");if(file.size>52428800)throw new Error("This file is larger than 50 MB.");if(!activeFamily)throw new Error("Select a family space.");const safe=file.name.replace(/[^a-zA-Z0-9._ -]/g,"_").slice(0,120)||"file";const path=activeFamily+"/"+session.user.id+"/"+crypto.randomUUID()+"-"+safe;status("mainStatus","Uploading…");const encoded=path.split("/").map(encodeURIComponent).join("/");const r=await fetch(SUPABASE_URL+"/storage/v1/object/"+BUCKET+"/"+encoded,{method:"POST",headers:{apikey:SUPABASE_KEY,Authorization:"Bearer "+session.access_token,"Content-Type":file.type||"application/octet-stream","x-upsert":"false"},body:file});if(!r.ok){const e=await r.json().catch(()=>({}));throw new Error(e.message||e.error||"Upload failed ("+r.status+")");}try{await api("/api/files",{method:"POST",body:{family_id:activeFamily,object_path:path,file_name:safe,content_type:file.type||"application/octet-stream",size_bytes:file.size}});}catch(e){await fetch(SUPABASE_URL+"/storage/v1/object/"+BUCKET+"/"+encoded,{method:"DELETE",headers:{apikey:SUPABASE_KEY,Authorization:"Bearer "+session.access_token}});throw e;}$("fileInput").value="";await loadFiles();}
async function downloadFile(f){await ensureSession();status("mainStatus","Preparing download…");const path=f.object_path.split("/").map(encodeURIComponent).join("/");const r=await fetch(SUPABASE_URL+"/storage/v1/object/authenticated/"+BUCKET+"/"+path,{headers:{apikey:SUPABASE_KEY,Authorization:"Bearer "+session.access_token}});if(!r.ok)throw new Error("Download failed ("+r.status+")");const blob=await r.blob();const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=f.file_name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);status("mainStatus","Download started.","ok");}
async function renameFile(f){const next=prompt("New file name",f.file_name);if(next===null)return;const name=next.trim();if(!name||name===f.file_name)return;await api("/api/files/"+encodeURIComponent(f.id),{method:"PATCH",body:{file_name:name}});await loadFiles();}
async function deleteFile(f){if(!confirm("Delete "+f.file_name+"?"))return;await api("/api/files/"+encodeURIComponent(f.id),{method:"DELETE"});await loadFiles();}
async function createInvite(){const email=$("inviteEmail").value.trim()||null;const role=$("inviteRole").value;const data=await api("/api/invites",{method:"POST",body:{family_id:activeFamily,email,role}});$("inviteResult").textContent="Invite code: "+data.code+" · Valid for 7 days. Copy and share privately.";status("mainStatus","Invite created.","ok");}
async function redeemInvite(){const code=$("redeemCode").value.trim();if(!code)throw new Error("Paste an invite code.");const result=await api("/api/invites/redeem",{method:"POST",body:{code}});$("redeemCode").value="";await openApp(result.family_id);status("mainStatus","You joined the family.","ok");}
async function signOut(){try{await authRequest("/logout",{},session.access_token)}catch{}saveSession(null);memberships=[];activeFamily=null;$("appView").classList.add("hidden");$("authView").classList.remove("hidden");$("logoutBtn").classList.add("hidden");}
function run(fn, target){Promise.resolve().then(fn).catch(e=>status(target||"mainStatus",e.message||"Something went wrong.","error"));}
$("loginBtn").onclick=()=>{status("authStatus","Signing in…");run(signIn,"authStatus")};
$("signupBtn").onclick=()=>{status("authStatus","Creating account…");run(signUp,"authStatus")};
$("logoutBtn").onclick=signOut;
$("refreshBtn").onclick=()=>run(loadFiles);
$("uploadBtn").onclick=()=>run(uploadFile);
$("createInviteBtn").onclick=()=>run(createInvite);
$("redeemBtn").onclick=()=>run(redeemInvite);
$("familySelect").onchange=()=>{activeFamily=$("familySelect").value;updateRole();run(loadFiles)};
session=readSession();if(session){openApp().catch(()=>{saveSession(null);$("authView").classList.remove("hidden");$("appView").classList.add("hidden");$("logoutBtn").classList.add("hidden")});}
</script>
</body>
</html>`;
function json(data, statusCode) {
  return new Response(JSON.stringify(data), {
    status: statusCode || 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      "referrer-policy": "no-referrer"
    }
  });
}
function safeName(value) {
  return typeof value === "string" && value.length > 0 && value.length <= 120 &&
    !/[\/\\\u0000-\u001f]/.test(value);
}
async function getUser(request) {
  const auth = request.headers.get("authorization") || "";
  if (!auth.startsWith("Bearer ")) return null;
  const token = auth.slice(7);
  if (!token || token.length > 8192) return null;
  const response = await fetch(SUPABASE_URL + "/auth/v1/user", {
    headers: { apikey: SUPABASE_KEY, authorization: "Bearer " + token }
  });
  if (!response.ok) return null;
  const user = await response.json();
  if (!user || typeof user.id !== "string") return null;
  return { user, token };
}
async function getMemberships(userId, token) {
  const url = SUPABASE_URL + "/rest/v1/family_members?select=family_id,role,status,families(name)&user_id=eq." +
    encodeURIComponent(userId) + "&status=eq.active";
  const response = await fetch(url, {
    headers: { apikey: SUPABASE_KEY, authorization: "Bearer " + token }
  });
  if (!response.ok) throw new Error("membership_lookup_failed");
  const rows = await response.json();
  return rows.map(row => ({
    family_id: row.family_id,
    role: row.role,
    status: row.status,
    family_name: row.families && row.families.name ? row.families.name : "Family space"
  }));
}
async function rateLimit(env, userId, action, max) {
  const now = Math.floor(Date.now() / 60000);
  const key = userId + ":" + action;
  const row = await env.DB.prepare(
    "INSERT INTO rate_limits(rate_key,window_start,request_count) VALUES(?,?,1) " +
    "ON CONFLICT(rate_key) DO UPDATE SET request_count=CASE WHEN excluded.window_start>rate_limits.window_start THEN 1 ELSE rate_limits.request_count+1 END, " +
    "window_start=MAX(rate_limits.window_start,excluded.window_start) RETURNING request_count"
  ).bind(key, now).first();
  if (row && row.request_count > max) throw Object.assign(new Error("rate_limit_exceeded"), { status: 429 });
}
async function audit(env, userId, familyId, action, path, details) {
  await env.DB.prepare(
    "INSERT INTO audit_logs(id,family_id,user_id,action,object_path,details_json) VALUES(?,?,?,?,?,?)"
  ).bind(crypto.randomUUID(), familyId || null, userId, action, path || null, JSON.stringify(details || {})).run();
}
async function handleApi(request, env) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return json({ error: "origin_forbidden" }, 403);
  const auth = await getUser(request);
  if (!auth) return json({ error: "unauthorized" }, 401);
  const user = auth.user;
  const token = auth.token;
  const url = new URL(request.url);
  await rateLimit(env, user.id, "api", 120);

  if (url.pathname === "/api/me" && request.method === "GET") {
    const memberships = await getMemberships(user.id, token);
    await audit(env, user.id, null, "login_check", null, {});
    return json({ email: user.email || "", user_id: user.id, memberships });
  }

  if (url.pathname === "/api/files" && request.method === "GET") {
    const familyId = url.searchParams.get("family_id") || "";
    const memberships = await getMemberships(user.id, token);
    if (!memberships.some(m => m.family_id === familyId)) return json({ error: "forbidden" }, 403);
    const rows = await env.DB.prepare(
      "SELECT id,family_id,user_id,object_path,file_name,content_type,size_bytes,created_at " +
      "FROM file_metadata WHERE family_id=? ORDER BY created_at DESC LIMIT 100"
    ).bind(familyId).all();
    await audit(env, user.id, familyId, "family_viewed", null, {});
    return json({ files: rows.results || [] });
  }

  if (url.pathname === "/api/files" && request.method === "POST") {
    await rateLimit(env, user.id, "upload_metadata", 40);
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") return json({ error: "invalid_request" }, 400);
    const familyId = String(body.family_id || "");
    const objectPath = String(body.object_path || "");
    const fileName = String(body.file_name || "");
    const contentType = String(body.content_type || "application/octet-stream").slice(0, 120);
    const size = Number(body.size_bytes);
    if (!/^[0-9a-f-]{36}$/i.test(familyId) || !safeName(fileName) ||
        !Number.isSafeInteger(size) || size < 0 || size > MAX_FILE_SIZE ||
        objectPath !== familyId + "/" + user.id + "/" + objectPath.split("/").slice(2).join("/") ||
        objectPath.split("/").length !== 3 || !objectPath.endsWith("-" + fileName)) {
      return json({ error: "invalid_file_metadata" }, 400);
    }
    const memberships = await getMemberships(user.id, token);
    if (!memberships.some(m => m.family_id === familyId)) return json({ error: "forbidden" }, 403);
    const id = crypto.randomUUID();
    await env.DB.prepare(
      "INSERT INTO file_metadata(id,family_id,user_id,object_path,file_name,content_type,size_bytes) VALUES(?,?,?,?,?,?,?)"
    ).bind(id, familyId, user.id, objectPath, fileName, contentType, size).run();
    await audit(env, user.id, familyId, "file_uploaded", objectPath, { size_bytes: size });
    return json({ id, status: "saved" }, 201);
  }

  const renameMatch = url.pathname.match(/^\/api\/files\/([0-9a-f-]{36})$/i);
  if (renameMatch && request.method === "PATCH") {
    const file = await env.DB.prepare(
      "SELECT id,family_id,user_id,object_path,file_name FROM file_metadata WHERE id=?"
    ).bind(renameMatch[1]).first();
    if (!file) return json({ error: "not_found" }, 404);
    const memberships = await getMemberships(user.id, token);
    if (!memberships.some(m => m.family_id === file.family_id)) return json({ error: "forbidden" }, 403);
    if (file.user_id !== user.id) return json({ error: "only_uploader_can_rename" }, 403);
    const body = await request.json().catch(() => null);
    const newName = body && String(body.file_name || "");
    if (!safeName(newName)) return json({ error: "invalid_file_name" }, 400);
    const newPath = file.family_id + "/" + user.id + "/" + crypto.randomUUID() + "-" + newName;
    const moved = await fetch(SUPABASE_URL + "/storage/v1/object/move", {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, authorization: "Bearer " + token, "content-type": "application/json" },
      body: JSON.stringify({ bucketId: BUCKET, sourceKey: file.object_path, destinationKey: newPath })
    });
    if (!moved.ok) return json({ error: "storage_rename_failed" }, 502);
    await env.DB.prepare(
      "UPDATE file_metadata SET object_path=?,file_name=?,updated_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id=?"
    ).bind(newPath, newName, file.id).run();
    await audit(env, user.id, file.family_id, "file_renamed", newPath, { previous_name: file.file_name });
    return json({ status: "renamed", file_name: newName });
  }

  const fileMatch = url.pathname.match(/^\/api\/files\/([0-9a-f-]{36})$/i);
  if (fileMatch && request.method === "DELETE") {
    const file = await env.DB.prepare(
      "SELECT id,family_id,user_id,object_path FROM file_metadata WHERE id=?"
    ).bind(fileMatch[1]).first();
    if (!file) return json({ error: "not_found" }, 404);
    const memberships = await getMemberships(user.id, token);
    const membership = memberships.find(m => m.family_id === file.family_id);
    if (!membership) return json({ error: "forbidden" }, 403);
    if (file.user_id !== user.id && !["owner","admin"].includes(membership.role)) {
      return json({ error: "forbidden" }, 403);
    }
    const encodedPath = file.object_path.split("/").map(encodeURIComponent).join("/");
    const deleted = await fetch(SUPABASE_URL + "/storage/v1/object/" + BUCKET + "/" + encodedPath, {
      method: "DELETE",
      headers: { apikey: SUPABASE_KEY, authorization: "Bearer " + token }
    });
    if (!deleted.ok && deleted.status !== 404) return json({ error: "storage_delete_failed" }, 502);
    await env.DB.prepare("DELETE FROM file_metadata WHERE id=?").bind(file.id).run();
    await audit(env, user.id, file.family_id, "file_deleted", file.object_path, {});
    return json({ status: "deleted" });
  }

  if (url.pathname === "/api/invites" && request.method === "POST") {
    await rateLimit(env, user.id, "invite_create", 10);
    const body = await request.json().catch(() => null);
    if (!body || !/^[0-9a-f-]{36}$/i.test(String(body.family_id || ""))) return json({ error: "invalid_request" }, 400);
    const role = body.role === "admin" ? "admin" : "member";
    const response = await fetch(SUPABASE_URL + "/rest/v1/rpc/create_family_invite", {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, authorization: "Bearer " + token, "content-type": "application/json" },
      body: JSON.stringify({ target_family: body.family_id, invited_email: body.email || null, invite_role: role })
    });
    const data = await response.json().catch(() => null);
    if (!response.ok) return json({ error: data && (data.message || data.details) || "invite_create_failed" }, 403);
    await audit(env, user.id, body.family_id, "family_viewed", null, { event: "invite_created", role });
    return json({ code: typeof data === "string" ? data : data });
  }

  if (url.pathname === "/api/invites/redeem" && request.method === "POST") {
    await rateLimit(env, user.id, "invite_redeem", 20);
    const body = await request.json().catch(() => null);
    const code = body && String(body.code || "").trim();
    if (!code || !/^[a-f0-9]{48}$/i.test(code)) return json({ error: "invalid_invite_code" }, 400);
    const response = await fetch(SUPABASE_URL + "/rest/v1/rpc/redeem_family_invite", {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, authorization: "Bearer " + token, "content-type": "application/json" },
      body: JSON.stringify({ invite_code: code })
    });
    const data = await response.json().catch(() => null);
    if (!response.ok) return json({ error: data && (data.message || data.details) || "invite_redeem_failed" }, 400);
    await audit(env, user.id, typeof data === "string" ? data : null, "family_viewed", null, { event: "invite_redeemed" });
    return json({ status: "joined", family_id: typeof data === "string" ? data : data });
  }

  if (url.pathname === "/api/audit" && request.method === "GET") {
    const familyId = url.searchParams.get("family_id") || "";
    const memberships = await getMemberships(user.id, token);
    const membership = memberships.find(m => m.family_id === familyId);
    if (!membership || !["owner","admin"].includes(membership.role)) return json({ error: "forbidden" }, 403);
    const rows = await env.DB.prepare(
      "SELECT action,user_id,object_path,details_json,created_at FROM audit_logs WHERE family_id=? ORDER BY created_at DESC LIMIT 100"
    ).bind(familyId).all();
    return json({ events: rows.results || [] });
  }
  return json({ error: "not_found" }, 404);
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { status: 204 });
    if (request.method === "GET" && url.pathname === "/health") {
      try {
        const row = await env.DB.prepare("SELECT 1 AS ok").first();
        return json({ status: row && row.ok === 1 ? "ok" : "degraded", service: "yoko-private-cloud", database: row && row.ok === 1 ? "connected" : "unavailable" }, row && row.ok === 1 ? 200 : 503);
      } catch {
        return json({ status: "degraded", service: "yoko-private-cloud", database: "unavailable" }, 503);
      }
    }
    if (url.pathname.startsWith("/api/")) {
      try { return await handleApi(request, env); }
      catch (error) { return json({ error: error.status === 429 ? "rate_limit_exceeded" : "request_failed" }, error.status || 500); }
    }
    if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/index.html")) {
      const nonce = crypto.randomUUID().replace(/-/g, "");
      const html = APP_HTML.replace("<script>", '<script nonce="' + nonce + '">');
      return new Response(html, {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "no-store",
          "x-content-type-options": "nosniff",
          "referrer-policy": "no-referrer",
          "x-frame-options": "DENY",
          "permissions-policy": "camera=(), microphone=(), geolocation=()",
          "content-security-policy": "default-src 'self'; script-src 'self' 'nonce-" + nonce + "'; style-src 'self' 'unsafe-inline'; connect-src 'self' https://xcftbumiztecansioxme.supabase.co; img-src 'self' data: blob:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'"
        }
      });
    }
    return json({ error: "not_found" }, 404);
  }
};
