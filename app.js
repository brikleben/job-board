"use strict";
const CATEGORIES=["IT 資訊科技","Banking / Finance 銀行金融","Admin 行政","Sales 銷售","Marketing 市場推廣","Accounting 會計","Engineering 工程","Customer Service 客戶服務"];
const LOCATIONS=["Central 中環","Admiralty 金鐘","Tsim Sha Tsui 尖沙咀","Kwun Tong 觀塘","Tiu Keng Leng 調景嶺","Sha Tin 沙田","Tsuen Wan 荃灣","Kwai Chung 葵涌","Tai Po 大埔","Remote 遙距工作"];
const SEED=[
{id:1,title:"Senior Software Engineer 高級軟件工程師",company:"TechHub Asia Limited",category:CATEGORIES[0],location:LOCATIONS[3],type:"Full-time 全職",salaryMin:45000,salaryMax:65000,posted:"2026-12-01",description:"負責開發及維護雲端 SaaS 平台，參與系統設計、Code Review 及 CI/CD 流程，與產品團隊緊密合作。",requirements:"大學學位，5年或以上經驗，熟悉 JavaScript/TypeScript、React、Node.js 及 AWS；良好英文及廣東話。"},
{id:2,title:"IT Support Officer 資訊科技支援主任",company:"Global Logistics (HK) Ltd",category:CATEGORIES[0],location:LOCATIONS[7],type:"Full-time 全職",salaryMin:20000,salaryMax:26000,posted:"2026-11-30",description:"為內部用戶提供桌面支援、網絡及電郵系統故障排查，協助新同事入職 IT 設定。",requirements:"文憑或以上，1-2年 IT 支援經驗，熟悉 Windows、Microsoft 365；持有 CompTIA A+ 優先。"},
{id:3,title:"Relationship Manager 客戶關係經理 (Banking)",company:"Harbour Bank 富港銀行",category:CATEGORIES[1],location:LOCATIONS[0],type:"Full-time 全職",salaryMin:38000,salaryMax:55000,posted:"2026-12-02",description:"管理中小企客戶組合，提供貸款、貿易融資及財資產品建議，達成業務目標。",requirements:"學位，3年銀行客戶關係經驗，持有 HKSI / IIQE 牌照，熟悉中小企信貸評估。"},
{id:4,title:"Bank Teller 銀行櫃員",company:"Harbour Bank 富港銀行",category:CATEGORIES[1],location:LOCATIONS[2],type:"Full-time 全職",salaryMin:17000,salaryMax:21000,posted:"2026-11-28",description:"處理分行日常櫃檯交易、現金及支票，解答客戶查詢並推廣基本銀行產品。",requirements:"中學畢業或以上，良好客戶服務態度，細心可靠；有銀行經驗優先，歡迎應屆畢業生。"},
{id:5,title:"Administrative Assistant 行政助理",company:"Bright Education Group",category:CATEGORIES[2],location:LOCATIONS[5],type:"Full-time 全職",salaryMin:16000,salaryMax:19000,posted:"2026-12-01",description:"處理一般行政、文件歸檔、會議安排及辦公室物資採購，支援人事部日常運作。",requirements:"文憑，熟悉 MS Office，中英文打字每分鐘 30 字或以上，工作有條理。"},
{id:6,title:"Executive Secretary 高級秘書",company:"Lee & Partners Solicitors",category:CATEGORIES[2],location:LOCATIONS[1],type:"Contract 合約",salaryMin:28000,salaryMax:36000,posted:"2026-11-27",description:"為合夥人提供秘書支援，管理日程、草擬信函、安排出差及客戶會議。",requirements:"5年秘書經驗，法律界優先；英文流利，熟悉法律文件格式，高度保密意識。"},
{id:7,title:"Sales Executive 銷售主任",company:"Sunrise FMCG Limited",category:CATEGORIES[3],location:LOCATIONS[6],type:"Full-time 全職",salaryMin:18000,salaryMax:30000,posted:"2026-12-02",description:"開發零售及批發客戶，推廣快速消費品，達成月度銷售目標，底薪加佣金。",requirements:"中學或以上，1年銷售經驗，持有車牌優先，主動積極、善於溝通。"},
{id:8,title:"Key Account Manager 大客戶經理",company:"Pacific Telecom Solutions",category:CATEGORIES[3],location:LOCATIONS[3],type:"Full-time 全職",salaryMin:40000,salaryMax:60000,posted:"2026-11-29",description:"管理企業電訊客戶，制定銷售策略，統籌投標及方案建議書。",requirements:"學位，4年 B2B 銷售經驗，電訊／IT 行業背景優先，英文簡報能力強。"},
{id:9,title:"Digital Marketing Executive 數碼推廣主任",company:"Creative Media HK",category:CATEGORIES[4],location:LOCATIONS[2],type:"Full-time 全職",salaryMin:22000,salaryMax:30000,posted:"2026-12-01",description:"策劃及執行社交媒體、SEM/SEO 及電郵推廣活動，分析廣告成效並撰寫報告。",requirements:"學位，2年數碼推廣經驗，熟悉 Meta Ads、Google Ads 及 GA4；具創意及數據觸覺。"},
{id:10,title:"Marketing Assistant 市場推廣助理 (Part-time)",company:"Lifestyle Retail Group",category:CATEGORIES[4],location:LOCATIONS[8],type:"Part-time 兼職",salaryMin:9000,salaryMax:12000,posted:"2026-11-26",description:"協助籌辦推廣活動、更新社交平台內容及處理市場部行政工作，每週 3-4 天。",requirements:"大專學生或畢業生均可，熟悉 Canva / 基本設計軟件，責任心強。"},
{id:11,title:"Accountant 會計主任",company:"Wong & Co. CPA",category:CATEGORIES[5],location:LOCATIONS[0],type:"Full-time 全職",salaryMin:26000,salaryMax:34000,posted:"2026-11-30",description:"處理全盤會計、月結、審計排程及稅務申報，督導初級會計員。",requirements:"會計學位或 HKICPA 學生會員，3年經驗，熟悉 MYOB / Xero 及香港稅務。"},
{id:12,title:"Accounts Clerk 會計文員",company:"Golden Harvest Trading Co.",category:CATEGORIES[5],location:LOCATIONS[4],type:"Full-time 全職",salaryMin:15500,salaryMax:18000,posted:"2026-12-02",description:"處理應收應付賬、發票輸入、銀行對賬及一般會計文書工作。公司近調景嶺站。",requirements:"LCCI 中級或以上，1年會計文員經驗，細心、熟悉 Excel。"},
{id:13,title:"Civil Engineer 土木工程師",company:"BuildWell Construction Ltd",category:CATEGORIES[6],location:LOCATIONS[5],type:"Full-time 全職",salaryMin:42000,salaryMax:58000,posted:"2026-11-28",description:"監督地盤工程進度、質量及安全，協調承建商及顧問，處理工程文件。",requirements:"土木工程學位，HKIE 會員資格，4年地盤經驗，熟悉香港建築條例。"},
{id:14,title:"Electrical Technician 電機技工",company:"City Property Management",category:CATEGORIES[6],location:LOCATIONS[8],type:"Contract 合約",salaryMin:21000,salaryMax:25000,posted:"2026-11-25",description:"負責物業電機系統維修保養、緊急搶修及定期巡查。",requirements:"持有電工 A 牌，3年維修經驗，能獨立工作，需輪班。"},
{id:15,title:"Customer Service Officer 客戶服務主任",company:"Pacific Telecom Solutions",category:CATEGORIES[7],location:LOCATIONS[3],type:"Full-time 全職",salaryMin:17500,salaryMax:22000,posted:"2026-12-01",description:"透過電話、電郵及即時通訊處理客戶查詢及投訴，跟進服務訂單。",requirements:"中學或以上，良好廣東話、普通話及基本英文，具耐性及解難能力；歡迎應屆畢業生。"},
{id:16,title:"Call Centre Agent 熱線中心職員 (Part-time)",company:"HealthCare Plus Insurance",category:CATEGORIES[7],location:LOCATIONS[6],type:"Part-time 兼職",salaryMin:8500,salaryMax:11000,posted:"2026-11-27",description:"接聽保險客戶熱線，解答保單查詢及安排預約，彈性更期適合學生及家庭主婦。",requirements:"中學畢業，口齒清晰，基本電腦操作；有熱線經驗優先。"},
{id:17,title:"Data Analyst 數據分析師",company:"FinTech Innovations HK",category:CATEGORIES[0],location:LOCATIONS[9],type:"Full-time 全職",salaryMin:35000,salaryMax:50000,posted:"2026-12-02",description:"遙距工作：分析用戶及交易數據，建立儀表板及報告，支援產品及風險決策。",requirements:"學位，2年數據分析經驗，精通 SQL、Python 及 Tableau / Power BI。"},
{id:18,title:"Finance Manager 財務經理",company:"Asia Retail Holdings",category:CATEGORIES[1],location:LOCATIONS[1],type:"Full-time 全職",salaryMin:55000,salaryMax:75000,posted:"2026-11-29",description:"統籌集團財務報告、預算及現金流管理，領導 4 人財務團隊，向 CFO 匯報。",requirements:"會計／財務學位及 CPA 資格，7年經驗（零售業優先），熟悉上市合規要求。"}
];
const $=id=>document.getElementById(id);
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
let customJobs=store.get("jb_custom_jobs",[]), saved=store.get("jb_saved",[]), currentJob=null, activeCategory="";
function allJobs(){return [...customJobs,...SEED]}
function fmt(n){return "HK$"+n.toLocaleString("en-HK")}
function salaryText(j){return j.salaryMax&&j.salaryMax>j.salaryMin?fmt(j.salaryMin)+" – "+fmt(j.salaryMax)+" /月":fmt(j.salaryMin)+" /月"}
function daysAgo(d){const diff=Math.floor((Date.now()-new Date(d))/864e5);return diff<=0?"今日":diff===1?"1日前":diff+"日前"}
function fillSelect(el,items){items.forEach(v=>{const o=document.createElement("option");o.textContent=v;o.value=v;el.appendChild(o)})}
function renderChips(){
  const wrap=$("categoryChips");wrap.innerHTML="";
  ["全部",...CATEGORIES].forEach(c=>{
    const b=document.createElement("button");b.type="button";b.className="chip"+((c==="全部"&&!activeCategory)||c===activeCategory?" active":"");b.textContent=c;
    b.onclick=()=>{activeCategory=c==="全部"?"":c;$("filterCategory").value=activeCategory;renderChips();render()};wrap.appendChild(b);
  });
}
function getFiltered(){
  const kw=$("keyword").value.trim().toLowerCase(), cat=$("filterCategory").value, loc=$("filterLocation").value||$("searchLocation").value, type=$("filterType").value, min=+($("filterSalary").value||0), onlySaved=$("onlySaved").checked;
  let list=allJobs().filter(j=>
    (!kw||(j.title+" "+j.company+" "+j.description).toLowerCase().includes(kw))&&
    (!cat||j.category===cat)&&(!loc||j.location===loc)&&(!type||j.type===type)&&
    (j.salaryMax||j.salaryMin)>=min&&(!onlySaved||saved.includes(j.id))
  );
  const s=$("sortBy").value;
  if(s==="salary-desc")list.sort((a,b)=>b.salaryMax-a.salaryMax);else if(s==="salary-asc")list.sort((a,b)=>a.salaryMin-b.salaryMin);else list.sort((a,b)=>new Date(b.posted)-new Date(a.posted));
  return list;
}
function render(){
  const list=getFiltered(),wrap=$("jobList");wrap.innerHTML="";
  $("resultCount").textContent="共 "+list.length+" 份職位";$("emptyState").hidden=list.length>0;
  $("savedCount").textContent=saved.length;
  list.forEach(j=>{
    const card=document.createElement("article");card.className="job-card";
    card.innerHTML=`<h3></h3><div class="company"></div><div class="meta"><span>📍 </span><span></span><span>🕐 </span><span class="salary"></span><span>📅 </span></div><p class="desc"></p><div class="card-actions"><button class="save-btn ${saved.includes(j.id)?"saved":""}">${saved.includes(j.id)?"★ 已儲存":"☆ 儲存職位"}</button><button class="save-btn">查看詳情 →</button></div>`;
    card.querySelector("h3").textContent=j.title;card.querySelector(".company").textContent=j.company;
    const m=card.querySelectorAll(".meta span");m[0].textContent="📍 "+j.location;m[1].textContent=j.type;m[2].textContent="🕐 "+daysAgo(j.posted);card.querySelector(".salary").textContent=salaryText(j);m[4].textContent=j.category;
    card.querySelector(".desc").textContent=j.description.slice(0,110)+"…";
    card.querySelectorAll(".save-btn")[0].onclick=e=>{e.stopPropagation();toggleSave(j.id)};
    card.onclick=()=>openJob(j);wrap.appendChild(card);
  });
}
function toggleSave(id){saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];store.set("jb_saved",saved);render()}
function openJob(j){
  currentJob=j;$("applySuccess").hidden=true;$("applyForm").reset();
  $("modalContent").innerHTML=`<h2></h2><div class="company"></div><div class="meta"><span></span><span></span><span class="salary"></span><span></span></div><h4>職位描述</h4><p></p><h4>入職要求</h4><p></p>`;
  const c=$("modalContent");c.querySelector("h2").textContent=j.title;c.querySelector(".company").textContent=j.company;
  const spans=c.querySelectorAll(".meta span");spans[0].textContent="📍 "+j.location;spans[1].textContent=j.type+" · "+j.category;spans[2].textContent=salaryText(j);spans[3].textContent="刊登："+j.posted;
  c.querySelectorAll("p")[0].textContent=j.description;c.querySelectorAll("p")[1].textContent=j.requirements;
  $("jobModal").hidden=false;
}
function init(){
  fillSelect($("searchLocation"),LOCATIONS);fillSelect($("filterLocation"),LOCATIONS);fillSelect($("filterCategory"),CATEGORIES);fillSelect($("postCategory"),CATEGORIES);fillSelect($("postLocation"),LOCATIONS);
  renderChips();render();
  ["filterCategory","filterLocation","filterType","filterSalary","sortBy","onlySaved"].forEach(id=>$(id).addEventListener("change",render));
  $("keyword").addEventListener("input",render);
  $("searchForm").addEventListener("submit",e=>{e.preventDefault();render();document.getElementById("jobs").scrollIntoView({behavior:"smooth"})});
  $("clearFilters").onclick=()=>{["keyword"].forEach(id=>$(id).value="");$("filterCategory").value="";$("filterLocation").value="";$("searchLocation").value="";$("filterType").value="";$("filterSalary").value="0";$("onlySaved").checked=false;activeCategory="";renderChips();render()};
  $("modalClose").onclick=()=>$("jobModal").hidden=true;$("jobModal").addEventListener("click",e=>{if(e.target.id==="jobModal")$("jobModal").hidden=true});
  $("navPostBtn").onclick=()=>document.getElementById("post").scrollIntoView({behavior:"smooth"});
  $("navSaved").onclick=e=>{e.preventDefault();$("onlySaved").checked=true;render();document.getElementById("jobs").scrollIntoView({behavior:"smooth"})};
  $("applyForm").addEventListener("submit",e=>{
    e.preventDefault();const fd=new FormData(e.target);const apps=store.get("jb_applications",[]);
    apps.push({jobId:currentJob?.id,jobTitle:currentJob?.title,name:fd.get("name"),email:fd.get("email"),phone:fd.get("phone"),cover:fd.get("cover"),at:new Date().toISOString()});
    store.set("jb_applications",apps);$("applySuccess").hidden=false;
  });
  $("postForm").addEventListener("submit",e=>{
    e.preventDefault();const fd=new FormData(e.target);
    customJobs.unshift({id:Date.now(),title:fd.get("title"),company:fd.get("company"),category:fd.get("category"),location:fd.get("location"),type:fd.get("type"),salaryMin:+fd.get("salaryMin"),salaryMax:+fd.get("salaryMax")||+fd.get("salaryMin"),posted:new Date().toISOString().slice(0,10),description:fd.get("description"),requirements:fd.get("requirements")});
    store.set("jb_custom_jobs",customJobs);e.target.reset();$("postSuccess").hidden=false;render();document.getElementById("jobs").scrollIntoView({behavior:"smooth"});
  });
}
document.addEventListener("DOMContentLoaded",init);
