const $=id=>document.getElementById(id), nativeMode=!!window.WamrBridge;
let records=[];
function load(){try{return JSON.parse(nativeMode?WamrBridge.getRecords():(localStorage.getItem('wamr_v2_records')||'[]'))}catch(e){return []}}
function save(){if(nativeMode)WamrBridge.replaceRecords(JSON.stringify(records));else localStorage.setItem('wamr_v2_records',JSON.stringify(records))}
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function date(t){return new Date(t).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'})}
function visible(r){return `<button class="notification" data-detail="${esc(r.id)}"><div class="row"><b>${esc(r.appName||r.packageName||'Aplikasi')}</b><time>${date(r.time)}</time></div><p><b>${esc(r.title||'Notifikasi')}</b><br>${esc(r.text||'(Isi tidak tersedia)')}</p><small>${esc(r.packageName||'')}</small></button>`}
function render(){
 records=load().sort((a,b)=>b.time-a.time);
 const today=records.filter(r=>new Date(r.time).toDateString()===new Date().toDateString()).length;
 $('totalCount').textContent=records.length;$('todayCount').textContent=today;$('appCount').textContent=new Set(records.map(r=>r.packageName)).size;
 $('analyticsTotal').textContent=records.length;$('analyticsToday').textContent=today;
 const recent=records.slice(0,4);$('recentList').innerHTML=recent.map(visible).join('');$('homeEmpty').style.display=records.length?'none':'block';
 const q=$('searchInput').value.toLowerCase(),filter=$('appFilter').value;
 const matches=records.filter(r=>(!filter||r.packageName===filter)&&(!q||[r.title,r.text,r.appName,r.packageName].join(' ').toLowerCase().includes(q)));
 $('archiveList').innerHTML=matches.map(visible).join('');$('archiveEmpty').style.display=matches.length?'none':'block';
 const apps=[...new Set(records.map(r=>r.packageName))];$('appFilter').innerHTML='<option value="">Semua aplikasi</option>'+apps.map(p=>`<option value="${esc(p)}">${esc(records.find(r=>r.packageName===p)?.appName||p)}</option>`).join('');$('appFilter').value=filter;
 const counts={};records.forEach(r=>counts[r.appName||r.packageName||'Aplikasi']=(counts[r.appName||r.packageName||'Aplikasi']||0)+1);
 const top=Object.entries(counts).sort((a,b)=>b[1]-a[1]).slice(0,6),max=top[0]?.[1]||1;
 $('sourceStats').innerHTML=top.length?top.map(([name,n])=>`<div class="source-row"><span>${esc(name)}</span><span>${n}</span><div class="bar"><i style="width:${n/max*100}%"></i></div></div>`).join(''):'<p class="muted">Belum ada data untuk ditampilkan.</p>';
 document.querySelectorAll('[data-detail]').forEach(b=>b.onclick=()=>showDetail(b.dataset.detail));
}
function showDetail(id){const r=records.find(x=>String(x.id)===String(id));if(!r)return;$('detailBody').innerHTML=[['Aplikasi',r.appName],['Judul',r.title],['Isi notifikasi',r.text],['Waktu',date(r.time)],['Paket',r.packageName],['Status',r.status||'Terekam']].map(([k,v])=>`<div class="detail-line"><small>${k}</small><p>${esc(v||'—')}</p></div>`).join('');$('detailModal').classList.add('show')}
function page(name){document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id==='page-'+name));document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===name));window.scrollTo(0,0)}
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>page(b.dataset.page)));
$('topSettings').onclick=()=>page('settings');$('searchInput').addEventListener('input',render);$('appFilter').addEventListener('change',render);
$('closeModal').onclick=()=>$('detailModal').classList.remove('show');$('detailModal').onclick=e=>{if(e.target===$('detailModal'))$('detailModal').classList.remove('show')};
$('accessBtn').onclick=()=>nativeMode?WamrBridge.openNotificationSettings():alert('Akses notifikasi Android hanya tersedia di APK native WAMR ULTRA.');
$('clearBtn').onclick=()=>{if(confirm('Hapus semua arsip di perangkat ini?')){records=[];save();render()}};
$('exportBtn').onclick=()=>{const blob=new Blob([JSON.stringify(records,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='wamr-ultra-backup.json';a.click();URL.revokeObjectURL(url)};
$('importBtn').onclick=()=>$('importFile').click();
$('importFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const incoming=JSON.parse(await f.text());if(!Array.isArray(incoming))throw Error();records=[...incoming,...records].slice(0,2000);save();render();alert('Cadangan berhasil diimpor.')}catch(_){alert('File JSON tidak valid.')}e.target.value=''};
render();
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
