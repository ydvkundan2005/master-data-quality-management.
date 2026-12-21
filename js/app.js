import { SEED_RECORDS, SEED_REQUESTS, SEED_AUDIT } from './data.js';

const KEY = 'masterdata-operations-console-v1';
const REQUIRED = {
  Customer: ['code','name','email','phone','city'],
  Supplier: ['code','name','email','phone','city','taxId'],
  Product: ['code','name','category','unit','price']
};
const FIELDS = {
  Customer: ['code','name','email','phone','city','country'],
  Supplier: ['code','name','email','phone','city','country','taxId'],
  Product: ['code','name','category','unit','price']
};
const LABELS = {code:'Business code / SKU',name:'Name',email:'Email',phone:'Phone',city:'City',country:'Country',taxId:'GSTIN / Tax ID',category:'Category',unit:'Unit of measure',price:'Unit price (INR)'};
const $ = (s) => document.querySelector(s);
const esc = (v='') => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone = v => JSON.parse(JSON.stringify(v));
const norm = v => String(v ?? '').trim().toLowerCase().replace(/\s+/g,' ');
const date = v => v ? new Date(v).toLocaleString('en-IN',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}) : '—';
const ago = hours => Date.now() - hours * 3600000;
let state;
try {
  const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
  state = saved && Array.isArray(saved.records) && Array.isArray(saved.requests) && Array.isArray(saved.audit)
    ? saved : {records:clone(SEED_RECORDS),requests:clone(SEED_REQUESTS),audit:clone(SEED_AUDIT)};
} catch { state = {records:clone(SEED_RECORDS),requests:clone(SEED_REQUESTS),audit:clone(SEED_AUDIT)}; }
let actor = 'Aarav Sharma';
let view = 'overview';
let sourceA = null;
let sourceB = null;

function save(){ localStorage.setItem(KEY,JSON.stringify(state)); }
function toast(message){ const t=$('#toast');t.textContent=message;t.classList.add('show');window.setTimeout(()=>t.classList.remove('show'),3200); }
function audit(domain,action,reference,detail){ state.audit.unshift({id:'AUD-'+Date.now(),timestamp:new Date().toISOString(),actor,domain,action,reference,detail});save(); }
function pending(){return state.requests.filter(r=>r.status==='Pending');}
function overdue(r){return r.status==='Pending' && new Date(r.dueAt).getTime()<Date.now();}
function status(s){return '<span class="status '+esc(String(s).toLowerCase())+'">'+esc(s)+'</span>';}
function metric(label,value,foot){return '<article class="metric"><span>'+esc(label)+'</span><strong>'+esc(value)+'</strong><small>'+esc(foot)+'</small></article>';}
function duplicateField(domain){return domain==='Customer'?'email':domain==='Supplier'?'taxId':'code';}

function validate(record,excludeId=''){
  const issues=[];
  for(const field of (REQUIRED[record.domain]||[])){
    if(record[field]===undefined || record[field]===null || String(record[field]).trim()==='') issues.push({type:'Missing field',field,detail:LABELS[field]+' is required.'});
  }
  if(record.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(record.email).trim())) issues.push({type:'Invalid format',field:'email',detail:'Email address format is invalid.'});
  if(record.phone && !/^\d{10}$/.test(String(record.phone).replace(/[\s+-]/g,''))) issues.push({type:'Invalid format',field:'phone',detail:'Phone number must contain 10 digits in this demo.'});
  if(record.domain==='Supplier' && record.taxId && !/^[0-9A-Z]{15}$/.test(String(record.taxId).toUpperCase())) issues.push({type:'Invalid format',field:'taxId',detail:'GSTIN / tax ID must contain 15 alphanumeric characters.'});
  if(record.domain==='Product' && (!Number.isFinite(Number(record.price)) || Number(record.price)<=0)) issues.push({type:'Invalid format',field:'price',detail:'Unit price must be greater than zero.'});
  const key=duplicateField(record.domain), value=norm(record[key]);
  if(value){
    const match=state.records.find(r=>r.domain===record.domain && r.id!==excludeId && norm(r[key])===value);
    if(match) issues.push({type:'Duplicate',field:key,detail:'Duplicate '+(LABELS[key]||key)+' found on '+match.id+' ('+match.name+').' });
  }
  return issues;
}
function quality(){
  const issues=[];
  for(const r of state.records) for(const issue of validate(r,r.id)) issues.push({...issue,record:r,recordId:r.id});
  const seen=new Map();
  for(const r of state.records){
    const field=duplicateField(r.domain), key=r.domain+':'+norm(r[field]);
    if(!norm(r[field])) continue;
    if(seen.has(key) && !issues.some(i=>i.recordId===r.id && i.type==='Duplicate')){
      const first=seen.get(key);issues.push({type:'Duplicate',field,detail:'Duplicate '+field+' also found on '+first.id+' ('+first.name+').',record:r,recordId:r.id});
    } else seen.set(key,r);
  }
  const slots=state.records.reduce((n,r)=>n+(REQUIRED[r.domain]||[]).length,0);
  const filled=state.records.reduce((n,r)=>n+(REQUIRED[r.domain]||[]).filter(f=>String(r[f]??'').trim()!=='').length,0);
  const duplicates=issues.filter(i=>i.type==='Duplicate').length;
  const invalid=issues.filter(i=>i.type==='Invalid format').length;
  const missing=issues.filter(i=>i.type==='Missing field').length;
  const completeness=slots?Math.round(filled/slots*100):100;
  const uniqueness=Math.max(0,Math.round(100-duplicates/Math.max(1,state.records.length)*100));
  const validity=Math.max(0,Math.round(100-invalid/Math.max(1,state.records.length)*100));
  const score=Math.round(completeness*.45+uniqueness*.30+validity*.25);
  return {issues,duplicates,invalid,missing,completeness,uniqueness,validity,score};
}

function show(next){
  view=next;
  document.querySelectorAll('.view').forEach(el=>el.classList.toggle('active',el.id==='view-'+next));
  document.querySelectorAll('.nav').forEach(el=>el.classList.toggle('active',el.dataset.view===next));
  $('#breadcrumb').textContent=({overview:'Overview',records:'Master records',requests:'Request queue',quality:'Data quality',reconcile:'Reconciliation',audit:'Audit trail'})[next]||'Overview';
  $('#sidebar').classList.remove('open');render();
}
function render(){
  $('#nav-records').textContent=state.records.length;
  $('#nav-requests').textContent=pending().length;
  if(view==='overview') renderOverview();
  if(view==='records') renderRecords();
  if(view==='requests') renderRequests();
  if(view==='quality') renderQuality();
  if(view==='audit') renderAudit();
  $('#actor').value=actor;
}
function renderOverview(){
  const q=quality(), p=pending(), late=p.filter(overdue).length;
  $('#overview-metrics').innerHTML=[
    metric('Total master records',state.records.length,'Customer, supplier and product'),
    metric('Pending requests',p.length,late+' overdue against demo SLA'),
    metric('Data quality score',q.score+'%','Completeness, uniqueness and validity'),
    metric('Detected data issues',q.issues.length,q.duplicates+' duplicate-key exceptions')
  ].join('');
  $('#quality-overview').innerHTML=[['Completeness',q.completeness],['Uniqueness',q.uniqueness],['Validity',q.validity]].map(([label,n])=>'<div class="score-line"><span>'+label+'</span><div class="bar"><i style="width:'+n+'%"></i></div><b>'+n+'%</b></div>').join('');
  $('#domain-counts').innerHTML=['Customer','Supplier','Product'].map(d=>'<div class="domain-line"><span>'+d+'s</span><b>'+state.records.filter(r=>r.domain===d).length+'</b></div>').join('');
  $('#recent-requests').innerHTML=state.requests.slice(0,4).map(r=>'<div class="domain-line"><span><b>'+esc(r.id)+'</b> · '+esc(r.action)+' '+esc(r.domain.toLowerCase())+'</span>'+status(r.status)+'</div>').join('');
  $('#ops-snapshot').innerHTML='<div class="ops-line"><span>Active records</span><b>'+state.records.filter(r=>r.status==='Active').length+'</b></div><div class="ops-line"><span>Blocked / retired records</span><b>'+state.records.filter(r=>r.status!=='Active').length+'</b></div><div class="ops-line"><span>Within demo SLA</span><b>'+(p.length-late)+'</b></div><div class="ops-line"><span>Overdue requests</span><b>'+late+'</b></div>';
}
function renderRecords(){
  const query=norm($('#record-search').value),domain=$('#record-domain').value,statusValue=$('#record-status').value;
  const list=state.records.filter(r=>(domain==='All'||r.domain===domain)&&(statusValue==='All'||r.status===statusValue)&&(!query||[r.id,r.code,r.name,r.email,r.phone,r.city,r.taxId,r.category].some(v=>norm(v).includes(query))));
  $('#records-table').innerHTML=list.length?list.map(r=>'<tr><td><b>'+esc(r.name)+'</b><br><small>'+esc(r.id)+' · '+esc(r.code)+'</small></td><td><span class="tag">'+esc(r.domain)+'</span></td><td>'+esc(r.email||r.taxId||r.category||'—')+'</td><td>'+status(r.status)+'</td><td>'+date(r.updatedAt)+'</td><td><button class="link-action" data-record="'+esc(r.id)+'">View / request change</button></td></tr>').join(''):'<tr><td colspan="6" class="empty">No records match these filters.</td></tr>';
}
function renderRequests(){
  const s=$('#request-status').value,d=$('#request-domain').value;
  const list=state.requests.filter(r=>(s==='All'||r.status===s)&&(d==='All'||r.domain===d)).sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt));
  const p=pending();
  $('#request-metrics').innerHTML=[metric('Pending review',p.length,'Awaiting checker decision'),metric('Approved',state.requests.filter(r=>r.status==='Approved').length,'Completed requests'),metric('Rejected',state.requests.filter(r=>r.status==='Rejected').length,'Returned for correction'),metric('Overdue',p.filter(overdue).length,'Past 24-hour demo SLA')].join('');
  $('#requests-table').innerHTML=list.length?list.map(r=>{
    const rec=state.records.find(x=>x.id===r.recordId);
    return '<tr><td><b>'+esc(r.id)+'</b><br><small>'+date(r.createdAt)+'</small></td><td>'+esc(rec?.name||r.payload?.name||'New record')+'<br><small>'+esc(r.domain)+'</small></td><td>'+esc(r.action)+'</td><td>'+esc(r.submittedBy)+'</td><td>'+(r.status==='Pending'?(overdue(r)?'<span class="severity high">Overdue</span>':'Within SLA') : date(r.createdAt))+'</td><td>'+status(r.status)+'</td><td><button class="link-action" data-review="'+esc(r.id)+'">Review</button></td></tr>';
  }).join(''):'<tr><td colspan="7" class="empty">No requests match these filters.</td></tr>';
}
function renderQuality(){
  const q=quality();
  $('#quality-metrics').innerHTML=[metric('Overall quality score',q.score+'%','Illustrative weighted score'),metric('Duplicate exceptions',q.duplicates,'Repeated business keys'),metric('Missing required fields',q.missing,'Incomplete records'),metric('Invalid formats',q.invalid,'Format / value failures')].join('');
  $('#issues-table').innerHTML=q.issues.length?q.issues.map(i=>'<tr><td>'+esc(i.type)+'</td><td><b>'+esc(i.record.name)+'</b><br><small>'+esc(i.record.id)+'</small></td><td>'+esc(i.record.domain)+'</td><td>'+esc(i.detail)+'</td><td><span class="severity '+(i.type==='Duplicate'?'high':'')+'">'+(i.type==='Duplicate'?'High':'Medium')+'</span></td></tr>').join(''):'<tr><td colspan="5" class="empty">No data quality issues detected.</td></tr>';
}
function renderAudit(){
  const d=$('#audit-domain').value;
  const rows=state.audit.filter(a=>d==='All'||a.domain===d);
  $('#audit-table').innerHTML=rows.length?rows.map(a=>'<tr><td>'+date(a.timestamp)+'</td><td>'+esc(a.actor)+'</td><td>'+esc(a.domain)+'</td><td><b>'+esc(a.action)+'</b></td><td>'+esc(a.reference)+'</td><td>'+esc(a.detail)+'</td></tr>').join(''):'<tr><td colspan="6" class="empty">No activity found.</td></tr>';
}
function nextId(domain){
  const prefix=domain==='Customer'?'CUS':domain==='Supplier'?'SUP':'PRD';
  const highest=state.records.filter(r=>r.domain===domain).reduce((n,r)=>Math.max(n,Number((r.id.match(/\d+$/)||[0])[0])),0);
  return prefix+'-'+(highest+1);
}
function nextRequest(){return 'REQ-'+(state.requests.reduce((n,r)=>Math.max(n,Number((r.id.match(/\d+$/)||[0])[0])),5000)+1);}
function field(label,name,value='',required=true,type='text'){
  return '<div class="field"><label for="f-'+name+'">'+label+(required?' *':'')+'</label><input id="f-'+name+'" name="'+name+'" type="'+type+'" value="'+esc(value)+'" '+(required?'required':'')+'></div>';
}
function newRequest(domain='Customer',action='Create',recordId=''){
  const dialog=$('#dialog'),body=$('#dialog-body');
  body.innerHTML='<div class="form-grid"><div class="field"><label>Data domain *</label><select name="domain" id="f-domain"><option>Customer</option><option>Supplier</option><option>Product</option></select></div><div class="field"><label>Request type *</label><select name="action" id="f-action"><option>Create</option><option>Update</option><option>Block</option><option>Retire</option></select></div><div class="field full" id="record-wrap"><label>Existing master record *</label><select name="recordId" id="f-record"></select></div><div id="request-fields" class="form-grid field full"></div><div class="field full"><label>Business justification *</label><input name="reason" minlength="10" placeholder="Explain the business reason and supporting evidence" required></div><p class="hint field full">All requests enter Pending status. A different Checker must approve the request before the master record is changed.</p></div>';
  $('#dialog-title').textContent='Submit a data request';
  const domainInput=$('#f-domain'),actionInput=$('#f-action');
  domainInput.value=domain;actionInput.value=action;
  function updateForm(){
    const dom=domainInput.value,act=actionInput.value,need=['Update','Block','Retire'].includes(act);
    $('#record-wrap').hidden=!need;
    const available=state.records.filter(r=>r.domain===dom&&(act==='Update'||r.status==='Active'));
    $('#f-record').innerHTML=available.map(r=>'<option value="'+esc(r.id)+'">'+esc(r.id+' · '+r.name)+'</option>').join('');
    $('#f-record').value=recordId||available[0]?.id||'';
    const selected=available.find(r=>r.id===$('#f-record').value);
    $('#request-fields').innerHTML='';
    if(act==='Block'||act==='Retire') return;
    for(const f of FIELDS[dom]){
      const v=act==='Update'?(selected?.[f]??''):(f==='country'?'India':'');
      const isRequired=act==='Create'&&(REQUIRED[dom].includes(f));
      let type=f==='price'?'number':'text';
      $('#request-fields').insertAdjacentHTML('beforeend',field(LABELS[f],f,v,isRequired,type));
    }
  }
  domainInput.addEventListener('change',()=>{recordId='';updateForm();});
  actionInput.addEventListener('change',()=>{recordId='';updateForm();});
  $('#f-record').addEventListener('change',()=>{recordId=$('#f-record').value;updateForm();});
  updateForm();
  $('#request-form').onsubmit=(event)=>{
    event.preventDefault();
    const form=new FormData(event.currentTarget),dom=form.get('domain'),act=form.get('action'),rid=form.get('recordId')||'';
    const reason=String(form.get('reason')||'').trim();
    if(reason.length<10){toast('Enter a business justification of at least 10 characters.');return;}
    let payload={};
    if(act==='Create'||act==='Update'){
      for(const f of FIELDS[dom]){
        const val=form.get(f);
        if(val!==null && String(val).trim()!=='') payload[f]=f==='price'?Number(val):String(val).trim();
      }
      if(act==='Update'){
        const existing=state.records.find(r=>r.id===rid);
        if(!existing){toast('Select an existing master record.');return;}
        payload=Object.fromEntries(Object.entries(payload).filter(([k,v])=>String(v)!==String(existing[k]??'')));
        if(!Object.keys(payload).length){toast('No changes detected.');return;}
      }
      if(act==='Create'){
        const errors=validate({...payload,domain:dom});
        if(errors.length){toast('Request cannot be submitted: '+errors[0].detail);return;}
      }
    }
    if(['Update','Block','Retire'].includes(act)&&!rid){toast('Choose an existing record.');return;}
    const req={id:nextRequest(),domain:dom,action:act,recordId:rid,payload,reason,submittedBy:actor,createdAt:new Date().toISOString(),dueAt:new Date(Date.now()+86400000).toISOString(),status:'Pending',reviewedBy:'',reviewNote:''};
    state.requests.unshift(req);audit('Workflow','Request submitted',req.id,act+' '+dom.toLowerCase()+' request entered the review queue.');save();dialog.close();render();toast(req.id+' submitted for review.');
  };
  dialog.showModal();
}
function reviewRequest(id){
  const req=state.requests.find(r=>r.id===id);if(!req)return;
  const rec=state.records.find(r=>r.id===req.recordId);
  const canReview=req.status==='Pending'&&actor==='Priya Nair'&&actor!==req.submittedBy;
  $('#dialog-title').textContent='Review '+req.id;
  $('#dialog-body').innerHTML='<div class="detail"><p><b>'+esc(req.domain)+' · '+esc(req.action)+'</b></p><p>Submitted by: '+esc(req.submittedBy)+'<br>Related record: '+esc(rec?.name||req.payload?.name||'New record')+'<br>Submitted: '+date(req.createdAt)+'<br>Due: '+date(req.dueAt)+'</p><p><b>Requested values</b><br>'+esc(Object.entries(req.payload||{}).map(([k,v])=>LABELS[k]+': '+v).join(' · ')||'Lifecycle status change')+'</p><p><b>Business justification</b><br>'+esc(req.reason)+'</p>'+(req.reviewNote?'<p><b>Reviewer note</b><br>'+esc(req.reviewNote)+'</p>':'')+(!canReview&&req.status==='Pending'?'<p class="note">'+(actor==='Priya Nair'?'A requester cannot approve their own item.':'Switch to Priya Nair · Checker to review pending requests.')+'</p>':'')+'</div>';
  const actions=$('#dialog .dialog-actions');
  actions.innerHTML='<button type="button" class="secondary" id="close-review">Close</button>'+(canReview?'<button type="button" class="secondary" id="reject-review">Reject</button><button type="button" class="primary" id="approve-review">Approve & apply</button>':'');
  $('#close-review').onclick=()=>$('#dialog').close();
  if(canReview){
    $('#approve-review').onclick=()=>approve(id);
    $('#reject-review').onclick=()=>reject(id);
  }
  $('#dialog').showModal();
}
function approve(id){
  const req=state.requests.find(r=>r.id===id);
  if(!req||req.status!=='Pending'||actor!=='Priya Nair'||actor===req.submittedBy){toast('A different Checker must review this request.');return;}
  const existing=req.recordId?state.records.find(r=>r.id===req.recordId):null;
  if(['Update','Block','Retire'].includes(req.action)&&!existing){toast('The referenced master record is no longer available.');return;}
  if(req.action==='Create'){
    const candidate={...req.payload,domain:req.domain,id:nextId(req.domain),status:'Active',createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};
    const errors=validate(candidate);if(errors.length){toast('Cannot approve: '+errors[0].detail);return;}
    state.records.unshift(candidate);req.recordId=candidate.id;audit(req.domain,'Master record created',candidate.id,'Created from approved request '+req.id+'.');
  }else if(req.action==='Update'){
    const candidate={...existing,...req.payload};
    const errors=validate(candidate,existing.id);if(errors.length){toast('Cannot approve: '+errors[0].detail);return;}
    Object.assign(existing,req.payload,{updatedAt:new Date().toISOString()});audit(req.domain,'Master record updated',existing.id,'Updated through approved request '+req.id+'.');
  }else{
    existing.status=req.action==='Block'?'Blocked':'Retired';existing.updatedAt=new Date().toISOString();audit(req.domain,'Master record '+req.action.toLowerCase()+'ed',existing.id,'Lifecycle change applied from '+req.id+'.');
  }
  req.status='Approved';req.reviewedBy=actor;req.reviewNote='Approved after review.';audit('Workflow','Request approved',req.id,'Approved by '+actor+'.');save();$('#dialog').close();render();toast(req.id+' approved.');
}
function reject(id){
  const req=state.requests.find(r=>r.id===id);if(!req||req.status!=='Pending'||actor!=='Priya Nair'||actor===req.submittedBy)return;
  req.status='Rejected';req.reviewedBy=actor;req.reviewNote='Returned for correction or supporting evidence.';audit('Workflow','Request rejected',req.id,'Rejected by '+actor+'.');save();$('#dialog').close();render();toast(req.id+' rejected.');
}
function parseCSV(text){
  const lines=String(text).trim().split(/\r?\n/);if(lines.length<2)return [];
  const parse=line=>{const cells=[];let value='',quoted=false;for(let i=0;i<line.length;i++){const ch=line[i];if(ch==='"'&&line[i+1]==='"'&&quoted){value+='"';i++;}else if(ch==='"'){quoted=!quoted;}else if(ch===','&&!quoted){cells.push(value);value='';}else value+=ch;}cells.push(value);return cells;};
  const headers=parse(lines[0]).map(x=>x.trim());
  return lines.slice(1).filter(Boolean).map(line=>Object.fromEntries(parse(line).map((v,i)=>[headers[i],v.trim()])));
}
function csvDownload(name,rows,headers){
  const quote=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
  const text=[headers.map(quote).join(','),...rows.map(r=>headers.map(h=>quote(r[h])).join(','))].join('\r\n');
  const url=URL.createObjectURL(new Blob([text],{type:'text/csv;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download=name;a.click();URL.revokeObjectURL(url);
}
function importCSV(file){
  const reader=new FileReader();reader.onload=()=>{
    const rows=parseCSV(reader.result),valid=[];
    for(const row of rows){
      const domain=row.domain||prompt('Choose a domain for imported rows: Customer, Supplier or Product','Customer');
      if(!REQUIRED[domain])continue;
      const record={...row,domain,id:row.id||nextId(domain),status:row.status||'Active',updatedAt:new Date().toISOString()};
      if(domain==='Product')record.price=Number(record.price);
      if(validate(record).length===0)valid.push(record);
    }
    if(!valid.length){toast('No valid new records were found in this CSV.');return;}
    state.records.unshift(...valid);audit('System','Master data imported','CSV-IMPORT',valid.length+' validated records imported.');save();render();toast(valid.length+' records imported.');
  };reader.readAsText(file);
}
function reconcile(){
  if(!sourceA||!sourceB){toast('Load the demo comparison or upload two CSV files first.');return;}
  const key=$('#recon-key').value.trim(),fields=$('#recon-fields').value.split(',').map(x=>x.trim()).filter(x=>x&&x!==key);
  const mapB=new Map(sourceB.filter(r=>norm(r[key])).map(r=>[norm(r[key]),r]));
  const mapA=new Map(sourceA.filter(r=>norm(r[key])).map(r=>[norm(r[key]),r]));
  const matches=[],onlyA=[],onlyB=[];
  sourceA.forEach(a=>{const b=mapB.get(norm(a[key]));if(!b)onlyA.push(a);else matches.push({key:a[key],a,b,diff:fields.filter(f=>norm(a[f])!==norm(b[f]))});});
  sourceB.forEach(b=>{if(!mapA.has(norm(b[key])))onlyB.push(b);});
  const equal=matches.filter(m=>!m.diff.length).length,mismatch=matches.length-equal;
  $('#recon-results').innerHTML='<div class="recon-summary"><div class="recon-stat"><small>Source A</small><b>'+sourceA.length+'</b></div><div class="recon-stat"><small>Exact matches</small><b>'+equal+'</b></div><div class="recon-stat"><small>Field mismatches</small><b>'+mismatch+'</b></div><div class="recon-stat"><small>Unmatched rows</small><b>'+(onlyA.length+onlyB.length)+'</b></div></div><div class="panel table-wrap"><table><thead><tr><th>BUSINESS KEY</th><th>RESULT</th><th>DIFFERING FIELDS</th><th>SOURCE A</th><th>SOURCE B</th></tr></thead><tbody>'+matches.filter(m=>m.diff.length).map(m=>'<tr><td>'+esc(m.key)+'</td><td><span class="severity">Mismatch</span></td><td>'+esc(m.diff.join(', '))+'</td><td>'+esc(m.diff.map(f=>f+': '+(m.a[f]||'—')).join(' | '))+'</td><td>'+esc(m.diff.map(f=>f+': '+(m.b[f]||'—')).join(' | '))+'</td></tr>').join('')+onlyA.map(r=>'<tr><td>'+esc(r[key])+'</td><td><span class="severity high">Only in A</span></td><td>Not found in Source B</td><td>'+esc(r.name||'')+'</td><td>—</td></tr>').join('')+onlyB.map(r=>'<tr><td>'+esc(r[key])+'</td><td><span class="severity high">Only in B</span></td><td>Not found in Source A</td><td>—</td><td>'+esc(r.name||'')+'</td></tr>').join('')+'</tbody></table></div>';
  audit('System','Dataset reconciliation executed','RECON',sourceA.length+' Source A rows compared with '+sourceB.length+' Source B rows; '+mismatch+' field mismatches and '+(onlyA.length+onlyB.length)+' unmatched rows.');save();
}
function loadDemo(){
  sourceA=[{code:'C-00481',name:'Apex Industrial Systems',email:'procurement@apexindustrial.in',phone:'9876543210',city:'Hyderabad',status:'Active'},{code:'C-00482',name:'BluePeak Technologies',email:'admin@bluepeak.in',phone:'9876501234',city:'Bengaluru',status:'Active'},{code:'C-00483',name:'Crestline Manufacturing',email:'finance.ops@crestline.in',phone:'9123456780',city:'Pune',status:'Active'},{code:'C-00484',name:'Delta Retail Group',email:'contact@deltaretail.in',phone:'9988776655',city:'Chennai',status:'Active'},{code:'C-00485',name:'Evergreen Logistics',email:'ops@evergreenlogistics.in',phone:'9876112233',city:'Visakhapatnam',status:'Active'}];
  sourceB=[{code:'C-00481',name:'Apex Industrial Systems',email:'procurement@apexindustrial.in',phone:'9876543210',city:'Secunderabad',status:'Active'},{code:'C-00482',name:'BluePeak Technologies',email:'admin@bluepeak.in',phone:'9876501234',city:'Bengaluru',status:'Active'},{code:'C-00483',name:'Crestline Manufacturing',email:'finance.ops@crestline.in',phone:'9123456780',city:'Pune',status:'Active'},{code:'C-00486',name:'Futura Education Services',email:'hello@futuraedu.in',phone:'9000011111',city:'Kolkata',status:'Active'},{code:'C-00485',name:'Evergreen Logistics',email:'ops@evergreenlogistics.in',phone:'9876112233',city:'Visakhapatnam',status:'Blocked'}];
  reconcile();toast('Sample reconciliation completed.');
}

// Navigation and controls
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.view)));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.go)));
document.querySelectorAll('[data-new-request]').forEach(b=>b.addEventListener('click',()=>newRequest()));
$('#actor').addEventListener('change',e=>{actor=e.target.value;render();toast('Acting as '+actor+'.');});
$('#menu-toggle').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
$('#record-search').addEventListener('input',renderRecords);
$('#record-domain').addEventListener('change',renderRecords);
$('#record-status').addEventListener('change',renderRecords);
$('#request-status').addEventListener('change',renderRequests);
$('#request-domain').addEventListener('change',renderRequests);
$('#audit-domain').addEventListener('change',renderAudit);
document.addEventListener('click',e=>{
  const rec=e.target.closest('[data-record]');if(rec){const r=state.records.find(x=>x.id===rec.dataset.record);newRequest(r.domain,'Update',r.id);}
  const rev=e.target.closest('[data-review]');if(rev)reviewRequest(rev.dataset.review);
});
$('#dialog-close').onclick=()=>$('#dialog').close();
$('#cancel-request').onclick=()=>$('#dialog').close();
$('#run-quality').onclick=()=>{const q=quality();audit('System','Quality checks executed','DQ-SCAN',q.issues.length+' data quality issues identified.');render();toast('Quality scan completed: '+q.issues.length+' issues detected.');};
$('#export-records').onclick=()=>{csvDownload('master-data-records.csv',state.records,['id','domain','code','name','email','phone','city','country','taxId','category','unit','price','status','updatedAt']);audit('System','Master data exported','CSV-EXPORT',state.records.length+' records exported.');};
$('#export-audit').onclick=()=>csvDownload('master-data-audit-log.csv',state.audit,['id','timestamp','actor','domain','action','reference','detail']);
$('#import-btn').onclick=()=>$('#import-file').click();
$('#import-file').onchange=e=>{if(e.target.files[0])importCSV(e.target.files[0]);e.target.value='';};
$('#source-a').onchange=async e=>{if(e.target.files[0])sourceA=parseCSV(await e.target.files[0].text());};
$('#source-b').onchange=async e=>{if(e.target.files[0])sourceB=parseCSV(await e.target.files[0].text());};
$('#load-demo').onclick=loadDemo;
$('#run-recon').onclick=reconcile;
$('#dialog').addEventListener('close',()=>{$('#dialog .dialog-actions').innerHTML='<button type="button" class="secondary" id="cancel-request">Cancel</button><button type="submit" class="primary">Submit for review →</button>';$('#cancel-request').onclick=()=>$('#dialog').close();});
$('#request-form').addEventListener('submit',e=>{if(!e.defaultPrevented){e.preventDefault();}});

render();
