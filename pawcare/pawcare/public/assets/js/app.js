const $=(s,r=document)=>r.querySelector(s),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const DB={g(k){try{return JSON.parse(localStorage.getItem('pc_'+k))}catch(e){return null}},s(k,v){localStorage.setItem('pc_'+k,JSON.stringify(v))}};
const ic=n=>`<i class="bi bi-${n}"></i>`,LOGO='<svg class="logo" viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><ellipse cx="5.5" cy="11" rx="2.2" ry="3"/><ellipse cx="9.5" cy="6" rx="2.2" ry="3"/><ellipse cx="14.5" cy="6" rx="2.2" ry="3"/><ellipse cx="18.5" cy="11" rx="2.2" ry="3"/><path d="M12 11c-3.2 0-6 3.2-6 6 0 2 1.6 3 3.2 3 1 0 1.8-.5 2.8-.5s1.8.5 2.8.5c1.6 0 3.2-1 3.2-3 0-2.8-2.8-6-6-6z"/></svg>',IC={home:'speedometer2',monthly:'calendar2-check',reports:'flag',animals:'heart',care:'clipboard2-pulse',fosters:'house-heart',apps:'file-earmark-text',campaigns:'megaphone',donations:'cash-coin',users:'people',api:'braces'};
const today=()=>new Date().toISOString().slice(0,10),nid=a=>a.reduce((m,x)=>Math.max(m,x.id),0)+1,qs=k=>new URLSearchParams(location.search).get(k);
const sess=()=>{try{return JSON.parse(sessionStorage.getItem('pc_user'))}catch(e){return null}},home=u=>u?u.role+'-dashboard.html':'login.html';
const money=n=>'RM '+Number(n||0).toLocaleString('en-MY',{minimumFractionDigits:2});
function notify(to,msg){const n=DB.g('notifs')||[];n.push({id:nid(n),to,msg,date:today()});DB.s('notifs',n)}

function seed(){
  if(DB.g('seeded_v4'))return;
  DB.s('users',[
    {id:1,name:'Admin',username:'admin',password:'0000',role:'admin'},
    {id:2,name:'Staff',username:'staff',password:'1111',role:'staff'},
    {id:3,name:'Customer',username:'customer',password:'1234',role:'customer'}
  ]);

  const A=(id,name,type,breed,age,gender,health,status,vaccinated,vaccine_date,vaccine_type,allergies,conditions,neutered,weight,rescue_date,adopt_date,description,background)=>({
    id,name,type,breed,age,gender,health,status,vaccinated,vaccine_date,vaccine_type,allergies,conditions,neutered,weight,rescue_date,adopt_date,description,background
  });

  DB.s('animals',[
    A(1,'Luna','Cat','Domestic Shorthair','1 year','Female','Healthy','Available','Yes','2026-08-14','FVRCP + Rabies','None','None','Yes','3.8 kg','2026-07-05','','Gentle and playful, loves window naps and laser toys.','Found under a parked car in Subang Jaya during heavy rain.'),
    A(2,'Max','Dog','Mixed Breed','2 years','Male','Vaccinated','Available','Yes','2026-09-02','DHPPiL + Rabies','Chicken protein','None','Yes','16.5 kg','2026-07-18','','Loyal, energetic and great with kids. Knows basic commands.','Rescued from a busy roadside near USJ 10.'),
    A(3,'Mochi','Cat','Persian Mix','3 years','Female','Healthy','Available','Yes','2026-08-20','FVRCP','Dust sensitivity','Mild Asthma (controlled)','Yes','4.2 kg','2026-08-01','','Calm lap cat who loves gentle brushing and quiet rooms.','Surrendered by a family moving overseas.'),
    A(4,'Rocky','Dog','Kampung Dog','4 years','Male','Recovering','Under Treatment','Partial','2026-10-10','DHPPiL (1st Dose)','None','Recovering hind leg fracture','Yes','18.0 kg','2026-09-12','','Brave and affectionate boy currently undergoing weekly physiotherapy.','Hit by a motorbike; rescued and treated by PAWCARE vet.'),
    A(5,'Bella','Dog','Golden Mix','6 months','Female','Healthy','Available','Yes','2026-10-05','DHPPiL Puppy Booster','None','None','No','11.2 kg','2026-08-22','','Curious, friendly puppy who loves belly rubs.','Born at the shelter after mother was rescued.'),
    A(6,'Oyen','Cat','Orange Tabby','2 years','Male','Healthy','Fostered','Yes','2026-09-15','FVRCP + Rabies','Seafood','None','Yes','4.9 kg','2026-08-10','','Sweet, vocal orange boy who follows staff everywhere.','Found malnourished near a morning market.'),
    A(7,'Coco','Dog','Poodle Mix','5 years','Female','Healthy','Adopted','Yes','2026-07-11','DHPPiL + Rabies','None','Partial Deafness (left ear)','Yes','6.4 kg','2026-06-03','2026-08-19','Already in a loving home; responds well to hand signals.','Surrendered by previous owner.'),
    A(8,'Snowy','Cat','White Domestic','8 months','Female','Healthy','Available','Yes','2026-10-18','FVRCP','None','Congenital Deafness (both ears)','Yes','3.4 kg','2026-09-04','','Shy at first, then very cuddly. Needs an indoor-only home due to deafness.','Found alone inside a storm drain.'),
    A(9,'Biscuit','Rabbit','Holland Lop','1 year','Female','Healthy','Available','Yes','2026-09-25','RHDV2 Vaccine','None','None','Yes','1.8 kg','2026-08-14','','Soft, floppy-eared and gentle; enjoys timothy hay.','Abandoned in a cardboard box outside a clinic.'),
    A(10,'Clover','Rabbit','Netherland Dwarf','8 months','Female','Healthy','Available','No','-','Scheduled next month','Cedar shavings','None','No','1.1 kg','2026-09-19','','Tiny, curious and loves fresh leafy greens.','Surrendered by a student.'),
    A(11,'Thumper','Rabbit','Mini Rex','2 years','Male','Vaccinated','Available','Yes','2026-08-30','RHDV2 Vaccine','None','None','Yes','2.1 kg','2026-07-25','','Calm with velvet-soft fur; litter-trained.','Found wandering in a neighbourhood park.'),
    A(12,'Pepper','Rabbit','Lionhead','1 year','Male','Healthy','Available','Yes','2026-10-01','RHDV2 Vaccine','None','None','Yes','1.7 kg','2026-09-08','','Fluffy mane and playful personality.','Rescued from a closed pet shop.'),
    A(13,'Hazel','Rabbit','Flemish Mix','3 years','Female','Recovering','Under Treatment','No','-','Pending dental recovery','None','Mild malocclusion (dental)','Yes','3.9 kg','2026-10-02','','Gentle giant recovering well after a dental trim.','Rescued from neglect.'),
    A(14,'Simba','Cat','Ginger Domestic','4 months','Male','Healthy','Available','Yes','2026-11-01','FVRCP (1st Dose)','None','None','No','2.0 kg','2026-10-11','','Energetic kitten who loves chasing feather wands.','Found with his siblings near a school.'),
    A(15,'Daisy','Dog','Beagle Mix','3 years','Female','Healthy','Adopted','Yes','2026-08-05','DHPPiL + Rabies','Grain / Wheat','None','Yes','13.5 kg','2026-07-02','2026-09-24','Sweet girl who loves sniff walks; happily adopted.','Stray from a housing area.'),
    A(16,'Shadow','Cat','Black Domestic','5 years','Male','Healthy','Adopted','Yes','2026-09-10','FVRCP + Rabies','None','Mild Asthma','Yes','5.1 kg','2026-08-12','2026-10-28','Quiet and affectionate senior cat in a calm home.','Surrendered; owner relocating.'),
    A(17,'Buddy','Dog','Labrador Mix','1 year','Male','Vaccinated','Available','Yes','2026-10-14','DHPPiL + Rabies','None','None','Yes','21.0 kg','2026-09-21','','Playful and loves water puddles.','Rescued from a construction site.'),
    A(18,'Mimi','Cat','Calico','2 years','Female','Healthy','Fostered','Yes','2026-10-22','FVRCP','None','None','Yes','3.9 kg','2026-09-29','','Chatty tri-colour cat currently in foster socialization.','Found injured, now fully healed.'),
    A(19,'Nibbles','Rabbit','Dutch','6 months','Male','Healthy','Available','No','-','Scheduled','None','None','No','1.5 kg','2026-11-03','','Bold and sociable young rabbit.','Found in a community garden.'),
    A(20,'Ginger','Dog','Corgi Mix','4 years','Female','Healthy','Adopted','Yes','2026-10-08','DHPPiL + Rabies','None','None','Yes','12.0 kg','2026-09-15','2026-11-18','Cheerful, short legs, big heart. Adopted by a family in PJ.','Surrendered by a senior owner.')
  ]);

  DB.s('care_records',[
    {id:1,animal_id:1,record_type:'Vaccination',title:'FVRCP & Rabies Annual Shot',care_date:'2026-08-14',next_due:'2027-08-14',vet_staff:'Dr. Amirul (PAWCARE Vet)',notes:'No adverse reaction. Deworming tablet also administered.',status:'Completed'},
    {id:2,animal_id:2,record_type:'Vaccination',title:'DHPPiL + Rabies Booster',care_date:'2026-09-02',next_due:'2027-09-02',vet_staff:'Dr. Amirul (PAWCARE Vet)',notes:'Advised hypoallergenic diet due to chicken allergy.',status:'Completed'},
    {id:3,animal_id:3,record_type:'Health Check',title:'Asthma & Respiratory Review',care_date:'2026-10-12',next_due:'2027-01-12',vet_staff:'Dr. Kavitha',notes:'Lungs clear. Keep away from dusty litter.',status:'Completed'},
    {id:4,animal_id:4,record_type:'Treatment',title:'Hind Leg Cast & Physiotherapy',care_date:'2026-11-20',next_due:'2026-12-15',vet_staff:'Dr. Amirul (PAWCARE Vet)',notes:'Bone healing well; light daily walk prescribed.',status:'Ongoing'},
    {id:5,animal_id:8,record_type:'Health Check',title:'BAER Hearing & Wellness Exam',care_date:'2026-10-18',next_due:'2027-04-18',vet_staff:'Dr. Kavitha',notes:'Confirmed bilateral deafness; otherwise 100% healthy.',status:'Completed'},
    {id:6,animal_id:10,record_type:'Vaccination',title:'First RHDV2 Rabbit Vaccination',care_date:'2026-12-20',next_due:'2027-12-20',vet_staff:'Dr. Kavitha',notes:'Scheduled vaccination appointment.',status:'Scheduled'},
    {id:7,animal_id:13,record_type:'Treatment',title:'Dental Trim & Recovery Check',care_date:'2026-11-28',next_due:'2026-12-18',vet_staff:'Dr. Kavitha',notes:'Eating hay normally again; follow-up weight check.',status:'Ongoing'}
  ]);

  DB.s('reports',[
    {id:1,reporter:'Aisyah',phone:'012-3456789',type:'Dog',condition:'Injured',location:'Jalan SS15, Subang Jaya',description:'Limping dog near shops.',status:'Pending',date:'2026-11-25'},
    {id:2,reporter:'Daniel',phone:'019-8765432',type:'Cat',condition:'Malnourished',location:'Kampung Baru Subang',description:'Thin stray cat near stalls.',status:'Investigating',date:'2026-12-01'},
    {id:3,reporter:'Farah',phone:'013-4455667',type:'Rabbit',condition:'Healthy',location:'USJ 11 Park',description:'Domesticated rabbit left near bench.',status:'Rescued',date:'2026-11-03'}
  ]);

  DB.s('fosters',[
    {id:1,animal_id:4,caregiver:'Staff Team A',start:'2026-11-20',end:'',status:'Active',health_notes:'Leg cast, weekly vet check-up.'},
    {id:2,animal_id:6,caregiver:'Staff Team B',start:'2026-11-28',end:'',status:'Active',health_notes:'Healthy, being socialised on seafood-free diet.'},
    {id:3,animal_id:18,caregiver:'Staff Team A',start:'2026-11-15',end:'',status:'Active',health_notes:'Fully healed, ready for adoption listing soon.'}
  ]);

  DB.s('apps',[
    {id:1,user:'customer',applicant:'Customer',phone:'011-1112222',email:'customer@mail.com',animal_id:2,reason:'Want an active companion for morning jogs.',experience:'Had a family dog for 8 years.',living:'Landed house',info:'Aware of Max chicken allergy.',status:'Pending',date:'2026-12-02'},
    {id:2,user:'customer',applicant:'Customer',phone:'011-1112222',email:'customer@mail.com',animal_id:7,reason:'Looking for a gentle indoor dog.',experience:'Experienced pet owner.',living:'Landed house',info:'',status:'Approved',date:'2026-08-15'}
  ]);

  DB.s('campaigns',[
    {id:1,name:'Emergency Animal Medical Fund',description:'Surgery, vaccinations, medication and emergency vet care.',target:8000,raised:3200,status:'Active'},
    {id:2,name:'Food for Rescued Animals',description:'Monthly nutritious food & hypoallergenic supplies for the shelter.',target:6000,raised:2400,status:'Active'},
    {id:3,name:'Shelter Improvement Fund',description:'Repairs, kennels, rabbit enclosures and a quiet cat room.',target:5000,raised:1500,status:'Active'}
  ]);

  DB.s('donations',[
    {id:1,donor:'Aina',amount:1000,method:"FPX – Maybank",campaign_id:1,ref:'PC-DEMO0001',date:'2026-07-14'},
    {id:2,donor:'Hafiz',amount:800,method:"FPX – Bank Islam",campaign_id:1,ref:'PC-DEMO0002',date:'2026-08-09'},
    {id:3,donor:'Wei Ling',amount:700,method:"FPX – RHB",campaign_id:1,ref:'PC-DEMO0003',date:'2026-09-21'},
    {id:4,donor:'Anonymous',amount:700,method:"Touch 'n Go eWallet",campaign_id:1,ref:'PC-DEMO0004',date:'2026-11-11'},
    {id:5,donor:'Raj',amount:1200,method:"FPX – Maybank",campaign_id:2,ref:'PC-DEMO0005',date:'2026-08-25'},
    {id:6,donor:'Siti',amount:600,method:"FPX – Bank Islam",campaign_id:2,ref:'PC-DEMO0006',date:'2026-10-04'},
    {id:7,donor:'Farid',amount:600,method:"FPX – RHB",campaign_id:2,ref:'PC-DEMO0007',date:'2026-11-19'},
    {id:8,donor:'Mei',amount:500,method:"Touch 'n Go eWallet",campaign_id:3,ref:'PC-DEMO0008',date:'2026-09-12'},
    {id:9,donor:'Anonymous',amount:500,method:"FPX – Maybank",campaign_id:3,ref:'PC-DEMO0009',date:'2026-10-27'},
    {id:10,donor:'Danish',amount:500,method:"FPX – Bank Islam",campaign_id:3,ref:'PC-DEMO0010',date:'2026-12-03'}
  ]);

  DB.s('notifs',[
    {id:1,to:'staff',msg:'New rescue report from Aisyah (Jalan SS15).',date:'2026-11-25'},
    {id:2,to:'staff',msg:'New adoption application for Max from Customer.',date:'2026-12-02'},
    {id:3,to:'customer',msg:'Your adoption application for Coco was Approved!',date:'2026-08-19'}
  ]);
  DB.s('seeded_v4',1);
}
seed();

const NAV=[
  ['index.html','Home'],
  ['about.html','About'],
  ['services.html','Services'],
  ['adoption.html','Adoption'],
  ['foster.html','Foster & Care'],
  ['rescue.html','Report Animal'],
  ['donation.html','Donate']
];

const SERV=[
  ['life-preserver','Animal Rescue','Rapid response to public reports of stray, injured or sick animals.'],
  ['clipboard2-pulse','Care & Vaccination Records','Transparent health tracking including vaccination dates, allergies and special needs.'],
  ['heart','Animal Adoption','Screened, supported adoptions for responsible families.'],
  ['gift','Donation and Support','Fund medical care, food and shelter through tracked campaigns.']
];

function chrome(){
  const u=sess(),p=location.pathname.split('/').pop()||'index.html';
  $('#nav').innerHTML=`<nav class="navbar navbar-expand-lg pc-nav sticky-top"><div class="container"><a class="navbar-brand" href="index.html">${LOGO} PAW<span>CARE</span></a><button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#mn"><span class="navbar-toggler-icon"></span></button><div class="collapse navbar-collapse" id="mn"><ul class="navbar-nav mx-auto">${NAV.map(([h,t])=>`<li class="nav-item"><a class="nav-link ${h==p?'active':''}" href="${h}">${t}</a></li>`).join('')}</ul><a class="btn btn-pc" href="${home(u)}">${u?'Dashboard ('+esc(u.role)+')':'Login'}</a></div></div></nav>`;
  $('#foot').innerHTML=`<footer><div class="container"><div class="row g-4"><div class="col-md-5"><h4 class="text-white">${LOGO} PAWCARE</h4><p>Animal Rescue, Care Records, Foster Care and Adoption Management System.</p></div><div class="col-md-3"><b>Explore</b><br>${NAV.map(([h,t])=>`<a href="${h}">${t}</a><br>`).join('')}</div><div class="col-md-4"><b>Contact</b><br><span class="ci">${ic('geo-alt')} Subang Jaya, Selangor</span><span class="ci">${ic('telephone')} 03-1234 5678</span><span class="ci">${ic('envelope')} hello@pawcare.my</span><div class="soc mt-2"><a href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook">${ic('facebook')}</a><a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram">${ic('instagram')}</a><a href="https://tiktok.com" target="_blank" rel="noopener" aria-label="TikTok">${ic('tiktok')}</a></div></div></div><hr><small>© 2026 PAWCARE – IMS566 &amp; IMS560 Project.</small></div></footer>`;
}

const valOrNone=v=>(!v||String(v).trim()===''||String(v).trim()==='-')?'None':String(v).trim();
const hasSpecial=v=>valOrNone(v).toLowerCase()!=='none';

const card=a=>{
  const vacBadge=a.vaccinated==='Yes'?`<span class="badge bg-success-subtle text-success border border-success-subtle">${ic('shield-check')} Vaccinated</span>`:a.vaccinated==='Partial'?`<span class="badge bg-warning-subtle text-warning-emphasis border border-warning-subtle">Partial Vac</span>`:`<span class="badge bg-secondary-subtle text-secondary">Not Vaccinated</span>`;
  const condTag=hasSpecial(a.conditions)?`<span class="badge bg-warning-subtle text-dark mt-1">${ic('heart-pulse')} ${esc(a.conditions)}</span>`:'';
  return `<div class="col-md-6 col-lg-4 col-xl-3"><div class="pc-card h-100 d-flex flex-column"><div class="pet">${pic(a)}</div><div class="p-3 d-flex flex-column flex-grow-1"><h5>${esc(a.name)}</h5><p class="small text-muted mb-2">${esc(a.type)} • ${esc(a.breed)} • ${esc(a.age)} • ${esc(a.gender)}</p><div class="mb-2">${vacBadge} <span class="badge st-${a.status.replace(/ /g,'')}">${a.status}</span>${condTag?'<br>'+condTag:''}</div><div class="mt-auto"><a class="btn btn-sm btn-outline-pc w-100 mt-2" href="animal-details.html?id=${a.id}">View Details &amp; Care</a></div></div></div></div>`;
};

const camp=c=>{
  const p=Math.min(100,Math.round(c.raised/c.target*100));
  return `<div class="col-md-4"><div class="pc-card h-100 p-4 d-flex flex-column"><h5>${esc(c.name)}</h5><p class="small flex-grow-1">${esc(c.description)}</p><div class="prog mb-2"><div style="width:${p}%"></div></div><small>${money(c.raised)} of ${money(c.target)} (${p}%)</small><div class="mt-3"><a class="btn btn-or btn-sm" href="donation.html?c=${c.id}">Donate Now</a></div></div></div>`;
};

const IMG={h1:'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=85',h2:'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=900&q=85',Dog:['https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=700&q=80'],Cat:['https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=700&q=80','https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=700&q=80'],Other:['https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=700&q=80']};
const slug=n=>String(n).toLowerCase().replace(/[^a-z0-9]+/g,'-'),PH={Luna:IMG.Cat[1],Max:IMG.h1,Mochi:IMG.Cat[0],Bella:IMG.Dog[1]};
const art=a=>{const i=a.id||1,f=['#d9a066','#8b6b4a','#f4ead8','#5b5b63','#e8944a','#c9c3b8','#f6f1e9','#b98b62'][i%8],bg=['#e3ecd9','#f3e6d3','#e0e9ee','#efe3e6','#e9efe2','#f1ead6'][i%6],t=a.type,s='stroke="#0002" stroke-width="3"',
e=t=='Cat'?`<path d="M58 84 74 30 106 66Z M142 84 126 30 94 66Z" fill="${f}" ${s}/>`:t=='Rabbit'?`<ellipse cx="78" cy="48" rx="14" ry="40" fill="${f}" ${s}/><ellipse cx="122" cy="48" rx="14" ry="40" fill="${f}" ${s}/><ellipse cx="78" cy="52" rx="6" ry="27" fill="#f2c9c4"/><ellipse cx="122" cy="52" rx="6" ry="27" fill="#f2c9c4"/>`:`<ellipse cx="56" cy="96" rx="17" ry="32" fill="${f}" ${s} transform="rotate(16 56 96)"/><ellipse cx="144" cy="96" rx="17" ry="32" fill="${f}" ${s} transform="rotate(-16 144 96)"/>`;
return `<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" role="img" aria-label="${esc(a.name)}"><rect width="200" height="200" fill="${bg}"/><ellipse cx="100" cy="196" rx="70" ry="40" fill="${f}" ${s}/>${e}<circle cx="100" cy="106" r="48" fill="${f}" ${s}/><ellipse cx="100" cy="122" rx="24" ry="17" fill="#fff" opacity=".65"/><circle cx="83" cy="100" r="5.5" fill="#2a2a2a"/><circle cx="117" cy="100" r="5.5" fill="#2a2a2a"/><circle cx="84.5" cy="98" r="1.6" fill="#fff"/><circle cx="118.5" cy="98" r="1.6" fill="#fff"/><ellipse cx="100" cy="113" rx="6" ry="4.5" fill="${t=='Rabbit'?'#e59aa0':'#2a2a2a'}"/><path d="M100 117v6m-9 1q9 7 18 0" stroke="#2a2a2a" stroke-width="2" fill="none" stroke-linecap="round"/>${t!='Dog'?'<path d="M62 112h18M62 120l18-3M138 112h-18M138 120l-18-3" stroke="#2a2a2a" stroke-opacity=".5" stroke-width="1.5"/>':''}</svg>`};
window.imgNext=(el,id)=>{const a=(DB.g('animals')||[]).find(x=>x.id==id)||{id,name:'',type:'Dog'};if(!el.dataset.s&&PH[a.name]&&el.src.indexOf(PH[a.name])<0){el.dataset.s=1;el.src=PH[a.name];return}el.replaceWith(Object.assign(document.createElement('div'),{className:'pfall',innerHTML:art(a)}))};
const pic=a=>`<img class="pimg" loading="lazy" alt="${esc(a.name)}" src="${esc(a.img||'assets/img/'+slug(a.name)+'.jpg')}" onerror="imgNext(this,${a.id})">`;
const hd=(t,s)=>`<div class="phero"><div class="container"><span class="eyebrow">PAWCARE</span><h1>${t}</h1><p class="lead">${s}</p></div></div>`;

// Dynamic monthly analytics helper (auto-detects any added month + baseline Jul-Dec 2026)
const fmtMonth=ym=>{
  if(!ym||ym.length<7)return ym;
  const [y,m]=ym.split('-');
  const names=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return (names[parseInt(m,10)-1]||m)+' '+y;
};

function getMonthlyStats(){
  const an=DB.g('animals')||[], dn=DB.g('donations')||[];
  const baseMonths=['2026-01','2026-02','2026-03','2026-04','2026-05','2026-06','2026-07','2026-08','2026-09','2026-10','2026-11','2026-12'];
  const baseRescueMap={'2026-07':18,'2026-08':22,'2026-09':25,'2026-10':21,'2026-11':24,'2026-12':10};
  const baseAdoptMap={'2026-07':11,'2026-08':14,'2026-09':16,'2026-10':15,'2026-11':18,'2026-12':8};

  const monthSet=new Set(baseMonths);
  an.forEach(a=>{
    if(a.rescue_date&&a.rescue_date.length>=7)monthSet.add(a.rescue_date.slice(0,7));
    if(a.status==='Adopted'&&a.adopt_date&&a.adopt_date.length>=7)monthSet.add(a.adopt_date.slice(0,7));
  });
  dn.forEach(d=>{
    if(d.date&&d.date.length>=7)monthSet.add(d.date.slice(0,7));
  });

  const months=[...monthSet].sort();
  const labels=months.map(fmtMonth);
  const rescues=months.map(m=>(baseRescueMap[m]||0)+an.filter(a=>(a.rescue_date||'').startsWith(m)).length);
  const adoptions=months.map(m=>(baseAdoptMap[m]||0)+an.filter(a=>a.status==='Adopted'&&(a.adopt_date||'').startsWith(m)).length);
  const actualRescues=months.map(m=>an.filter(a=>(a.rescue_date||'').startsWith(m)));
  const actualAdoptions=months.map(m=>an.filter(a=>a.status==='Adopted'&&(a.adopt_date||'').startsWith(m)));
  const donations=months.map(m=>dn.filter(d=>(d.date||'').startsWith(m)).reduce((s,d)=>s+Number(d.amount||0),0));
  return {months,labels,rescues,adoptions,actualRescues,actualAdoptions,donations};
}

const P={
home(){
  const an=DB.g('animals'),cs=DB.g('campaigns');
  const rescuedCount=an.length+120;
  const adoptedCount=an.filter(a=>a.status=='Adopted').length+82;
  const totalDon=cs.reduce((s,c)=>s+c.raised,0);
  return `<div class="hero"><div class="container"><div class="row align-items-center"><div class="col-lg-7"><h1>Every Paw Deserves a Second Chance</h1><p class="lead my-4">PAWCARE rescues, heals and rehomes abandoned animals, with transparent care records and the help of caring people like you.</p><a class="btn btn-pc me-2" href="adoption.html">Explore Adoption</a><a class="btn btn-or" href="rescue.html">Report an Animal</a></div><div class="col-lg-5"><div class="hero-art"><div class="hero-circle"></div><img src="${IMG.h1}" alt="Happy rescued dog"><div class="ftag">${ic('heart-fill')} Give them a home</div></div></div></div></div></div>

<div class="container"><div class="row g-4 my-4 text-center">${[[rescuedCount,'Animals Rescued','heart-pulse'],[adoptedCount,'Successful Adoptions','house-check'],[money(totalDon),'Donations Raised','cash-coin']].map(x=>`<div class="col-md-4"><div class="pc-card stat"><div class="ico mx-auto mb-2">${ic(x[2])}</div><b>${x[0]}</b>${x[1]}</div></div>`).join('')}</div>
  <div class="pc-card p-4 mb-4">
    <div class="d-flex flex-wrap justify-content-between align-items-center mb-3">
      <div><h4 class="mb-0">Monthly Rescue, Adoption &amp; Donation Impact (2026)</h4><small class="text-muted">Live visualization of monthly animal rescues, adoptions, and campaign funds raised</small></div>
      <span class="badge bg-light text-dark border">Updated Live</span>
    </div>
    <div class="row g-4">
      <div class="col-lg-7"><div class="chart-wrap"><canvas id="homeMonthlyChart"></canvas></div></div>
      <div class="col-lg-5"><div class="chart-wrap"><canvas id="homeDonationChart"></canvas></div></div>
    </div>
  </div>
</div>

<section class="sec"><div class="container"><div class="row align-items-center g-5"><div class="col-md-6"><h2 class="mb-3">About PAWCARE</h2><p class="mb-4">We manage rescue reports, medical &amp; vaccination care records, temporary foster care and adoption in one unified digital system, so every animal receives complete, accountable care.</p><a href="about.html" class="btn btn-outline-pc">Learn More</a></div><div class="col-md-6"><img class="rimg" src="${IMG.h2}" alt="Volunteer caring for a dog"></div></div></div></section>
<section class="sec alt"><div class="container"><h2 class="text-center mb-5">Our Services</h2><div class="row g-4">${SERV.map(s=>`<div class="col-md-6 col-lg-3"><div class="pc-card p-4 h-100 text-center"><div class="ico mb-3">${ic(s[0])}</div><h5 class="mb-2">${s[1]}</h5><p class="small text-muted mb-0">${s[2]}</p></div></div>`).join('')}</div></div></section>
<section class="sec"><div class="container"><div class="d-flex justify-content-between align-items-center mb-5"><h2 class="mb-0">Featured Animals</h2><a href="adoption.html" class="btn btn-sm btn-outline-pc">View All Animals</a></div><div class="row g-4">${an.filter(a=>a.status=='Available').slice(0,4).map(card).join('')}</div></div></section>
<section class="sec alt"><div class="container"><h2 class="text-center mb-5">How It Works</h2><div class="row g-4 text-center">${['Report or browse','Check care & health records','Submit application','Staff review & approval'].map((t,i)=>`<div class="col-6 col-md-3"><div class="step">${i+1}</div><b>${t}</b></div>`).join('')}</div></div></section>
<section class="sec"><div class="container"><h2 class="mb-4">Donation Campaigns</h2><div class="row g-4">${cs.map(camp).join('')}</div></div></section>
<div class="container mb-5"><div class="cta"><h2>Ready to change a life?</h2><p>Adopt, report or donate today.</p><a class="btn btn-or" href="adoption.html">Meet Our Animals</a></div></div>`;
},

about(){return hd('About PAWCARE','Compassion, care and community for every animal.')+`<div class="container sec"><div class="row g-4">${[['Mission','<p class="mb-0">To rescue, rehabilitate and rehome abandoned animals through efficient, transparent management.</p>'],['Vision','<p class="mb-0">A community where no animal is left without care or a loving home.</p>'],['Objectives','<ol class="ps-3 mb-0"><li class="mb-2">Respond fast to public rescue reports.</li><li class="mb-2">Maintain transparent care &amp; vaccination records.</li><li class="mb-2">Match animals with responsible adopters.</li><li>Fund medical &amp; shelter care through tracked donations.</li></ol>']].map(x=>`<div class="col-md-4"><div class="pc-card p-4 h-100"><h4 class="mb-3">${x[0]}</h4>${x[1]}</div></div>`).join('')}</div><h3 class="mt-5">Why Animal Rescue Matters</h3><p>Abandoned animals face hunger, disease and danger. Rescue reduces suffering, controls stray populations humanely and builds a kinder community.</p><h3>Our Role</h3><p>PAWCARE receives public reports, rescues and treats animals, logs care &amp; vaccination records, manages foster care internally, reviews adoption applications and runs donation campaigns.</p></div>`},

services(){return hd('Our Services','Four ways we help animals in need.')+`<div class="container sec"><div class="row g-4">${SERV.map(s=>`<div class="col-md-6"><div class="pc-card p-4 h-100"><div class="ico mb-3">${ic(s[0])}</div><h4 class="mb-2">${s[1]}</h4><p class="text-muted mb-0">${s[2]}</p></div></div>`).join('')}</div></div>`},

adoption(){return hd('Adopt a Friend','Browse animals waiting for a home, complete with vaccination and health profiles.')+`<div class="container sec"><div class="row g-2 mb-4"><div class="col-md-3"><input id="q" class="form-control" placeholder="Search name, breed, condition..."></div><div class="col-6 col-md-2"><select id="ft" class="form-select"><option value="">All types</option><option>Dog</option><option>Cat</option><option>Rabbit</option></select></div><div class="col-6 col-md-2"><select id="fg" class="form-select"><option value="">Any gender</option><option>Male</option><option>Female</option></select></div><div class="col-6 col-md-2"><select id="fv" class="form-select"><option value="">Vaccination: All</option><option value="Yes">Vaccinated</option><option value="Partial">Partial</option><option value="No">Not Vaccinated</option></select></div><div class="col-6 col-md-3"><select id="fs" class="form-select"><option value="">All status</option><option>Available</option><option>Under Treatment</option><option>Fostered</option><option>Adopted</option></select></div></div><div id="list" class="row g-4"></div></div>`},

animal(){
  const a=DB.g('animals').find(x=>x.id==qs('id'));
  if(!a)return `<div class="container sec"><h3>Animal not found</h3><a href="adoption.html" class="btn btn-outline-pc btn-sm mt-2">${ic('arrow-left')} Back to Adoption List</a></div>`;
  const u=sess();
  const care=(DB.g('care_records')||[]).filter(c=>c.animal_id==a.id);
  const vacStatus=a.vaccinated==='Yes'?`Yes (${esc(a.vaccine_type||'Standard')}${a.vaccine_date?' • '+esc(a.vaccine_date):''})`:a.vaccinated==='Partial'?`Partial (${esc(a.vaccine_type||'1st Dose')}${a.vaccine_date?' • '+esc(a.vaccine_date):''})`:'No (Scheduled)';
  const allergyText=valOrNone(a.allergies);
  const condText=valOrNone(a.conditions);
  return `<div class="container sec"><div class="mb-4"><a href="adoption.html" class="btn btn-outline-pc btn-sm d-inline-flex align-items-center gap-2 px-3 py-2">${ic('arrow-left')} <span>Back to Adoption List</span></a></div>
  <div class="row g-4 mt-1">
    <div class="col-md-5"><div class="pet lg">${pic(a)}</div>
      <div class="pc-card p-3 mt-3">
        <h6 class="mb-2">${ic('shield-plus')} Medical &amp; Care Summary</h6>
        <div>
          <span class="med-pill ${a.vaccinated==='Yes'?'ok':'warn'}">${ic('eyedropper')} Vaccinated: ${esc(a.vaccinated||'No')}</span>
          <span class="med-pill ${hasSpecial(allergyText)?'warn':''}">${ic('exclamation-triangle')} Allergies: ${esc(allergyText)}</span>
          <span class="med-pill ${hasSpecial(condText)?'warn':''}">${ic('heart-pulse')} Condition: ${esc(condText)}</span>
          <span class="med-pill">${ic('scissors')} Neutered/Spayed: ${esc(a.neutered||'Unknown')}</span>
        </div>
      </div>
    </div>
    <div class="col-md-7">
      <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
        <h1 class="mb-0">${esc(a.name)}</h1>
        <span class="badge st-${a.status.replace(/ /g,'')}">${a.status}</span>
      </div>
      <p class="lead text-muted">${esc(a.description)}</p>
      <table class="table table-bordered align-middle bg-white">
        <tr><th style="width:34%">Species / Breed</th><td>${esc(a.type)} — ${esc(a.breed)}</td></tr>
        <tr><th>Age / Gender / Weight</th><td>${esc(a.age)} • ${esc(a.gender)} • ${esc(a.weight||'N/A')}</td></tr>
        <tr><th>Overall Health Status</th><td><span class="badge bg-light text-dark border">${esc(a.health)}</span></td></tr>
        <tr><th>Vaccination Status &amp; Date</th><td>${vacStatus}</td></tr>
        <tr><th>Allergies</th><td>${hasSpecial(allergyText)?`<strong class="text-danger">${esc(allergyText)}</strong>`:'None'}</td></tr>
        <tr><th>Special Medical Conditions</th><td>${hasSpecial(condText)?`<strong class="text-warning-emphasis">${esc(condText)}</strong>`:'None'}</td></tr>
        <tr><th>Neutered / Spayed</th><td>${esc(a.neutered||'No')}</td></tr>
        <tr><th>Rescued Date</th><td>${esc(a.rescue_date||'N/A')}${a.adopt_date?' &nbsp;|&nbsp; <b>Adopted Date:</b> '+esc(a.adopt_date):''}</td></tr>
        <tr><th>Rescue Background</th><td>${esc(valOrNone(a.background))}</td></tr>
      </table>
      ${a.status=='Available'?`<a class="btn btn-or btn-lg" href="${u&&u.role=='customer'?'adopt.html?id='+a.id:'login.html?next='+encodeURIComponent('adopt.html?id='+a.id)}">${ic('heart-fill')} Adopt ${esc(a.name)}</a>`:'<button class="btn btn-secondary" disabled>Not available for adoption</button>'}
    </div>
  </div>

  <div class="pc-card p-4 mt-5">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4 class="mb-0">${ic('clipboard2-pulse')} Animal Care &amp; Vaccination Records</h4>
      <small class="text-muted">Visible to Public, Customer, Staff &amp; Admin</small>
    </div>
    <div class="table-responsive">
      <table class="table align-middle mb-0">
        <thead><tr><th>Type</th><th>Procedure / Title</th><th>Date</th><th>Next Due</th><th>Veterinarian / Staff</th><th>Notes</th><th>Status</th></tr></thead>
        <tbody>${care.length?care.map(c=>`<tr><td><span class="badge bg-light text-dark border">${esc(c.record_type)}</span></td><td><b>${esc(c.title)}</b></td><td>${esc(c.care_date)}</td><td>${esc(c.next_due||'-')}</td><td>${esc(c.vet_staff)}</td><td>${esc(c.notes)}</td><td><span class="badge st-${c.status.replace(/ /g,'')}">${esc(c.status)}</span></td></tr>`).join(''):'<tr><td colspan="7" class="text-muted">No individual medical log entries yet.</td></tr>'}</tbody>
      </table>
    </div>
  </div>
  </div>`;
},

foster(){
  const an=DB.g('animals'),f=DB.g('fosters'),cr=DB.g('care_records')||[];
  return hd('Foster & Care Records','Temporary care and veterinary health logs managed by the PAWCARE team.')+`<div class="container sec"><div class="row g-4"><div class="col-md-6"><h4>What is foster care?</h4><p>Foster care is temporary housing and medical recovery for rescued animals while they heal or prepare for adoption.</p></div><div class="col-md-6"><h4>Care &amp; Vaccination Tracking</h4><p>Every rescued animal receives vaccination tracking, allergy screening, and regular vet check-ups accessible to staff and adopters.</p></div></div><div class="row g-4 my-3">${['Rescue','Vet & Allergy Check','Vaccination','Foster & Monitoring','Ready to Adopt'].map((t,i)=>`<div class="col"><div class="pc-card p-3 text-center h-100"><div class="step">${i+1}</div><small><b>${t}</b></small></div></div>`).join('')}</div><h3 class="mt-4">Animals in Foster Care</h3><div class="row g-4">${f.map(r=>{const a=an.find(x=>x.id==r.animal_id)||{};return `<div class="col-md-6"><div class="pc-card p-3 d-flex gap-3"><div class="fthumb">${pic(a)}</div><div><h5><a href="animal-details.html?id=${a.id}" class="text-decoration-none text-dark">${esc(a.name)}</a></h5><span class="badge st-${r.status}">${r.status}</span> <span class="badge bg-light text-dark border">Vac: ${esc(a.vaccinated||'No')}</span><p class="small mb-0 mt-2">Since ${r.start} • ${esc(r.health_notes)}</p></div></div></div>`}).join('')}</div>

  <div class="pc-card p-4 mt-5">
    <h4 class="mb-3">${ic('clipboard2-pulse')} Public Animal Care &amp; Vaccination Log</h4>
    <div class="table-responsive">
      <table class="table align-middle">
        <thead><tr><th>Animal</th><th>Care Type</th><th>Title</th><th>Date</th><th>Next Due</th><th>Handled By</th><th>Status</th></tr></thead>
        <tbody>${cr.map(c=>{const a=an.find(x=>x.id==c.animal_id)||{};return `<tr><td><a href="animal-details.html?id=${a.id}"><b>${esc(a.name)}</b></a> <small class="text-muted">(${esc(a.type)})</small></td><td>${esc(c.record_type)}</td><td>${esc(c.title)}</td><td>${esc(c.care_date)}</td><td>${esc(c.next_due||'-')}</td><td>${esc(c.vet_staff)}</td><td><span class="badge st-${c.status.replace(/ /g,'')}">${esc(c.status)}</span></td></tr>`}).join('')}</tbody>
      </table>
    </div>
  </div></div>`;
},

rescue(){return hd('Report an Animal','Found a stray, injured or sick animal? Tell us.')+`<div class="container sec"><div class="box mx-auto" style="max-width:700px"><div id="ok" class="alert alert-success d-none"><i class="bi bi-check-circle-fill"></i> Report submitted successfully. Status: Pending.</div><form id="f" novalidate class="row g-4"><div class="col-md-6"><label>Reporter Name</label><input name="reporter" class="form-control" required></div><div class="col-md-6"><label>Phone Number</label><input name="phone" class="form-control" required></div><div class="col-md-6"><label>Animal Type</label><select name="type" class="form-select"><option>Dog</option><option>Cat</option><option>Rabbit</option><option>Other</option></select></div><div class="col-md-6"><label>Condition</label><select name="condition" class="form-select"><option>Injured</option><option>Sick</option><option>Malnourished</option><option>Healthy</option></select></div><div class="col-12"><label>Location Found</label><input name="location" class="form-control" required></div><div class="col-12"><label>Description</label><textarea name="description" class="form-control" rows="3" required></textarea></div><div class="col-12"><label>Upload Photo</label><input type="file" id="ph" accept="image/*" class="form-control"></div><div class="col-12"><button class="btn btn-pc">Submit Report</button></div></form></div></div>`},

donation(){
  const cs=DB.g('campaigns');
  return hd('Donate','Support our rescue campaigns with live fund tracking and data visualization.')+`<div class="container sec">
  <div class="pc-card p-4 mb-5">
    <h4 class="mb-1">Campaign Progress Visualization</h4>
    <p class="small text-muted mb-3">Real-time breakdown of funds raised vs. target across active campaigns.</p>
    <div class="chart-wrap-sm"><canvas id="donCampaignChart"></canvas></div>
  </div>
  <div class="row g-4">${cs.map(camp).join('')}</div>
  <div id="dz" class="mt-5"></div>
  </div>`;
},

login(){return `<div class="container sec"><div class="box mx-auto" style="max-width:430px"><h2 class="text-center">${LOGO} Login</h2><div id="err" class="alert alert-danger d-none">Invalid username or password.</div><form id="f"><label>Username</label><input id="u" class="form-control mb-3" required><label>Password</label><div class="input-group mb-3"><input id="p" type="password" class="form-control" required><button type="button" class="btn btn-outline-secondary" id="eye">Show</button></div><div class="form-check mb-3"><input type="checkbox" id="rm" class="form-check-input"><label class="form-check-label" for="rm">Remember me</label></div><button class="btn btn-pc w-100">Login</button></form><p class="small text-muted mt-3 mb-0">Demo: admin/0000 · staff/1111 · customer/1234</p></div></div>`},

adopt(){const u=sess();if(!u||u.role!='customer'){location.href='login.html?next='+encodeURIComponent('adopt.html'+location.search);return ''}const a=DB.g('animals').find(x=>x.id==qs('id'));if(!a||a.status!='Available')return `<div class="container sec"><h3>This animal is not available.</h3><a href="adoption.html" class="btn btn-outline-pc btn-sm mt-2">${ic('arrow-left')} Back to Adoption List</a></div>`;return `<div class="container sec"><div class="box mx-auto" style="max-width:700px"><h2>Adoption Application</h2><form id="f" novalidate class="row g-4"><div class="col-md-6"><label>Applicant Name</label><input name="applicant" class="form-control" required></div><div class="col-md-6"><label>Phone Number</label><input name="phone" class="form-control" required></div><div class="col-md-6"><label>Email</label><input name="email" type="email" class="form-control" required></div><div class="col-md-6"><label>Selected Animal</label><input class="form-control" value="${esc(a.name)} (${esc(a.breed)})" readonly></div><div class="col-12"><label>Reason for Adoption</label><textarea name="reason" class="form-control" required></textarea></div><div class="col-12"><label>Previous Pet Experience</label><textarea name="experience" class="form-control" required></textarea></div><div class="col-12"><label>Living Situation</label><select name="living" class="form-select"><option>Landed house</option><option>Apartment</option><option>Rented room</option></select></div><div class="col-12"><label>Additional Information</label><textarea name="info" class="form-control"></textarea></div><div class="col-12"><button class="btn btn-pc">Submit Application</button></div></form></div></div>`}
};

function renderPublicCharts(pg){
  if(typeof Chart==='undefined')return;
  if(pg==='home'){
    const st=getMonthlyStats(),cs=DB.g('campaigns')||[];
    const c1=$('#homeMonthlyChart');
    if(c1)new Chart(c1,{type:'bar',data:{labels:st.labels,datasets:[{label:'Animals Rescued',data:st.rescues,backgroundColor:'#315c48',borderRadius:6},{label:'Successful Adoptions',data:st.adoptions,backgroundColor:'#d9803a',borderRadius:6}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom'}},scales:{y:{beginAtZero:true}}}});
    const c2=$('#homeDonationChart');
    if(c2)new Chart(c2,{type:'doughnut',data:{labels:cs.map(c=>c.name),datasets:[{data:cs.map(c=>c.raised),backgroundColor:['#315c48','#d9803a','#9caf88']}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom'}}}});
  }
  if(pg==='donation'){
    const cs=DB.g('campaigns')||[];
    const c1=$('#donCampaignChart');
    if(c1)new Chart(c1,{type:'bar',data:{labels:cs.map(c=>c.name.replace(' Fund','')),datasets:[{label:'Raised (RM)',data:cs.map(c=>c.raised),backgroundColor:'#315c48',borderRadius:6},{label:'Target (RM)',data:cs.map(c=>c.target),backgroundColor:'#e8d8c7',borderRadius:6}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom'}},scales:{y:{beginAtZero:true}}}});
  }
}

function bindPublic(pg){
  renderPublicCharts(pg);
  if(pg=='adoption'){
    const r=()=>{
      const q=$('#q').value.toLowerCase(),t=$('#ft').value,g=$('#fg').value,v=$('#fv').value,s=$('#fs').value;
      const l=DB.g('animals').filter(a=>(a.name+' '+a.breed+' '+(a.conditions||'')+' '+(a.allergies||'')).toLowerCase().includes(q)&&(!t||a.type==t)&&(!g||a.gender==g)&&(!v||a.vaccinated==v)&&(!s||a.status==s));
      $('#list').innerHTML=l.map(card).join('')||'<p>No animals found matching your filter.</p>';
    };
    ['q','ft','fg','fv','fs'].forEach(i=>$('#'+i).addEventListener('input',r));
    r();
  }
  if(pg=='rescue')$('#f').onsubmit=e=>{e.preventDefault();const f=e.target;if(!f.checkValidity()){f.classList.add('was-validated');return}const done=img=>{const r=DB.g('reports'),d=Object.fromEntries(new FormData(f));r.push({id:nid(r),...d,photo:img,status:'Pending',date:today()});DB.s('reports',r);notify('staff','New rescue report from '+d.reporter+'.');f.reset();$('#ok').classList.remove('d-none');scrollTo(0,0)};const fl=$('#ph').files[0];if(fl&&fl.size<600000){const rd=new FileReader();rd.onload=()=>done(rd.result);rd.readAsDataURL(fl)}else done('')};
  if(pg=='donation'){const c=qs('c');if(c)setTimeout(()=>donForm(c),50);document.querySelectorAll('a[href^="donation.html?c="]').forEach(a=>a.onclick=e=>{e.preventDefault();donForm(a.href.split('c=')[1])})}
  if(pg=='login'){$('#eye').onclick=()=>{const p=$('#p');p.type=p.type=='password'?'text':'password';$('#eye').textContent=p.type=='password'?'Show':'Hide'};$('#u').value=localStorage.getItem('pc_rm')||'';$('#f').onsubmit=e=>{e.preventDefault();const u=DB.g('users').find(x=>x.username==$('#u').value.trim()&&x.password==$('#p').value);if(!u){$('#err').classList.remove('d-none');return}$('#rm').checked?localStorage.setItem('pc_rm',u.username):localStorage.removeItem('pc_rm');sessionStorage.setItem('pc_user',JSON.stringify({username:u.username,name:u.name,role:u.role}));const n=qs('next');location.href=(n&&u.role=='customer')?n:home(u)}}
  if(pg=='adopt'&&$('#f'))$('#f').onsubmit=e=>{e.preventDefault();const f=e.target;if(!f.checkValidity()){f.classList.add('was-validated');return}const a=DB.g('apps'),u=sess(),d=Object.fromEntries(new FormData(f)),an=DB.g('animals').find(x=>x.id==qs('id'));a.push({id:nid(a),user:u.username,...d,animal_id:an.id,status:'Pending',date:today()});DB.s('apps',a);notify('staff','New adoption application for '+an.name+' from '+d.applicant+'.');alert('Application submitted! Track it in your dashboard.');location.href='customer-dashboard.html'}
}

function donForm(id){
  const c=DB.g('campaigns').find(x=>x.id==id);if(!c)return;
  $('#dz').innerHTML=`<div class="box mx-auto" style="max-width:560px"><h4>Donate to: ${esc(c.name)}</h4><div class="alert alert-warning small">DEMO ONLY – no real money or bank details are used.</div><form id="df" novalidate><label>Donor Name</label><input name="donor" class="form-control mb-2" required><label>Donation Amount (RM, max 8,000)</label><input name="amount" type="number" min="1" max="8000" step="0.01" class="form-control mb-2" required><label>Payment Method</label><select name="method" class="form-select mb-3"><option>Touch 'n Go eWallet</option><option>FPX – Maybank</option><option>FPX – Bank Islam</option><option>FPX – RHB</option></select><button class="btn btn-or">Confirm Payment</button></form></div>`;
  $('#dz').scrollIntoView({behavior:'smooth'});
  $('#df').onsubmit=e=>{
    e.preventDefault();const f=e.target;if(!f.checkValidity()){f.classList.add('was-validated');return}
    const d=Object.fromEntries(new FormData(f));d.amount=+d.amount;const b=f.querySelector('button');b.textContent='Processing…';b.disabled=true;
    setTimeout(()=>{
      const ds=DB.g('donations'),cs=DB.g('campaigns'),ref='PC-'+Math.random().toString(36).slice(2,10).toUpperCase();
      ds.push({id:nid(ds),...d,campaign_id:c.id,ref,date:today()});
      cs.find(x=>x.id==c.id).raised+=d.amount;
      DB.s('donations',ds);DB.s('campaigns',cs);
      $('#dz').innerHTML=`<div class="box mx-auto" style="max-width:560px"><div class="alert alert-success"><i class="bi bi-check-circle-fill"></i> Payment successful! Thank you for supporting PAWCARE.</div><h4>Digital Receipt</h4><table class="table"><tr><th>Reference</th><td>${ref}</td></tr><tr><th>Donor</th><td>${esc(d.donor)}</td></tr><tr><th>Campaign</th><td>${esc(c.name)}</td></tr><tr><th>Amount</th><td>${money(d.amount)}</td></tr><tr><th>Method</th><td>${esc(d.method)}</td></tr><tr><th>Date</th><td>${today()}</td></tr></table><button class="btn btn-pc mt-3" onclick="print()">Print Receipt</button> <a class="btn btn-outline-pc mt-3" href="donation.html">Refresh Charts</a></div>`;
    },800);
  };
}

const AN=()=>DB.g('animals').map(a=>[a.id,a.name]),CP=()=>DB.g('campaigns').map(a=>[a.id,a.name]);

const M={
  reports:{t:'Rescue Reports',c:['id','reporter','type','condition','location','status','date'],f:[['reporter','Reporter Name','text'],['phone','Phone','text'],['type','Animal Type','select',['Dog','Cat','Rabbit','Other']],['condition','Condition','select',['Injured','Sick','Malnourished','Healthy']],['location','Location Found','text'],['description','Description','textarea'],['status','Status','select',['Pending','Investigating','Rescued','Closed']]]},
  animals:{
    t:'Animals',
    c:['id','name','type','breed','vaccinated','conditions','status'],
    f:[
      ['name','Animal Name','text'],
      ['type','Species / Type','select',['Dog','Cat','Rabbit','Other']],
      ['breed','Breed','text'],
      ['age','Age (e.g. 1 year)','text'],
      ['gender','Gender','select',['Male','Female']],
      ['weight','Weight (e.g. 4.2 kg)','text',0,1],
      ['health','Overall Health Status','select',['Healthy','Vaccinated','Recovering','Special Care']],
      ['status','Adoption Status','select',['Available','Under Treatment','Fostered','Adopted']],
      ['vaccinated','Vaccinated?','select',['Yes','Partial','No']],
      ['vaccine_date','Vaccination Date (if any)','date',0,1],
      ['vaccine_type','Vaccine Type / Notes','text',0,1],
      ['neutered','Neutered / Spayed?','select',['Yes','No']],
      ['allergies','Allergies (leave blank or None if none)','text',0,1],
      ['conditions','Medical Conditions (e.g. Deaf, Asthma, None)','text',0,1],
      ['rescue_date','Rescued Date','date',0,1],
      ['adopt_date','Adopted Date (if Adopted)','date',0,1],
      ['img','Upload Animal Photo (Choose File)','file',0,1],
      ['description','Personality & General Description','textarea'],
      ['background','Rescue Background (where & how rescued)','textarea']
    ]
  },
  care:{
    t:'Care & Medical Records',
    c:['id','animal_id','record_type','title','care_date','next_due','status'],
    f:[
      ['animal_id','Animal','select',AN],
      ['record_type','Record Category','select',['Vaccination','Health Check','Treatment','Deworming','Surgery']],
      ['title','Procedure / Vaccine Name','text'],
      ['care_date','Date Performed','date'],
      ['next_due','Next Due Date (optional)','date',0,1],
      ['vet_staff','Veterinarian / Handled By','text'],
      ['status','Status','select',['Completed','Ongoing','Scheduled']],
      ['notes','Clinical / Care Notes','textarea']
    ]
  },
  fosters:{t:'Foster Records',c:['id','animal_id','caregiver','start','end','status'],f:[['animal_id','Animal','select',AN],['caregiver','Caregiver (PAWCARE staff)','text'],['start','Start Date','date'],['end','End Date','date',0,1],['status','Status','select',['Active','Completed']],['health_notes','Health Notes','textarea']]},
  apps:{t:'Adoption Applications',c:['id','applicant','animal_id','phone','status','date'],f:[['applicant','Applicant','text'],['phone','Phone','text'],['email','Email','email'],['animal_id','Animal','select',AN],['reason','Reason','textarea'],['experience','Experience','textarea'],['living','Living Situation','text'],['status','Status','select',['Pending','Under Review','Approved','Rejected']]]},
  campaigns:{t:'Donation Campaigns',c:['id','name','target','raised','status'],f:[['name','Campaign Name','text'],['description','Description','textarea'],['target','Target (RM)','number'],['raised','Collected (RM)','number'],['status','Status','select',['Active','Closed']]]},
  donations:{t:'Donations',c:['id','donor','amount','method','campaign_id','ref','date'],f:[['donor','Donor','text'],['amount','Amount (RM)','number'],['method','Method','select',["Touch 'n Go eWallet",'FPX – Maybank','FPX – Bank Islam','FPX – RHB']],['campaign_id','Campaign','select',CP],['ref','Reference','text']]},
  users:{t:'Staff / Users',c:['id','name','username','role'],f:[['name','Full Name','text'],['username','Username','text'],['password','Password','text'],['role','Role','select',['admin','staff','customer']]]}
};

const cell=(c,v)=>{
  if(c=='animal_id')return (DB.g('animals').find(a=>a.id==v)||{}).name||'-';
  if(c=='campaign_id')return (DB.g('campaigns').find(a=>a.id==v)||{}).name||'-';
  if(['amount','target','raised'].includes(c))return money(v);
  if(['allergies','conditions'].includes(c))return valOrNone(v);
  return v;
};
const bd=v=>/^(Available|Active|Approved|Rescued|Pending|Under Treatment|Under Review|Investigating|Adopted|Completed|Closed|Fostered|Rejected|Ongoing|Scheduled)$/.test(v)?`<span class="badge st-${v.replace(/ /g,'')}">${v}</span>`:esc(v);

function dash(role){
  const u=sess();if(!u||u.role!=role){location.href='login.html?denied=1';return}
  const keys=role=='customer'?[]:Object.keys(M).filter(k=>k!='users'||role=='admin');
  document.body.innerHTML=`<div class="d-flex"><aside class="sidebar" id="sb"><h4 class="text-white">${LOGO} PAWCARE</h4><small>${esc(u.name)} · ${role}</small><hr><a href="#home">${ic('speedometer2')} Overview &amp; Charts</a><a href="#monthly">${ic('calendar2-check')} Monthly Rescue &amp; Adopt</a>${keys.map(k=>`<a href="#${k}">${ic(IC[k])} ${M[k].t}</a>`).join('')}${role=='admin'?`<a href="#api">${ic('braces')} REST API &amp; Cloud SQL</a>`:''}<hr><a href="index.html">${ic('globe')} Public Site</a><a href="#" id="lo">${ic('box-arrow-right')} Logout</a></aside><main class="dmain"><button class="btn btn-pc d-lg-none mb-3 no-print" id="tg">${ic('list')} Menu</button><div class="print-h"><h3>PAWCARE</h3><div id="ph"></div></div><div id="v"></div></main></div><div class="modal fade" id="md"><div class="modal-dialog modal-lg modal-dialog-scrollable"><div class="modal-content" id="mc"></div></div></div>`;
  $('#tg').onclick=()=>$('#sb').classList.toggle('open');
  $('#lo').onclick=e=>{e.preventDefault();sessionStorage.removeItem('pc_user');location.href='login.html'};
  const md=()=>bootstrap.Modal.getOrCreateInstance($('#md'));
  const nots=()=>DB.g('notifs').filter(n=>n.to==u.username||n.to==role||(n.to=='staff'&&role!='customer')).reverse();

  function route(){
    $('#sb').classList.remove('open');
    const h=location.hash.slice(1)||'home';
    document.querySelectorAll('.sidebar a[href^="#"]').forEach(a=>a.classList.toggle('on',a.hash=='#'+h));
    if(h==='monthly')return monthlyView();
    if(h==='api'&&role==='admin')return apiView();
    if(!keys.includes(h))return role=='customer'?cust():over();
    mod(h);
  }

  function over(){
    const an=DB.g('animals'),cr=DB.g('care_records')||[];
    const cards=[
      ['heart','Total Animals',an.length],
      ['shield-check','Vaccinated',an.filter(a=>a.vaccinated==='Yes').length],
      ['clipboard2-pulse','Care Records',cr.length],
      ['file-earmark-text','Pending Apps',DB.g('apps').filter(a=>a.status=='Pending').length],
      ['cash-coin','Total Donations',money(DB.g('donations').reduce((t,d)=>t+d.amount,0))]
    ];
    $('#v').innerHTML=`<div class="d-flex justify-content-between align-items-center mb-2"><h2>Welcome, ${esc(u.name)}</h2><div class="d-flex gap-2 no-print"><a href="#monthly" class="btn btn-pc btn-sm">${ic('calendar2-check')} View Monthly List</a><button class="btn btn-outline-pc btn-sm" onclick="print()">Export Dashboard PDF</button></div></div>
    <div class="row g-3 my-2">${cards.map(c=>`<div class="col-6 col-xl"><div class="dc text-center"><div class="ico">${ic(c[0])}</div><h4>${c[2]}</h4><small>${c[1]}</small></div></div>`).join('')}</div>
    <div class="row g-4 mt-1">
      <div class="col-lg-7"><div class="dc"><h5>Monthly Rescues vs. Adoptions (2026)</h5><div class="chart-wrap"><canvas id="dashMonthlyChart"></canvas></div></div></div>
      <div class="col-lg-5"><div class="dc"><h5>Donations by Campaign (RM)</h5><div class="chart-wrap"><canvas id="dashDonChart"></canvas></div></div></div>
    </div>
    <div class="row g-4 mt-1">
      <div class="col-lg-6"><div class="dc"><h5>Upcoming / Ongoing Care Records</h5>${cr.slice(0,5).map(c=>{const a=an.find(x=>x.id==c.animal_id)||{};return `<div class="border-bottom py-2 small d-flex justify-content-between"><span><b>${esc(a.name)}</b>: ${esc(c.title)} (${esc(c.care_date)})</span>${bd(c.status)}</div>`}).join('')||'None'}</div></div>
      <div class="col-lg-6"><div class="dc"><h5>Recent Activities &amp; Alerts</h5>${nots().slice(0,5).map(n=>`<div class="border-bottom py-2 small">${ic('bell')} ${esc(n.msg)} <span class="text-muted">${n.date}</span></div>`).join('')||'None'}</div></div>
    </div>`;

    if(typeof Chart!=='undefined'){
      const st=getMonthlyStats(),cs=DB.g('campaigns')||[];
      new Chart($('#dashMonthlyChart'),{type:'line',data:{labels:st.labels,datasets:[{label:'Rescued',data:st.rescues,borderColor:'#315c48',backgroundColor:'rgba(49,92,72,.15)',fill:true,tension:.35},{label:'Adopted',data:st.adoptions,borderColor:'#d9803a',backgroundColor:'rgba(217,128,58,.15)',fill:true,tension:.35}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom'}},scales:{y:{beginAtZero:true}}}});
      new Chart($('#dashDonChart'),{type:'bar',data:{labels:cs.map(c=>c.name.replace(' Fund','')),datasets:[{label:'Collected (RM)',data:cs.map(c=>c.raised),backgroundColor:['#315c48','#d9803a','#9caf88'],borderRadius:6}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true}}}});
    }
  }

  function cust(){
    const ap=DB.g('apps').filter(a=>a.user==u.username),an=DB.g('animals'),cr=DB.g('care_records')||[];
    $('#v').innerHTML=`<h2>My Customer Dashboard</h2>
    <div class="dc mb-4"><h5>My Adoption Applications</h5><div class="table-responsive"><table class="table align-middle"><thead><tr><th>Animal</th><th>Health &amp; Vaccination</th><th>Applied Date</th><th>Status</th><th>Reason</th></tr></thead><tbody>${ap.map(a=>{const x=an.find(y=>y.id==a.animal_id)||{};return `<tr><td><a href="animal-details.html?id=${x.id}"><b>${esc(x.name)}</b></a> <small class="text-muted">(${esc(x.breed)})</small></td><td><small>Vac: ${esc(x.vaccinated||'No')} • Cond: ${esc(valOrNone(x.conditions))}</small></td><td>${a.date}</td><td>${bd(a.status)}</td><td>${esc(a.reason)}</td></tr>`}).join('')||'<tr><td colspan=5>No applications yet. <a href="adoption.html">Browse animals</a></td></tr>'}</tbody></table></div></div>
    <div class="dc mb-4"><div class="d-flex justify-content-between align-items-center mb-2"><h5 class="mb-0">${ic('clipboard2-pulse')} Animal Care &amp; Vaccination Records</h5><input id="custCareQ" class="form-control form-control-sm" style="width:220px" placeholder="Search animal or vaccine..."></div><div class="table-responsive"><table class="table align-middle"><thead><tr><th>Animal</th><th>Category</th><th>Title</th><th>Date</th><th>Next Due</th><th>Notes</th><th>Status</th></tr></thead><tbody id="custCareTb"></tbody></table></div></div>
    <div class="dc"><h5>Notifications</h5>${nots().map(n=>`<div class="border-bottom py-1 small">${ic('bell')} ${esc(n.msg)} <span class="text-muted">${n.date}</span></div>`).join('')||'None'}</div>`;
    const renderCustCare=()=>{
      const q=($('#custCareQ')?.value||'').toLowerCase();
      const rows=cr.filter(c=>{const a=an.find(x=>x.id==c.animal_id)||{};return ((a.name||'')+' '+c.title+' '+c.record_type+' '+c.notes).toLowerCase().includes(q)});
      $('#custCareTb').innerHTML=rows.map(c=>{const a=an.find(x=>x.id==c.animal_id)||{};return `<tr><td><a href="animal-details.html?id=${a.id}"><b>${esc(a.name)}</b></a></td><td>${esc(c.record_type)}</td><td>${esc(c.title)}</td><td>${esc(c.care_date)}</td><td>${esc(c.next_due||'-')}</td><td>${esc(c.notes)}</td><td>${bd(c.status)}</td></tr>`}).join('')||'<tr><td colspan="7">No records found.</td></tr>';
    };
    $('#custCareQ')?.addEventListener('input',renderCustCare);
    renderCustCare();
  }

  function monthlyView(){
    const st=getMonthlyStats();
    const an=DB.g('animals')||[];
    $('#v').innerHTML=`<div class="d-flex flex-wrap gap-2 justify-content-between align-items-center mb-3 toolbar">
      <div><h2 class="mb-0">Monthly Rescue &amp; Adoption Report</h2><small class="text-muted">Automatically updates whenever animals are rescued or adopted in any month</small></div>
      <div class="d-flex flex-wrap gap-2">
        <select id="mFilter" class="form-select" style="width:190px">
          <option value="ALL">All Months (${st.months.length})</option>
          ${st.months.map((m,i)=>`<option value="${m}">${st.labels[i]}</option>`).join('')}
        </select>
        <button class="btn btn-outline-pc" id="mPrint">${ic('printer')} Export PDF</button>
      </div>
    </div>

    <div class="dc mb-4">
      <h5 class="mb-3">Monthly Summary Breakdown</h5>
      <div class="table-responsive">
        <table class="table align-middle table-hover mb-0">
          <thead><tr><th>Month</th><th>Rescued Animals (Records)</th><th>Adopted Animals (Records)</th><th>Total Chart Rescue</th><th>Total Chart Adopted</th><th>Donations Collected</th></tr></thead>
          <tbody id="mSumTb"></tbody>
        </table>
      </div>
    </div>

    <div class="row g-4">
      <div class="col-lg-6">
        <div class="dc h-100">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <h5 class="mb-0 text-success">${ic('heart-pulse')} Rescued Animals List</h5>
            <span class="badge bg-success-subtle text-success border border-success-subtle" id="mResBadge">0</span>
          </div>
          <div class="table-responsive">
            <table class="table table-sm align-middle mb-0">
              <thead><tr><th>Name</th><th>Species / Breed</th><th>Rescue Date</th><th>Status</th></tr></thead>
              <tbody id="mResList"></tbody>
            </table>
          </div>
        </div>
      </div>
      <div class="col-lg-6">
        <div class="dc h-100">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <h5 class="mb-0" style="color:var(--orange)">${ic('house-check')} Adopted Animals List</h5>
            <span class="badge bg-warning-subtle text-warning-emphasis border border-warning-subtle" id="mAdpBadge">0</span>
          </div>
          <div class="table-responsive">
            <table class="table table-sm align-middle mb-0">
              <thead><tr><th>Name</th><th>Species / Breed</th><th>Adopted Date</th><th>Vaccinated</th></tr></thead>
              <tbody id="mAdpList"></tbody>
            </table>
          </div>
        </div>
      </div>
    </div>`;

    const renderMonthly=()=>{
      const sel=$('#mFilter').value;
      const idxs=st.months.map((_,i)=>i).filter(i=>sel==='ALL'||st.months[i]===sel);

      $('#mSumTb').innerHTML=idxs.map(i=>`<tr>
        <td><b>${st.labels[i]}</b></td>
        <td><span class="badge bg-success-subtle text-success">${st.actualRescues[i].length} animal(s)</span></td>
        <td><span class="badge bg-warning-subtle text-warning-emphasis">${st.actualAdoptions[i].length} animal(s)</span></td>
        <td>${st.rescues[i]}</td>
        <td>${st.adoptions[i]}</td>
        <td>${money(st.donations[i])}</td>
      </tr>`).join('')||'<tr><td colspan="6">No data for selected month.</td></tr>';

      const resAnimals=an.filter(a=>a.rescue_date&&(sel==='ALL'||a.rescue_date.startsWith(sel)))
        .sort((a,b)=>b.rescue_date.localeCompare(a.rescue_date));
      const adpAnimals=an.filter(a=>a.status==='Adopted'&&a.adopt_date&&(sel==='ALL'||a.adopt_date.startsWith(sel)))
        .sort((a,b)=>b.adopt_date.localeCompare(a.adopt_date));

      $('#mResBadge').textContent=resAnimals.length+' record(s)';
      $('#mAdpBadge').textContent=adpAnimals.length+' record(s)';

      $('#mResList').innerHTML=resAnimals.map(a=>`<tr>
        <td><a href="animal-details.html?id=${a.id}" class="fw-semibold text-decoration-none">${esc(a.name)}</a></td>
        <td>${esc(a.type)} <small class="text-muted">(${esc(a.breed)})</small></td>
        <td>${esc(a.rescue_date)}</td>
        <td>${bd(a.status)}</td>
      </tr>`).join('')||'<tr><td colspan="4" class="text-muted">No animal rescue records in this month.</td></tr>';

      $('#mAdpList').innerHTML=adpAnimals.map(a=>`<tr>
        <td><a href="animal-details.html?id=${a.id}" class="fw-semibold text-decoration-none">${esc(a.name)}</a></td>
        <td>${esc(a.type)} <small class="text-muted">(${esc(a.breed)})</small></td>
        <td>${esc(a.adopt_date)}</td>
        <td>${esc(a.vaccinated||'No')}</td>
      </tr>`).join('')||'<tr><td colspan="4" class="text-muted">No adoption records in this month.</td></tr>';
    };

    $('#mFilter').onchange=renderMonthly;
    $('#mPrint').onclick=()=>{$('#ph').textContent='Monthly Rescue & Adoption Report ('+($('#mFilter').value==='ALL'?'All Months':fmtMonth($('#mFilter').value))+') – '+new Date().toLocaleString();print()};
    renderMonthly();
  }

  function apiView(){
    const payload={
      status:'success',
      api_version:'v1',
      timestamp:new Date().toISOString(),
      summary:{
        total_animals:(DB.g('animals')||[]).length,
        care_records:(DB.g('care_records')||[]).length,
        total_donations:(DB.g('donations')||[]).reduce((s,d)=>s+d.amount,0)
      },
      animals:(DB.g('animals')||[]).slice(0,3),
      care_records:(DB.g('care_records')||[]).slice(0,3)
    };
    $('#v').innerHTML=`<h2>REST API &amp; Cloud Database Integration (IMS560)</h2>
    <div class="row g-4 mt-1">
      <div class="col-lg-6">
        <div class="dc h-100">
          <h5>RESTful JSON Endpoints</h5>
          <p class="small text-muted">Static &amp; PHP REST API endpoints ready for mobile/web integration:</p>
          <ul class="small">
            <li><code>GET /api/animals.php</code> – Retrieve all animals with vaccination &amp; medical metadata</li>
            <li><code>GET /api/care-records.php?animal_id=1</code> – Retrieve care &amp; vaccination logs</li>
            <li><code>GET /api/stats.php</code> – Monthly rescue, adoption &amp; donation analytics</li>
            <li><code>POST /api/rescue-reports.php</code> – Submit new public rescue report</li>
          </ul>
          <a href="api/pawcare-api.json" target="_blank" class="btn btn-sm btn-pc">Open Sample JSON Endpoint</a>
          <a href="database/pawcare_schema.sql" target="_blank" class="btn btn-sm btn-outline-pc ms-1">View Cloud MySQL Schema (.sql)</a>
        </div>
      </div>
      <div class="col-lg-6">
        <div class="dc h-100">
          <h5>Live JSON Payload Preview</h5>
          <pre class="api-box mb-0">${esc(JSON.stringify(payload,null,2))}</pre>
        </div>
      </div>
    </div>`;
  }

  function mod(k){
    const dbKey=k==='care'?'care_records':k;
    const m=M[k],st=[...new Set((DB.g(dbKey)||[]).map(r=>r.status).filter(Boolean))];
    $('#v').innerHTML=`<div class="d-flex flex-wrap gap-2 justify-content-between mb-3 toolbar"><h2>${m.t}</h2><div class="d-flex flex-wrap gap-2"><input id="q" class="form-control" style="width:200px" placeholder="Search…">${st.length?`<select id="sf" class="form-select" style="width:160px"><option value="">All status</option>${st.map(s=>`<option>${s}</option>`).join('')}</select>`:''}<input id="df" type="date" class="form-control" style="width:160px" title="Date"><button class="btn btn-pc" id="ad">+ Add</button><button class="btn btn-outline-pc" id="ex">Export PDF</button></div></div><div class="dc"><div class="table-responsive"><table class="table align-middle"><thead><tr>${m.c.map(c=>`<th>${c.replace('_id','').replace('_',' ')}</th>`).join('')}<th class="col-act">Actions</th></tr></thead><tbody id="tb"></tbody></table></div></div>`;

    const tb=()=>{
      const q=$('#q').value.toLowerCase(),s=$('#sf')?$('#sf').value:'',d=$('#df').value;
      const rows=(DB.g(dbKey)||[]).filter(r=>(JSON.stringify(Object.values(r))+m.c.map(c=>cell(c,r[c])).join(' ')).toLowerCase().includes(q)&&(!s||r.status==s)&&(!d||r.date==d||r.care_date==d||r.rescue_date==d));
      $('#tb').innerHTML=rows.map(r=>`<tr>${m.c.map(c=>`<td>${c=='status'?bd(r[c]):esc(cell(c,r[c]))}</td>`).join('')}<td class="col-act text-nowrap"><button class="btn btn-sm btn-light" data-a="v" data-i="${r.id}">View</button> <button class="btn btn-sm btn-light" data-a="e" data-i="${r.id}">Edit</button> <button class="btn btn-sm btn-outline-danger" data-a="d" data-i="${r.id}">Delete</button></td></tr>`).join('')||`<tr><td colspan="${m.c.length+1}">No records.</td></tr>`;
    };
    tb();
    ['q','sf','df'].forEach(i=>$('#'+i)&&$('#'+i).addEventListener('input',tb));
    $('#ex').onclick=()=>{$('#ph').textContent=m.t+' – Exported '+new Date().toLocaleString();print()};

    const form=r=>{
      const ro=r&&r._ro;
      let uploadedImgData=r&&r.img?r.img:'';
      $('#mc').innerHTML=`<form id="mf" novalidate><div class="modal-header"><h5>${ro?'View':r&&r.id?'Edit':'Add'} ${m.t}</h5><button type="button" class="btn-close" data-bs-dismiss="modal"></button></div><div class="modal-body row g-3">${m.f.map(([n,l,t,o,opt])=>{
        const v=r?r[n]??'':'',rq=(t!='textarea'&&t!='file'&&!opt)?'required':'',dis=ro?'disabled':'';
        if(t==='file'){
          const prevSrc=v||(r&&r.name?'assets/img/'+slug(r.name)+'.jpg':'');
          return `<div class="col-md-12"><label class="form-label fw-semibold">${l}</label><input id="imgFileInp" type="file" accept="image/*" class="form-control" ${dis}><div class="small text-muted mt-1">Select an image file (JPG/PNG/WebP) from your device.</div>${prevSrc?`<img id="imgPrev" src="${esc(prevSrc)}" class="img-prev" onerror="this.style.display='none'">`:'<img id="imgPrev" class="img-prev d-none">'}</div>`;
        }
        return `<div class="col-md-${t=='textarea'?12:6}"><label class="form-label fw-semibold">${l}</label>${t=='select'?`<select name="${n}" class="form-select" ${dis}>${(typeof o=='function'?o():o).map(x=>{const a=Array.isArray(x)?x:[x,x];return `<option value="${esc(a[0])}" ${a[0]==v?'selected':''}>${esc(a[1])}</option>`}).join('')}</select>`:t=='textarea'?`<textarea name="${n}" rows="3" class="form-control" placeholder="Enter ${l.toLowerCase()}..." ${dis}>${esc(v)}</textarea>`:`<input name="${n}" type="${t}" class="form-control" value="${esc(v)}" ${t=='number'?'min="0" max="50000"':''} ${rq} ${dis}>`}</div>`;
      }).join('')}</div><div class="modal-footer"><button type="button" class="btn btn-light" data-bs-dismiss="modal">Close</button>${ro?'':'<button class="btn btn-pc">Save Record</button>'}</div></form>`;
      md().show();

      const fileInp=$('#imgFileInp');
      if(fileInp){
        fileInp.onchange=ev=>{
          const f=ev.target.files[0];
          if(!f)return;
          const reader=new FileReader();
          reader.onload=()=>{
            uploadedImgData=reader.result;
            const prev=$('#imgPrev');
            if(prev){prev.src=uploadedImgData;prev.classList.remove('d-none');prev.style.display='inline-block';}
          };
          reader.readAsDataURL(f);
        };
      }

      if(!ro)$('#mf').onsubmit=e=>{
        e.preventDefault();
        const f=e.target;
        if(!f.checkValidity()){f.classList.add('was-validated');return}
        const d=Object.fromEntries(new FormData(f));
        ['animal_id','campaign_id','target','raised','amount'].forEach(x=>{if(x in d)d[x]=+d[x]});
        if(k==='animals'){
          d.img=uploadedImgData;
          d.allergies=valOrNone(d.allergies);
          d.conditions=valOrNone(d.conditions);
          if(!d.rescue_date)d.rescue_date=today();
          if(d.status==='Adopted'&&!d.adopt_date)d.adopt_date=today();
        }
        const all=DB.g(dbKey)||[];
        if(k=='users'&&all.some(x=>x.username==d.username&&x.id!=(r&&r.id))){alert('Username already exists.');return}
        if(r&&r.id){
          const i=all.findIndex(x=>x.id==r.id);
          if(k=='apps'&&all[i].status!=d.status)notify(all[i].user,'Your adoption application status is now: '+d.status+'.');
          all[i]={...all[i],...d};
        }else{
          const n={id:nid(all),...d};
          if(m.c.includes('date'))n.date=today();
          if(k=='apps')n.user=u.username;
          all.push(n);
        }
        DB.s(dbKey,all);
        md().hide();
        tb();
      };
    };

    $('#ad').onclick=()=>form(null);
    $('#tb').onclick=e=>{
      const b=e.target.closest('button');if(!b)return;
      const r=(DB.g(dbKey)||[]).find(x=>x.id==b.dataset.i);
      if(b.dataset.a=='v')form({...r,_ro:1});
      if(b.dataset.a=='e')form(r);
      if(b.dataset.a=='d'){
        if(k=='users'&&r.username==u.username)return alert('You cannot delete your own account.');
        if(confirm('Delete this record permanently?')){DB.s(dbKey,(DB.g(dbKey)||[]).filter(x=>x.id!=r.id));tb()}
      }
    };
  }

  addEventListener('hashchange',route);
  route();
}

document.addEventListener('DOMContentLoaded',()=>{
  const pg=document.body.dataset.page;
  if(pg.endsWith('-dash'))return dash(pg.split('-')[0]);
  chrome();
  $('#app').innerHTML=P[pg]();
  bindPublic(pg);
});
