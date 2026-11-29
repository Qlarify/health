document.documentElement.classList.add('js');
var pageMeta={
  home:{title:'Healthcare Marketing Agency India | Qlarify Health',desc:'India\'s specialist hospital marketing agency. We build video systems, SEO strategies, and paid media campaigns that turn patient intent into measurable OPD growth and enquiry volume.'},
  video:{title:'Video as Infrastructure for Hospitals | Qlarify Health',desc:'Structured healthcare video production mapped to the patient decision journey. From symptom explainers to 3D animations — build trust and drive measurably higher appointment conversions.'},
  seo:{title:'Hospital SEO & Medical Content Strategy | Qlarify Health',desc:'Rank on Google for the condition, symptom, and specialist searches your patients actually make. SEO and content marketing built exclusively for hospitals across India.'},
  paid:{title:'Hospital Paid Media & Performance Ads | Qlarify Health',desc:'Google Ads and Meta campaigns engineered for patient enquiries, not vanity metrics. Every rupee tracked from ad click to confirmed OPD appointment across your hospital network.'},
  social:{title:'Social Media Marketing for Hospitals | Qlarify Health',desc:'Platform strategy that positions your specialists as trusted voices and builds patient familiarity on Instagram, Facebook, and LinkedIn — driving brand recall and referral growth.'},
  email:{title:'Hospital Email & WhatsApp Campaigns | Qlarify Health',desc:'Reactivate your existing patient database with structured email and WhatsApp campaigns. Appointment reminders, health tips, and follow-ups that drive repeat visits at significantly lower cost.'},
  opd:{title:'OPD Growth Marketing for Hospitals | Qlarify Health',desc:'End-to-end OPD growth combining digital marketing, call centre training, and front desk alignment. Built for single-location hospitals and multi-specialty clinics across India.'},
  campaigns:{title:'Marketing Campaign Planning & Execution for Hospitals | Qlarify Health',desc:'Full-cycle hospital campaign planning and execution — specialty launches, seasonal demand campaigns, and awareness drives planned, executed, and measured as one accountable system.'},
  about:{title:'About Qlarify Health — Our Story & Team',desc:'Built from inside India\'s leading hospital systems. Meet the healthcare marketing team that has produced 10,000+ medical videos and grown OPD footfall for top hospital brands.'},
  contact:{title:'Schedule a Call | Qlarify Health',desc:'Let\'s talk about your hospital\'s marketing challenges. Book a free 30-minute call with our healthcare marketing specialists — no obligations, just clarity.'},
  privacy:{title:'Privacy Policy | Qlarify Health',desc:'How Qlarify Health collects, uses, and protects your personal information. Read our full privacy policy covering data handling, cookies, and third-party services.'},
  terms:{title:'Terms & Conditions | Qlarify Health',desc:'Terms and conditions governing your use of the Qlarify Health website. Covers intellectual property, limitations of liability, and acceptable use policies.'},
  blog:{title:'Hospital Marketing Insights & Guides | Qlarify Health',desc:'Expert strategies for hospital marketing — SEO, video systems, paid media, OPD growth, and patient acquisition. Actionable guides written by healthcare marketing specialists.'},
  'blog-hospital-marketing':{title:'What is Hospital Marketing? Complete Guide | Qlarify',desc:'Hospital marketing explained — why clinical sensitivity, patient psychology, and systems thinking matter more than ad spend. A comprehensive guide for healthcare leaders in India.'},
  'blog-opd-footfall':{title:'How to Increase OPD Footfall: 10 Strategies | Qlarify',desc:'10 proven strategies to increase OPD footfall — covering hospital SEO, Google Ads, video marketing, call centre training, and structured patient retention campaigns.'},
  'blog-video-marketing':{title:'Video Marketing for Hospitals: Why It Works | Qlarify',desc:'Why structured video systems outperform random content in healthcare. Map video to the patient decision journey and drive measurably higher appointment conversions for your hospital.'},
  'blog-hospital-seo':{title:'Hospital SEO: The Ultimate Guide for 2026 | Qlarify',desc:'How to rank your hospital on Google for searches that actually bring patients. Covers keyword strategy, technical SEO, content planning, and measurement for healthcare organisations.'},
  'blog-healthcare-agency':{title:'Healthcare Agency vs General Agency | Qlarify Health',desc:'Why generic marketing agencies fail at hospital marketing. Learn what to look for in a specialised healthcare partner — from clinical sensitivity to patient journey mapping.'},
  'blog-social-media-hospitals':{title:'Social Media Strategy for Hospitals | Qlarify Health',desc:'A practical social media framework for hospitals — what to post on each platform, how to feature specialists, and how to measure engagement that drives patient appointments.'},
  'blog-vs-generic-agencies':{title:'Qlarify vs Generic Agencies: Hospital CMO Framework',desc:'A decision framework for hospital CMOs choosing between specialist healthcare agencies and generic marketing agencies. Compliance, journey mapping, and ROI compared.'},
  'blog-in-house-vs-agency':{title:'In-House vs Healthcare Agency for Hospital Marketing',desc:'When to hire in-house marketing vs partner with a healthcare agency. A framework for Indian hospital leaders weighing cost, speed, expertise, and accountability.'},
  'blog-hospital-video-production-india':{title:'Hospital Video Production in India: Strategic Guide | Qlarify',desc:'How hospitals in India should approach video production — vendor-led vs strategy-led, the five asset categories that compound enquiries, and how to choose the right production partner.'},
  'blog-hospital-content-marketing':{title:'Hospital Content Marketing Strategy: Why Your Videos Miss Patients | Qlarify',desc:'We audited nearly 9,000 hospital YouTube videos. Fewer than one in five answered a real patient question. Here\'s what that misalignment is costing your growth.'},
  'blog-patient-decision-videos':{title:'Patient Decision Support Videos: What They Are & Why Hospitals Need Them | Qlarify',desc:'Patient education videos reduce readmissions, raise HCAHPS scores, and improve treatment adherence. What decision support videos are, how they work, and how to deploy them inside a hospital workflow.'},
  'blog-hospital-video-appointments':{title:'How Video Marketing Helps Hospitals Increase Appointments | Qlarify',desc:'The video types that drive the most hospital appointments, where to distribute them, and how to measure results that show up in your OPD numbers — not just your view count.'},
  'blog-why-hospital-videos-dont-convert':{title:'Why Hospital Marketing Videos Don\'t Convert: And How to Fix It | Qlarify',desc:'Most hospital videos get views but not appointments. Six reasons hospital video marketing underperforms — and how a video-as-infrastructure approach turns it into a patient acquisition engine.'},
  glossary:{title:'Hospital Marketing Glossary | Qlarify Health',desc:'Definitions for the terms hospital marketing teams encounter — OPD footfall, hospital SEO, patient acquisition cost, video as infrastructure, and 20+ more.'},
  audit:{title:'Free Hospital Video ROI Audit | Qlarify Health',desc:'Book a free 30-minute Hospital Video ROI Audit. We map your patient acquisition system, identify the highest-leverage gap, and give you a specific recommendation — no pitch, no obligation.'},
  bengaluru:{title:'Hospital Marketing Agency in Bengaluru | Qlarify Health',desc:'Bengaluru\'s hospital-only marketing agency. SEO, YouTube, paid media and WhatsApp for multi-specialty hospitals — accountable to cost per confirmed OPD appointment.'},
  mumbai:{title:'Hospital Marketing Agency in Mumbai | Qlarify Health',desc:'Hospital-only marketing for Mumbai\'s competitive private healthcare market. OPD-accountable strategy across YouTube, SEO, paid and WhatsApp — built for Mumbai\'s multi-lingual patient base.'},
  'delhi-ncr':{title:'Hospital Marketing Agency in Delhi NCR | Qlarify Health',desc:'Hospital-only marketing for Delhi NCR\'s high-competition private healthcare market. OPD-accountable strategy for Delhi, Gurgaon, Noida and Faridabad hospitals.'},
  specialties:{title:'Specialty Hospital Marketing | Qlarify Health',desc:'Specialty-specific hospital marketing in India — IVF, cardiology, oncology. Each patient journey is different. Each marketing strategy should be too.'},
  'specialties-ivf':{title:'IVF & Fertility Marketing for Hospitals | Qlarify Health',desc:'IVF and fertility clinic marketing in India — patient journey content, YouTube explainers, paid media for IVF intent, and WhatsApp nurture for multi-cycle patients.'},
  'specialties-cardiology':{title:'Cardiology Marketing for Hospitals | Qlarify Health',desc:'Cardiology service line marketing for Indian hospitals — YouTube explainers, cardiac SEO, paid media, and specialist positioning for cardiologists and cardiac surgeons.'},
  'specialties-oncology':{title:'Oncology Marketing for Hospitals | Qlarify Health',desc:'Oncology and cancer centre marketing for Indian hospitals — ethical patient acquisition, second-opinion positioning, NABH trust signals, and survivorship retention.'},
  'insights-what-to-look-for-in-a-hospital-marketing-agency':{title:'What to Look for in a Hospital Marketing Agency | Qlarify',desc:'Seven criteria for evaluating a hospital marketing agency — plus the red flags that separate healthcare-specialist firms from generalists who\'ll learn on your budget.'},
  'insights-hospital-marketing-metrics-kpis-cmo':{title:'12 Hospital Marketing KPIs Every CMO Should Track | Qlarify',desc:'The 12 hospital marketing metrics that connect spend to OPD outcomes — with benchmarks, how to measure each, and the single KPI that matters most.'},
  'insights-cardiology-service-line-marketing-hospitals':{title:'Cardiology Service Line Marketing Playbook | Qlarify',desc:'How to grow cardiac OPD volume in India — patient journey mapping, channel strategy, TAVR and cath lab positioning, and the metrics that matter for cardiology marketing.'},
  'insights-hospital-orthopedics-marketing-joint-replacement':{title:'Hospital Orthopedics Marketing & Joint Replacement | Qlarify',desc:'How to grow orthopaedic OPD volume in India — competing with standalone clinics, positioning robotic surgery, and building a campaign structure around joint replacement intent.'},
  'insights-hospital-oncology-marketing':{title:'Hospital Oncology Marketing | Qlarify',desc:'How Indian cancer centres grow patient volume without exploiting fear — awareness channels, referral networks, NABH positioning, and survivorship retention.'},
  'insights-how-to-market-a-hospital-2026':{title:'How to Market a Hospital in 2026 | Qlarify',desc:'The complete hospital marketing framework for 2026 — channel mix, service line strategy, budget allocation, and a 10-step checklist for Indian hospital CMOs.'},
  'insights-hospital-reputation-management-online':{title:'Hospital Reputation Management | Qlarify',desc:'How Indian hospitals manage online reputation — Google reviews strategy, responding to negative feedback, NABH star ratings, and the monitoring stack that keeps you ahead.'},
  'insights-hospital-digital-marketing-strategy-2026':{title:'Hospital Digital Marketing Strategy: The 2026 Playbook | Qlarify',desc:'The comprehensive hospital digital marketing strategy for 2026 — channel mix, paid media, SEO, patient CRM, analytics, budget benchmarks, and what AI search changes for hospitals.'},
  'insights-hospital-patient-experience-marketing':{title:'Hospital Patient Experience Marketing | Qlarify',desc:'How Indian hospitals turn patient satisfaction into a marketing asset — Google reviews, NPS to advocacy pipelines, word-of-mouth amplification, and loyalty loops that compound.'},
  'insights-best-hospital-marketing-agencies-india-2026':{title:'Best Hospital Marketing Agencies in India 2026 | Qlarify',desc:'A pragmatic guide for hospital CMOs evaluating marketing agencies in India in 2026 — the shortlist criteria, who meets them, what disqualifies an agency, and the three questions to ask in the first call.'},
  'insights-neurosciences-hospital-marketing-india':{title:'Neurosciences Hospital Marketing | Qlarify',desc:'How to grow neurology and neurosurgery OPD volume in Indian hospitals — referral networks, headache and stroke awareness content, robotic neurosurgery positioning, and the metrics that matter.'},
  'insights-gastroenterology-hospital-marketing-india':{title:'Gastroenterology Service Line Marketing | Qlarify',desc:'How to grow GI and hepatology OPD volume in India — colonoscopy screening campaigns, liver disease awareness, bariatric positioning, and the channel mix for a competitive GI market.'},
  'insights-womens-health-hospital-marketing-india':{title:"Women's Health & Gynaecology Marketing | Qlarify",desc:"How to grow OBG and women's health OPD volume in India — maternity packages, gynae-oncology, screening campaigns, and community-trust marketing that converts."},
  'insights-paediatrics-hospital-marketing-india':{title:"Paediatrics & Children's Hospital Marketing | Qlarify",desc:"How to grow paediatric OPD volume in India — vaccination clinics, child speciality positioning, parent-trust signals, and dedicated children's hospitals vs multi-specialty paed units."},
  'insights-robotic-surgery-marketing-positioning':{title:'Robotic Surgery Marketing & Positioning | Qlarify',desc:'How Indian hospitals should market robotic surgery — da Vinci positioning, when to lead with the technology vs the surgeon, ASCI compliance, and the questions patients actually ask.'},
  'insights-google-business-profile-optimisation-hospitals':{title:'Google Business Profile Optimisation for Hospitals | Qlarify',desc:'The single highest-leverage local SEO asset for hospitals in India. Categories, photos, services, posts, reviews, Q&A, and the optimisation checklist that wins map-pack rankings.'},
  'insights-retargeting-programmatic-hospital-marketing':{title:'Retargeting & Programmatic for Hospital Marketing | Qlarify',desc:"Hospital retargeting that respects DPDP, captures the 95% of website visitors who don't enquire, and turns research-stage browsers into OPD appointments — without creeping out the patient."},
  'insights-linkedin-for-hospital-specialists':{title:'LinkedIn for Hospital Specialists | Qlarify',desc:'Why LinkedIn is the most under-used trust channel for Indian hospital specialists, how to build a publishing cadence, and what content earns referrals from GPs and corporate buyers.'},
  'insights-patient-referral-programmes-hospitals-india':{title:'Patient Referral Programmes for Hospitals | Qlarify',desc:'Word-of-mouth is the highest-converting channel in hospital marketing. How to systematise patient referrals in India — ethically, NMC-compliant, with measurable impact on OPD volume.'},
  'insights-hospital-website-conversion-rate-optimisation':{title:'Hospital Website Conversion Rate Optimisation | Qlarify',desc:'Most hospital websites convert at under 1%. The CRO playbook for Indian hospitals — appointment forms, doctor profiles, page speed, mobile UX, and the friction points that quietly leak patients every day.'},
  'insights-hospital-marketing-team-structure-hiring':{title:'Hospital Marketing Team Structure & Hiring | Qlarify',desc:'How Indian hospital chains and 100–500 bed single units should structure their marketing team — roles, reporting lines, in-house vs outsourced, and the hiring sequence that builds a self-sustaining function.'},
  'insights-hospital-marketing-compliance-nmc-asci-dpdp':{title:'Hospital Marketing Compliance: NMC, ASCI, DPDP | Qlarify',desc:'A practical compliance checklist for Indian hospital marketers — NMC professional conduct rules, ASCI advertising code, DPDP Act 2023 consent, and the documentation patterns that keep you out of trouble.'},
  'insights-aeo-geo-ai-search-hospitals-2026':{title:'AEO/GEO: AI Search for Hospitals in 2026 | Qlarify',desc:'How Indian hospitals should optimise content for AI search engines — ChatGPT, Perplexity, Google AI Overviews. The structured-data, FAQPage, citation-target playbook for the post-blue-link era.'},
  'insights-hospital-call-centre-conversion-playbook':{title:'Hospital Call Centre Conversion Playbook | Qlarify',desc:'Most Indian hospitals lose 30–50% of qualified inbound enquiries at the call centre. The training, scripting, technology and process playbook that doubles call-to-appointment conversion.'},
  'insights-international-patient-acquisition-indian-hospitals':{title:'International Patient Acquisition for Indian Hospitals | Qlarify',desc:'India is a major destination for medical tourism. The country-specific, channel-specific, ethics-compliant playbook for serious international patient growth.'},
  'insights-single-specialty-hospital-marketing-vs-multi':{title:'Single-Specialty Hospital Marketing | Qlarify',desc:"Eye hospitals, dental chains, fertility centres, cardiac specialists, ortho hospitals — single-specialty hospitals can't use the multi-specialty playbook. The focused-positioning approach that compounds."},
  calculator:{title:'Cost per OPD Calculator | Qlarify Health',desc:'Free interactive calculator for Indian hospital CMOs. Enter your marketing spend and OPD numbers — get your current cost per OPD compared against Indian benchmarks, plus tailored recommendations.'},
  'healthcare-video-production':{title:'Healthcare Video Production Company in India | Qlarify Health',desc:"Healthcare video production for hospitals, clinics, and doctors. Specialization films, patient education, doctor branding, and trust-building video systems built exclusively for healthcare."},
  'doctor-personal-branding':{title:'Doctor Personal Branding for Surgeons & Specialists | Qlarify Health',desc:"Doctor personal branding for surgeons, consultants, and specialists. Build authority on YouTube, LinkedIn, and search through clinical content systems that compound over time."},
  'patient-education-video-systems':{title:'Patient Education Video Systems for Hospitals & Clinics | Qlarify Health',desc:"Patient education video systems for hospitals and clinics. Pre-procedure preparation, post-op recovery, condition libraries, and WhatsApp-distributed education that improves outcomes and trust."},
  'hospital-reputation-marketing':{title:'Hospital Reputation Marketing & Online Trust Building | Qlarify Health',desc:"Hospital reputation marketing for multi-specialty and super-specialty hospitals. Build defensible patient trust across search, video, doctor profiles, and review ecosystems."},
  'healthcare-content-systems':{title:'Healthcare Content Systems for Hospitals & Clinics | Qlarify Health',desc:"Healthcare content systems built as long-term infrastructure for hospitals and clinics. Specialization-first content, journey-aligned distribution, and production methodologies that compound."},
  'patient-trust-systems':{title:'Patient Trust Systems for Hospitals & Clinics | Qlarify Health',desc:"Patient trust systems built for hospitals, clinics, and surgeons. Doctor credibility, specialization authority, ethical testimonials, and honest communication that converts intent into appointments."},
  'industries-hospitals':{title:'Healthcare Video Production for Hospitals in India | Qlarify Health',desc:"Healthcare video production and authority-building for multi-specialty hospitals. Specialization films, doctor authority videos, patient education libraries, and reputation systems for hospital CMOs."},
  'industries-ivf-clinics':{title:'Video Marketing & Branding for IVF Clinics in India | Qlarify Health',desc:"Video production, patient trust systems, and authority marketing for IVF and fertility clinics. Build credibility without compromising on emotional ethics or clinical accuracy."},
  'industries-cosmetic-surgery-clinics':{title:'Video Marketing & Branding for Cosmetic Surgery Clinics | Qlarify Health',desc:"Video production and authority marketing for cosmetic surgery and aesthetic clinics. Build surgeon credibility, communicate results ethically, and convert evaluation traffic into consultations."},
  'industries-cardiology-hospitals':{title:'Video Marketing for Cardiology Hospitals & Heart Programs | Qlarify Health',desc:"Healthcare video production and authority marketing for cardiology hospitals, heart centers, and cardiac programs. Build cardiologist credibility and patient trust in a life-stakes specialty."},
  'healthcare-video-hub':{title:'Healthcare Video Hub — All Resources | Qlarify Health',desc:"Every resource Qlarify Health has published on healthcare video production — pillar pages, industry guides, frameworks, editorials, and methodology."},
  'doctor-branding-hub':{title:'Doctor Branding Hub — All Resources | Qlarify Health',desc:"Every Qlarify Health resource on doctor personal branding, surgeon authority, and physician visibility — pillar pages, frameworks, and editorials."},
  'hospital-growth-hub':{title:'Hospital Growth Hub — All Resources | Qlarify Health',desc:"Every Qlarify Health resource on hospital growth, patient acquisition, OPD volume building, and hospital reputation systems."},
  '404':{title:'Page Not Found | Qlarify Health',desc:'The page you are looking for does not exist.',noindex:true}
};
var breadcrumbNames={home:'Home',video:'Video as Infrastructure',seo:'Hospital SEO',paid:'Paid Media',social:'Social Media',email:'Email & WhatsApp',opd:'OPD Growth',campaigns:'Campaign Planning',about:'About',contact:'Contact',audit:'Video ROI Audit',privacy:'Privacy Policy',terms:'Terms',blog:'Blog','blog-hospital-marketing':'What is Hospital Marketing?','blog-opd-footfall':'How to Increase OPD Footfall','blog-video-marketing':'Video Marketing for Hospitals','blog-hospital-seo':'Hospital SEO Guide','blog-healthcare-agency':'Healthcare vs General Agency','blog-social-media-hospitals':'Social Media for Hospitals','blog-vs-generic-agencies':'Qlarify vs Generic Agencies','blog-in-house-vs-agency':'In-House vs Healthcare Agency','blog-hospital-video-production-india':'Hospital Video Production in India','blog-hospital-content-marketing':'Hospital Content Marketing Strategy','blog-patient-decision-videos':'Patient Decision Support Videos','blog-hospital-video-appointments':'How Video Marketing Increases Appointments','blog-why-hospital-videos-dont-convert':'Why Hospital Videos Don\'t Convert',glossary:'Glossary',bengaluru:'Bengaluru',mumbai:'Mumbai','delhi-ncr':'Delhi NCR',specialties:'Specialties','specialties-ivf':'IVF & Fertility','specialties-cardiology':'Cardiology','specialties-oncology':'Oncology','insights-what-to-look-for-in-a-hospital-marketing-agency':'What to Look for in a Hospital Marketing Agency','insights-hospital-marketing-metrics-kpis-cmo':'12 Hospital Marketing KPIs','insights-cardiology-service-line-marketing-hospitals':'Cardiology Service Line Marketing','insights-hospital-orthopedics-marketing-joint-replacement':'Hospital Orthopedics Marketing','insights-hospital-oncology-marketing':'Hospital Oncology Marketing','insights-how-to-market-a-hospital-2026':'How to Market a Hospital in 2026','insights-hospital-reputation-management-online':'Hospital Reputation Management','insights-hospital-digital-marketing-strategy-2026':'Hospital Digital Marketing Strategy 2026','insights-hospital-patient-experience-marketing':'Patient Experience Marketing','insights-best-hospital-marketing-agencies-india-2026':'Best Hospital Marketing Agencies in India 2026','insights-neurosciences-hospital-marketing-india':'Neurosciences Hospital Marketing','insights-gastroenterology-hospital-marketing-india':'Gastroenterology Service Line Marketing','insights-womens-health-hospital-marketing-india':"Women's Health & Gynaecology Marketing",'insights-paediatrics-hospital-marketing-india':"Paediatrics & Children's Hospital Marketing",'insights-robotic-surgery-marketing-positioning':'Robotic Surgery Marketing','insights-google-business-profile-optimisation-hospitals':'Google Business Profile Optimisation','insights-retargeting-programmatic-hospital-marketing':'Retargeting & Programmatic','insights-linkedin-for-hospital-specialists':'LinkedIn for Hospital Specialists','insights-patient-referral-programmes-hospitals-india':'Patient Referral Programmes','insights-hospital-website-conversion-rate-optimisation':'Hospital Website CRO','insights-hospital-marketing-team-structure-hiring':'Marketing Team Structure','insights-hospital-marketing-compliance-nmc-asci-dpdp':'NMC, ASCI & DPDP Compliance','insights-aeo-geo-ai-search-hospitals-2026':'AEO/GEO for Hospitals 2026','insights-hospital-call-centre-conversion-playbook':'Call Centre Conversion Playbook','insights-international-patient-acquisition-indian-hospitals':'International Patient Acquisition','insights-single-specialty-hospital-marketing-vs-multi':'Single-Specialty Marketing','healthcare-video-production':'Healthcare Video Production','doctor-personal-branding':'Doctor Personal Branding','patient-education-video-systems':'Patient Education Video Systems','hospital-reputation-marketing':'Hospital Reputation Marketing','healthcare-content-systems':'Healthcare Content Systems','patient-trust-systems':'Patient Trust Systems','industries-hospitals':'Hospitals','industries-ivf-clinics':'IVF Clinics','industries-cosmetic-surgery-clinics':'Cosmetic Surgery Clinics','industries-cardiology-hospitals':'Cardiology Hospitals','healthcare-video-hub':'Healthcare Video Hub','doctor-branding-hub':'Doctor Branding Hub','hospital-growth-hub':'Hospital Growth Hub',calculator:'Cost per OPD Calculator'};
function updateMeta(id){
  var m=pageMeta[id]||pageMeta.home;
  document.title=m.title;
  var descTag=document.querySelector('meta[name="description"]');if(descTag)descTag.setAttribute('content',m.desc);
  var ogTitle=document.querySelector('meta[property="og:title"]');if(ogTitle)ogTitle.setAttribute('content',m.title);
  var ogDesc=document.querySelector('meta[property="og:description"]');if(ogDesc)ogDesc.setAttribute('content',m.desc);
  var twTitle=document.querySelector('meta[name="twitter:title"]');if(twTitle)twTitle.setAttribute('content',m.title);
  var twDesc=document.querySelector('meta[name="twitter:description"]');if(twDesc)twDesc.setAttribute('content',m.desc);
  var canonical=document.querySelector('link[rel="canonical"]');
  if(!canonical){canonical=document.createElement('link');canonical.rel='canonical';document.head.appendChild(canonical);}
  var cPath=typeof idToPath==='function'?idToPath(id):(id==='home'?'':id);
  canonical.href='https://qlarify.health/'+cPath;
  var ogUrl=document.querySelector('meta[property="og:url"]');if(ogUrl)ogUrl.setAttribute('content','https://qlarify.health/'+cPath);
  /* Handle noindex for 404 and similar pages */
  var robotsTag=document.querySelector('meta[name="robots"]');
  if(robotsTag){robotsTag.setAttribute('content',m.noindex?'noindex,nofollow':'index,follow');}
  /* Dynamic BreadcrumbList schema */
  var bcScript=document.getElementById('ld-breadcrumb');
  if(bcScript){
    var items=[{"@type":"ListItem","position":1,"name":"Home","item":"https://qlarify.health/"}];
    if(id!=='home'){
      var isBlog=id.indexOf('blog-')===0;
      var isInsight=id.indexOf('insights-')===0;
      var isSpecialty=id.indexOf('specialties-')===0;
      if(isBlog){items.push({"@type":"ListItem","position":2,"name":"Blog","item":"https://qlarify.health/blog"});items.push({"@type":"ListItem","position":3,"name":breadcrumbNames[id]||id,"item":"https://qlarify.health/"+cPath});}
      else if(isInsight){items.push({"@type":"ListItem","position":2,"name":"Insights","item":"https://qlarify.health/insights"});items.push({"@type":"ListItem","position":3,"name":breadcrumbNames[id]||id,"item":"https://qlarify.health/"+cPath});}
      else if(isSpecialty){items.push({"@type":"ListItem","position":2,"name":"Specialties","item":"https://qlarify.health/specialties"});items.push({"@type":"ListItem","position":3,"name":breadcrumbNames[id]||id,"item":"https://qlarify.health/"+cPath});}
      else{items.push({"@type":"ListItem","position":2,"name":breadcrumbNames[id]||id,"item":"https://qlarify.health/"+cPath});}
    }
    bcScript.textContent=JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":items});
  }
}
// SPA-aware nav helper: if target page is in current DOM, activate it via
// showPage() (no full reload). Otherwise, fall through and let the <a href>
// trigger a real navigation — needed because each route now ships only its
// own page section to keep wire weight low.
function navTo(e, id){
  if(document.getElementById('page-'+id)){
    e.preventDefault();
    showPage(id);
  }
  // else: real navigation handles it
}
function setNavActive(id){
  document.querySelectorAll('.nav-links li>a,.nav-links li>button').forEach(function(btn){
    btn.classList.remove('nav-active');
    var oc=btn.getAttribute('onclick')||'';
    if(oc.indexOf("'"+id+"'")>-1)btn.classList.add('nav-active');
    if(['seo','paid','social','email','opd'].indexOf(id)>-1&&oc.indexOf('toggleDd')>-1)btn.classList.add('nav-active');
  });
}
function showPage(id){
  var pages=document.querySelectorAll('.page');
  pages.forEach(function(p){p.classList.remove('active');});
  var pg=document.getElementById('page-'+id);
  if(!pg)return;
  pg.classList.add('active');
  updateMeta(id);
  setNavActive(id);
  if(id==='paid'&&window.__baSyncAfterImg)window.__baSyncAfterImg();
  window.scrollTo({top:0,behavior:'instant'});
  closeMobile(false);
  document.querySelectorAll('.has-dd').forEach(function(l){l.classList.remove('dd-open');setDropdownState(l,false);});
  placeTopLeadForm(pg);
  placeArticleCta(pg);
}
function placeTopLeadForm(activePage) {
  var el = document.getElementById('global-top-lead');
  if (!el) return;
  var hero = activePage.querySelector('.hero, .inner-hero');
  if (hero) {
    hero.insertAdjacentElement('afterend', el);
  } else {
    var bc = activePage.querySelector('.breadcrumb');
    if (bc) { bc.insertAdjacentElement('afterend', el); }
    else { activePage.insertAdjacentElement('afterbegin', el); }
  }
  el.hidden = false;
}
function placeArticleCta(activePage) {
  var el = document.getElementById('global-article-cta');
  if (!el) return;
  var article = activePage.querySelector('article');
  if (!article) { el.hidden = true; return; }
  article.insertAdjacentElement('afterend', el);
  el.hidden = false;
}
function toggleDd(id,e){
  e&&e.stopPropagation();
  var li=document.getElementById(id).parentElement;
  var open=li.classList.contains('dd-open');
  document.querySelectorAll('.has-dd').forEach(function(l){l.classList.remove('dd-open');setDropdownState(l,false);});
  if(!open){li.classList.add('dd-open');setDropdownState(li,true);}
}
document.addEventListener('click',function(e){
  if(!e.target.closest('.has-dd'))document.querySelectorAll('.has-dd').forEach(function(l){l.classList.remove('dd-open');setDropdownState(l,false);});
});
var lastNavTrigger=null;
function setDropdownState(li,open){var btn=li.querySelector('button');if(btn)btn.setAttribute('aria-expanded',String(open));}
function closeMobile(restore){
  var nl=document.getElementById('nav-links'),hb=document.getElementById('hamburger'),ov=document.getElementById('mob-overlay');
  if(!nl||!hb)return;
  nl.classList.remove('mobile-open');hb.classList.remove('open');hb.setAttribute('aria-expanded','false');
  if(ov)ov.classList.remove('visible');document.body.classList.remove('menu-open');
  if(restore&&lastNavTrigger)lastNavTrigger.focus();
}
function toggleMobile(){
  var nl=document.getElementById('nav-links'),hb=document.getElementById('hamburger'),ov=document.getElementById('mob-overlay');
  var open=!nl.classList.contains('mobile-open');
  if(open)lastNavTrigger=hb;
  nl.classList.toggle('mobile-open',open);hb.classList.toggle('open',open);hb.setAttribute('aria-expanded',String(open));
  if(ov)ov.classList.toggle('visible',open);document.body.classList.toggle('menu-open',open);
}

window.addEventListener('scroll',function(){
  var sy=window.scrollY;
  document.getElementById('main-nav').classList.toggle('scrolled',sy>40);
  var st=document.getElementById('scroll-top');
  if(st) st.classList.toggle('visible',sy>400);
},{ passive:true });

// Path routing — generic nested-path support
// Map: URL path → SPA page id. Most slugs match directly; the renamed /blog
// articles keep their original 'blog-*' page ids even though they now live
// under /insights/ in the URL.
var insightSlugs={
  // Renamed from old blog path; page-id keeps the blog- prefix even though URL is now under insights/
  'what-is-hospital-marketing':'blog-hospital-marketing','increase-opd-footfall':'blog-opd-footfall','video-marketing-hospitals':'blog-video-marketing','hospital-seo-guide':'blog-hospital-seo','healthcare-vs-general-agency':'blog-healthcare-agency','social-media-strategy-hospitals':'blog-social-media-hospitals','qlarify-health-vs-generic-agencies':'blog-vs-generic-agencies','in-house-vs-healthcare-agency':'blog-in-house-vs-agency','hospital-video-production-india':'blog-hospital-video-production-india','hospital-content-marketing-strategy':'blog-hospital-content-marketing','patient-decision-support-videos':'blog-patient-decision-videos','hospital-video-marketing-increase-appointments':'blog-hospital-video-appointments','why-hospital-videos-dont-convert':'blog-why-hospital-videos-dont-convert',
  'whatsapp-marketing-for-hospitals-india':'blog-whatsapp-marketing-hospitals','google-ads-for-hospitals-india':'blog-google-ads-hospitals','local-seo-for-hospitals-india':'blog-local-seo-hospitals','doctor-youtube-channel-how-to-start-grow-india':'blog-doctor-youtube-channel','hospital-marketing-budget-allocation-india-2026':'blog-hospital-marketing-budget',
  // Original insights articles — page-id matches the URL slug with insights- prefix
  'what-to-look-for-in-a-hospital-marketing-agency':'insights-what-to-look-for-in-a-hospital-marketing-agency','hospital-marketing-metrics-kpis-cmo':'insights-hospital-marketing-metrics-kpis-cmo','cardiology-service-line-marketing-hospitals':'insights-cardiology-service-line-marketing-hospitals','hospital-orthopedics-marketing-joint-replacement':'insights-hospital-orthopedics-marketing-joint-replacement','hospital-oncology-marketing':'insights-hospital-oncology-marketing','how-to-market-a-hospital-2026':'insights-how-to-market-a-hospital-2026','hospital-reputation-management-online':'insights-hospital-reputation-management-online','hospital-digital-marketing-strategy-2026':'insights-hospital-digital-marketing-strategy-2026','hospital-patient-experience-marketing':'insights-hospital-patient-experience-marketing','best-hospital-marketing-agencies-india-2026':'insights-best-hospital-marketing-agencies-india-2026','neurosciences-hospital-marketing-india':'insights-neurosciences-hospital-marketing-india','gastroenterology-hospital-marketing-india':'insights-gastroenterology-hospital-marketing-india','womens-health-hospital-marketing-india':'insights-womens-health-hospital-marketing-india','paediatrics-hospital-marketing-india':'insights-paediatrics-hospital-marketing-india','robotic-surgery-marketing-positioning':'insights-robotic-surgery-marketing-positioning','google-business-profile-optimisation-hospitals':'insights-google-business-profile-optimisation-hospitals','retargeting-programmatic-hospital-marketing':'insights-retargeting-programmatic-hospital-marketing','linkedin-for-hospital-specialists':'insights-linkedin-for-hospital-specialists','patient-referral-programmes-hospitals-india':'insights-patient-referral-programmes-hospitals-india','hospital-website-conversion-rate-optimisation':'insights-hospital-website-conversion-rate-optimisation','hospital-marketing-team-structure-hiring':'insights-hospital-marketing-team-structure-hiring','hospital-marketing-compliance-nmc-asci-dpdp':'insights-hospital-marketing-compliance-nmc-asci-dpdp','aeo-geo-ai-search-hospitals-2026':'insights-aeo-geo-ai-search-hospitals-2026','hospital-call-centre-conversion-playbook':'insights-hospital-call-centre-conversion-playbook','international-patient-acquisition-indian-hospitals':'insights-international-patient-acquisition-indian-hospitals','single-specialty-hospital-marketing-vs-multi':'insights-single-specialty-hospital-marketing-vs-multi'
};
// Reverse map for showPage(id) → URL path
var insightIds={};
Object.keys(insightSlugs).forEach(function(slug){insightIds[insightSlugs[slug]]='insights/'+slug;});
function pathToId(path){
  if(path.indexOf('insights/')===0){var slug=path.replace('insights/','');return insightSlugs[slug]||'404';}
  if(path==='specialties')return 'specialties';
  if(path.indexOf('specialties/')===0){return 'specialties-'+path.replace('specialties/','');}
  if(path.indexOf('industries/')===0){return 'industries-'+path.replace('industries/','');}
  if(path.indexOf('about/')===0){return 'about-'+path.replace('about/','');}
  // Service+city combos: seo/bengaluru → seo-bengaluru, paid/mumbai → paid-mumbai, video/bengaluru → video-bengaluru
  if(/^(seo|paid|video)\/[a-z\-]+$/.test(path)){return path.replace('/','-');}
  return path||'home';
}
function idToPath(id){
  if(insightIds[id])return insightIds[id];
  if(id.indexOf('specialties-')===0)return 'specialties/'+id.replace('specialties-','');
  if(id.indexOf('industries-')===0)return 'industries/'+id.replace('industries-','');
  if(id.indexOf('about-')===0)return 'about/'+id.replace('about-','');
  if(/^(seo|paid|video)-[a-z\-]+$/.test(id))return id.replace('-','/');
  return id==='home'?'':id;
}
(function(){
  var path=window.location.pathname.replace(/^\//,'').replace(/\/$/,'')||'home';
  var valid=['home','video','seo','paid','social','email','opd','campaigns','content-studio','about','about-zeeshan-soudagar','healthcare-marketing-agency','contact','audit','privacy','terms','insights','glossary','bengaluru','mumbai','delhi-ncr','hyderabad','chennai','pune','specialties','specialties-ivf','specialties-cardiology','specialties-oncology','specialties-orthopaedics','specialties-neurosciences','specialties-paediatrics','seo-bengaluru','seo-mumbai','seo-delhi-ncr','paid-bengaluru','paid-mumbai','video-bengaluru','video-hyderabad','video-pune','video-mumbai','video-chennai','video-delhi-ncr','ai-healthcare-video-production','ai-video-ads-hospitals','ai-doctor-personal-branding','ai-patient-education-videos','calculator','pricing','180dayopd','blog-hospital-marketing','blog-opd-footfall','blog-video-marketing','blog-hospital-seo','blog-healthcare-agency','blog-social-media-hospitals','blog-vs-generic-agencies','blog-in-house-vs-agency','blog-hospital-video-production-india','blog-hospital-content-marketing','blog-patient-decision-videos','blog-hospital-video-appointments','blog-why-hospital-videos-dont-convert','blog-whatsapp-marketing-hospitals','blog-google-ads-hospitals','blog-local-seo-hospitals','blog-doctor-youtube-channel','blog-hospital-marketing-budget','insights-what-to-look-for-in-a-hospital-marketing-agency','insights-hospital-marketing-metrics-kpis-cmo','insights-cardiology-service-line-marketing-hospitals','insights-hospital-orthopedics-marketing-joint-replacement','insights-hospital-oncology-marketing','insights-how-to-market-a-hospital-2026','insights-hospital-reputation-management-online','insights-hospital-digital-marketing-strategy-2026','insights-hospital-patient-experience-marketing','insights-best-hospital-marketing-agencies-india-2026','insights-neurosciences-hospital-marketing-india','insights-gastroenterology-hospital-marketing-india','insights-womens-health-hospital-marketing-india','insights-paediatrics-hospital-marketing-india','insights-robotic-surgery-marketing-positioning','insights-google-business-profile-optimisation-hospitals','insights-retargeting-programmatic-hospital-marketing','insights-linkedin-for-hospital-specialists','insights-patient-referral-programmes-hospitals-india','insights-hospital-website-conversion-rate-optimisation','insights-hospital-marketing-team-structure-hiring','insights-hospital-marketing-compliance-nmc-asci-dpdp','insights-aeo-geo-ai-search-hospitals-2026','insights-hospital-call-centre-conversion-playbook','insights-international-patient-acquisition-indian-hospitals','insights-single-specialty-hospital-marketing-vs-multi','healthcare-video-production','doctor-personal-branding','patient-education-video-systems','hospital-reputation-marketing','healthcare-content-systems','patient-trust-systems','industries-hospitals','industries-ivf-clinics','industries-cosmetic-surgery-clinics','industries-cardiology-hospitals','healthcare-video-hub','doctor-branding-hub','hospital-growth-hub'];
  var id=pathToId(path);
  if(valid.includes(id)){showPage(id);return;}
  showPage('404');
})();
var _base=showPage;
showPage=function(id){
  // Only push state if the target section is actually in the current DOM  - 
  // otherwise navTo()/<a href> handles a real navigation and the URL is
  // updated by the browser. Pushing state for a missing page would leave the
  // URL pointing at content that isn't loaded.
  if(!document.getElementById('page-'+id))return;
  _base(id);
  if(history.pushState)history.pushState(null,'','/'+idToPath(id));
};
window.addEventListener('popstate',function(){
  var path=window.location.pathname.replace(/^\//,'').replace(/\/$/,'')||'home';
  var valid=['home','video','seo','paid','social','email','opd','campaigns','content-studio','about','about-zeeshan-soudagar','healthcare-marketing-agency','contact','audit','privacy','terms','insights','glossary','bengaluru','mumbai','delhi-ncr','hyderabad','chennai','pune','specialties','specialties-ivf','specialties-cardiology','specialties-oncology','specialties-orthopaedics','specialties-neurosciences','specialties-paediatrics','seo-bengaluru','seo-mumbai','seo-delhi-ncr','paid-bengaluru','paid-mumbai','video-bengaluru','video-hyderabad','video-pune','video-mumbai','video-chennai','video-delhi-ncr','ai-healthcare-video-production','ai-video-ads-hospitals','ai-doctor-personal-branding','ai-patient-education-videos','calculator','pricing','180dayopd','blog-hospital-marketing','blog-opd-footfall','blog-video-marketing','blog-hospital-seo','blog-healthcare-agency','blog-social-media-hospitals','blog-vs-generic-agencies','blog-in-house-vs-agency','blog-hospital-video-production-india','blog-hospital-content-marketing','blog-patient-decision-videos','blog-hospital-video-appointments','blog-why-hospital-videos-dont-convert','blog-whatsapp-marketing-hospitals','blog-google-ads-hospitals','blog-local-seo-hospitals','blog-doctor-youtube-channel','blog-hospital-marketing-budget','insights-what-to-look-for-in-a-hospital-marketing-agency','insights-hospital-marketing-metrics-kpis-cmo','insights-cardiology-service-line-marketing-hospitals','insights-hospital-orthopedics-marketing-joint-replacement','insights-hospital-oncology-marketing','insights-how-to-market-a-hospital-2026','insights-hospital-reputation-management-online','insights-hospital-digital-marketing-strategy-2026','insights-hospital-patient-experience-marketing','insights-best-hospital-marketing-agencies-india-2026','insights-neurosciences-hospital-marketing-india','insights-gastroenterology-hospital-marketing-india','insights-womens-health-hospital-marketing-india','insights-paediatrics-hospital-marketing-india','insights-robotic-surgery-marketing-positioning','insights-google-business-profile-optimisation-hospitals','insights-retargeting-programmatic-hospital-marketing','insights-linkedin-for-hospital-specialists','insights-patient-referral-programmes-hospitals-india','insights-hospital-website-conversion-rate-optimisation','insights-hospital-marketing-team-structure-hiring','insights-hospital-marketing-compliance-nmc-asci-dpdp','insights-aeo-geo-ai-search-hospitals-2026','insights-hospital-call-centre-conversion-playbook','insights-international-patient-acquisition-indian-hospitals','insights-single-specialty-hospital-marketing-vs-multi','healthcare-video-production','doctor-personal-branding','patient-education-video-systems','hospital-reputation-marketing','healthcare-content-systems','patient-trust-systems','industries-hospitals','industries-ivf-clinics','industries-cosmetic-surgery-clinics','industries-cardiology-hospitals','healthcare-video-hub','doctor-branding-hub','hospital-growth-hub'];
  var id=pathToId(path);
  // After per-page splitting, popstate may target a page not in DOM (user
  // back-buttoned to a route they hadn't visited in this session). In that
  // case let the browser do a real navigation back to that URL.
  if(document.getElementById('page-'+id)){
    _base(valid.includes(id)?id:'home');
  } else {
    window.location.href='/'+(idToPath(id)||'');
  }
});
// Hover prefetch — primes the Vercel cache for the next likely click so
// real navigation feels SPA-fast.
(function(){
  var prefetched={};
  document.addEventListener('mouseover',function(e){
    var a=e.target.closest('a[href^="/"]');
    if(!a)return;
    var href=a.getAttribute('href');
    if(!href||href.indexOf('#')===0||prefetched[href])return;
    prefetched[href]=1;
    var l=document.createElement('link');l.rel='prefetch';l.href=href;
    document.head.appendChild(l);
  },{passive:true});
})();
// Before/After slider — re-init when paid page shown
(function(){
  var wrap=document.getElementById('baWrap');if(!wrap)return;
  var base=document.getElementById('baBase'),clip=document.getElementById('baAfterClip');
  var afterImg=document.getElementById('baAfterImg'),divider=document.getElementById('baDivider'),handle=document.getElementById('baHandle');
  var drag=false;
  function syncAfterImg(){
    var w=wrap.offsetWidth;if(w===0)return;
    var hh=base.offsetHeight||300;
    afterImg.style.setProperty('--ba-width',w+'px');afterImg.style.setProperty('--ba-height',hh+'px');
  }
  function setPos(clientX){
    var r=wrap.getBoundingClientRect();
    var pct=Math.max(5,Math.min(95,((clientX-r.left)/r.width)*100));
    clip.style.setProperty('--ba-position',pct+'%');divider.style.setProperty('--ba-position',pct+'%');handle.style.setProperty('--ba-position',pct+'%');syncAfterImg();
  }
  window.__baSyncAfterImg=function(){
    requestAnimationFrame(function(){requestAnimationFrame(function(){
      syncAfterImg();
      var r=wrap.getBoundingClientRect();setPos(r.left+r.width*0.5);
    });});
  };
  base.addEventListener('load',function(){window.__baSyncAfterImg&&window.__baSyncAfterImg();});
  if(base.complete){requestAnimationFrame(function(){syncAfterImg();});}
  handle.addEventListener('mousedown',function(e){drag=true;e.preventDefault();});
  document.addEventListener('mousemove',function(e){if(drag)setPos(e.clientX);});
  document.addEventListener('mouseup',function(){drag=false;});
  wrap.addEventListener('touchstart',function(){drag=true;},{passive:true});
  wrap.addEventListener('touchmove',function(e){if(drag)setPos(e.touches[0].clientX);},{passive:true});
  wrap.addEventListener('touchend',function(){drag=false;});
  window.addEventListener('resize',function(){if(window.__baSyncAfterImg)window.__baSyncAfterImg();});
})();
/* ══════════════════════════════════════════════════════
   UX IMPROVEMENTS — Floating CTA + Mobile Nav Overlay + Form Validation
══════════════════════════════════════════════════════ */
/* Floating CTA — create and manage visibility */
(function(){
  var fc=document.createElement('button');fc.type='button';
  fc.id = 'float-cta';
  fc.setAttribute('aria-label','Schedule a Call');
  fc.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013 13.13a19.79 19.79 0 01-3.07-8.67A2 2 0 011.95 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.12 9.91a16 16 0 006 6l1.19-1.19a2 2 0 012.11-.45c.908.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg> Schedule a Call';
  fc.addEventListener('click', function(){ showPage('contact'); });
  document.body.appendChild(fc);
  var shown = false;
  window.addEventListener('scroll', function(){
    var sy = window.scrollY;
    if(!shown && sy > 320){ shown = true; fc.classList.add('visible'); }
    else if(shown && sy < 60){ shown = false; fc.classList.remove('visible'); }
  }, {passive:true});
})();
/* Mobile nav overlay sync */
(function(){
  var ov = document.getElementById('mob-overlay');
  if(!ov) return;
  /* Patch toggleMobile to also drive the overlay */
  var _orig = window.toggleMobile;
  window.toggleMobile = function(){
    _orig();
    var open = document.getElementById('nav-links').classList.contains('mobile-open');
    if(open){ ov.classList.add('visible'); }
    else { ov.classList.remove('visible'); }
  };
  /* Close menu when overlay is tapped (fallback in case onclick doesn't fire) */
  ov.addEventListener('click', function(){
    var nl = document.getElementById('nav-links');
    if(nl.classList.contains('mobile-open')) window.toggleMobile();
  });
})();
/* Form validation */
(function(){
  var form = document.getElementById('cf-form');
  var btn  = document.getElementById('cf-submit');
  if(!form || !btn) return;
  function validateGroup(group){
    var input = group.querySelector('[data-required]');
    if(!input) return true;
    var errEl = group.querySelector('.form-error');
    var val = input.value.trim();
    group.classList.remove('has-error','is-valid');
    if(!val){
      group.classList.add('has-error');
      return false;
    }
    group.classList.add('is-valid');
    return true;
  }
  /* Real-time: validate on blur & clear error on type */
  form.querySelectorAll('.form-input,.form-select,.form-textarea').forEach(function(el){
    el.addEventListener('blur', function(){
      var g = this.closest('.form-group');
      if(g && g.querySelector('[data-required]')) validateGroup(g);
    });
    el.addEventListener('input', function(){
      var g = this.closest('.form-group');
      if(g && g.classList.contains('has-error') && g.querySelector('[data-required]')) validateGroup(g);
    });
    el.addEventListener('change', function(){
      var g = this.closest('.form-group');
      if(g && g.querySelector('[data-required]')) validateGroup(g);
    });
  });
  /* Submit */
  btn.addEventListener('click', function(){
    var allValid = true;
    form.querySelectorAll('.form-group').forEach(function(g){
      if(!validateGroup(g)) allValid = false;
    });
    if(!allValid){
      /* Scroll to first error */
      var first = form.querySelector('.has-error');
      if(first) first.querySelector('input,select,textarea').focus();
      window.qhTrack && qhTrack('form_attempt', {
        form_id: 'cf-form', form_location: 'contact', valid: false
      });
      return;
    }
    window.qhTrack && qhTrack('form_attempt', {
      form_id: 'cf-form', form_location: 'contact', valid: true,
      interest: (document.getElementById('cf-interest')||{}).value || 'unknown'
    });
    /* Loading state */
    btn.disabled = true;
    btn.innerHTML = '<span class="cf-spinner"></span>Sending…';
    /* Submit to Web3Forms */
    var formData = new FormData();
    formData.append('access_key', '9d24ab4d-33de-4076-9f42-77aab943b9ab');
    formData.append('subject', 'New enquiry from Qlarify Health website');
    formData.append('from_name', 'Qlarify Health Website');
    var hospital = document.getElementById('cf-hospital');
    var name = document.getElementById('cf-name');
    var city = document.getElementById('cf-city');
    var interest = document.getElementById('cf-interest');
    var context = document.getElementById('cf-context');
    if(hospital) formData.append('Hospital', hospital.value);
    if(name) formData.append('Name & Role', name.value);
    if(city) formData.append('City', city.value);
    if(interest) formData.append('Primary Interest', interest.value);
    if(context) formData.append('Context', context.value);
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData
    }).then(function(res){ return res.json(); }).then(function(data){
      if(data.success){
        btn.innerHTML = '✓ Request sent — we\'ll be in touch within 24 hours';
        btn.classList.add('cf-success');
        window.qhTrack && qhTrack('lead_form_submit', {
          form_id: 'cf-form',
          form_location: 'contact',
          interest: (interest && interest.value) || 'unknown',
          city: (city && city.value) || 'unknown',
          lead_type: 'contact_form'
        });
        form.querySelectorAll('.form-group').forEach(function(g){
          g.classList.remove('is-valid','has-error');
        });
        form.reset();
      } else {
        btn.innerHTML = '✗ Something went wrong — please try again';
        btn.disabled = false;
        window.qhTrack && qhTrack('form_error', {
          form_id: 'cf-form', error_type: 'api_failure'
        });
      }
    }).catch(function(){
      btn.innerHTML = '✗ Network error — please try again';
      btn.disabled = false;
      window.qhTrack && qhTrack('form_error', {
        form_id: 'cf-form', error_type: 'network_error'
      });
    });
  });
})();
/* ── Video Gap Analysis Matrix ── */
(function(){
  var gapData = {
    before: [
      {name:'Orthopaedics', cells:[3,2,0,0]},
      {name:'Cardiology',   cells:[2,1,1,0]},
      {name:'Oncology',     cells:[1,1,0,0]},
      {name:'Gynaecology',  cells:[2,1,0,0]},
      {name:'Neurology',    cells:[1,0,0,0]},
      {name:'Gastroenterology', cells:[1,1,0,0]}
    ],
    after: [
      {name:'Orthopaedics', cells:[5,6,3,3]},
      {name:'Cardiology',   cells:[4,5,3,3]},
      {name:'Oncology',     cells:[4,5,2,3]},
      {name:'Gynaecology',  cells:[4,5,2,3]},
      {name:'Neurology',    cells:[3,5,2,3]},
      {name:'Gastroenterology', cells:[3,5,2,2]}
    ]
  };
  var isAfter = false;

  function renderMatrix(state){
    var tbody=document.getElementById('gap-tbody');if(!tbody)return;
    var rows=gapData[state],html='',totalVids=0,totalGaps=0;
    rows.forEach(function(r){
      html+='<tr><th scope="row">'+r.name+'</th>';
      r.cells.forEach(function(v){
        var cls=v>=3?'gap-good':v>=1?'gap-part':'gap-none';
        var label=v>=3?'Covered '+v:v>=1?'Partial '+v:'Gap';
        if(v===0)totalGaps++;totalVids+=v;
        html+='<td><span class="gap-cell '+cls+'">'+label+'</span></td>';
      });
      html+='</tr>';
    });
    tbody.innerHTML=html;
    var stats=document.getElementById('gap-stats');
    if(stats)stats.textContent=state==='before'?totalVids+' videos found · '+totalGaps+' journey gaps':totalVids+' videos · 0 gaps — full coverage';
  }
  window.toggleGapMatrix=function(){
    isAfter=!isAfter;renderMatrix(isAfter?'after':'before');
    var label=document.getElementById('gap-label'),btn=document.getElementById('gap-toggle');
    if(label)label.textContent=isAfter?'After Qlarify':'Before Qlarify';
    if(btn){btn.textContent=isAfter?'← Show Before Qlarify':'Show After Qlarify →';btn.classList.toggle('is-after',isAfter);}
  };

  // Initial render
  renderMatrix('before');
})();

/* ── Specialty Tab Switcher ── */
window.switchSpec=function(spec){
  var tabs=document.querySelectorAll('.vi-spec-tab'),panels=document.querySelectorAll('.vi-spec-panel');
  tabs.forEach(function(t){var active=t.getAttribute('data-spec')===spec;t.classList.toggle('active',active);t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;});
  panels.forEach(function(p){var active=p.getAttribute('data-spec')===spec;p.classList.toggle('active',active);p.hidden=!active;});
};
(function(){
  var list=document.querySelector('.vi-spec-tabs');if(!list)return;
  list.addEventListener('keydown',function(e){
    if(['ArrowRight','ArrowLeft','Home','End'].indexOf(e.key)===-1)return;
    var tabs=Array.from(list.querySelectorAll('[role="tab"]'));if(!tabs.length)return;
    var i=tabs.indexOf(document.activeElement);if(i===-1)return;
    e.preventDefault();
    if(e.key==='Home')i=0;else if(e.key==='End')i=tabs.length-1;else i=(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
    tabs[i].focus();tabs[i].click();
  });
})();
/* ──────────────────────────────────────────────────────────────────────
   QH Analytics Layer — dataLayer pushes for GA4 via GTM (GTM-535KTHSM).
   All events use snake_case names + event-scoped params:
     journey_stage, page_type, page_id, route
   No PII is ever pushed to dataLayer.
   ────────────────────────────────────────────────────────────────────── */
(function(){
  window.dataLayer = window.dataLayer || [];

  /* journey_stage by page id — used by every event fired on that page */
  var JOURNEY_STAGE = {
    home:'awareness', about:'awareness', blog:'awareness', glossary:'awareness',
    'blog-hospital-marketing':'awareness','blog-opd-footfall':'awareness',
    'blog-video-marketing':'awareness','blog-hospital-seo':'awareness',
    'blog-healthcare-agency':'awareness','blog-social-media-hospitals':'awareness',
    'blog-vs-generic-agencies':'awareness','blog-in-house-vs-agency':'awareness',
    'blog-hospital-video-production-india':'awareness','blog-hospital-content-marketing':'awareness',
    video:'consideration', seo:'consideration', paid:'consideration',
    social:'consideration', email:'consideration', opd:'consideration',
    contact:'intent',
    privacy:'utility', terms:'utility', '404':'utility'
  };
  var PAGE_TYPE = {
    home:'home', about:'about', blog:'blog_index', glossary:'glossary',
    contact:'contact', privacy:'legal', terms:'legal', '404':'error'
  };
  function pageType(id){
    if(PAGE_TYPE[id]) return PAGE_TYPE[id];
    if(id.indexOf('blog-')===0) return 'blog_post';
    return 'service';
  }

  /* qhTrack: single helper. All events go through here. */
  window.qhTrack = function(name, params){
    var ctx = window.qhPageContext || {};
    var payload = Object.assign({
      event: name,
      page_id: ctx.page_id || 'home',
      route: ctx.route || location.pathname,
      page_type: ctx.page_type || 'unknown',
      journey_stage: ctx.journey_stage || 'awareness'
    }, params || {});
    window.dataLayer.push(payload);
  };

  /* Wrap updateMeta so every page change refreshes context + fires page_view_qh */
  if(typeof updateMeta === 'function'){
    var _updateMeta = updateMeta;
    updateMeta = function(id){
      _updateMeta(id);
      var route = (typeof idToPath === 'function') ? '/'+idToPath(id) : location.pathname;
      window.qhPageContext = {
        page_id: id,
        route: route,
        page_type: pageType(id),
        journey_stage: JOURNEY_STAGE[id] || 'awareness'
      };
      qhTrack('page_view_qh', { page_title: document.title });
      __qhResetScrollDepth();
    };
    /* Fire once for the page that's already active at load time */
    setTimeout(function(){
      var active = document.querySelector('.page.active');
      if(active){
        var id = active.id.replace(/^page-/, '');
        var route = (typeof idToPath === 'function') ? '/'+idToPath(id) : location.pathname;
        window.qhPageContext = {
          page_id: id, route: route,
          page_type: pageType(id),
          journey_stage: JOURNEY_STAGE[id] || 'awareness'
        };
        qhTrack('page_view_qh', { page_title: document.title });
      }
    }, 0);
  }

  /* ── Delegated click handler: call / whatsapp / mailto / outbound / cta ── */
  document.addEventListener('click', function(e){
    var a = e.target.closest('a');
    if(a){
      var href = (a.getAttribute('href') || '').trim();
      var loc = a.getAttribute('data-cta-location') || locationOf(a);
      if(href.indexOf('tel:') === 0){
        qhTrack('call_click', { link_location: loc, phone_masked: maskPhone(href.slice(4)) });
        return;
      }
      if(/^https?:\/\/(wa\.me|api\.whatsapp\.com)/i.test(href) || /^whatsapp:/i.test(href)){
        qhTrack('whatsapp_click', { link_location: loc });
        return;
      }
      if(href.indexOf('mailto:') === 0){
        qhTrack('email_click', { link_location: loc });
        return;
      }
      if(/^https?:\/\//i.test(href) && href.indexOf(location.host) === -1){
        qhTrack('outbound_click', {
          link_location: loc,
          destination_domain: hostOf(href)
        });
        return;
      }
    }
    var cta = e.target.closest('[data-track]');
    if(cta){
      qhTrack(cta.getAttribute('data-track'), {
        cta_location: cta.getAttribute('data-cta-location') || locationOf(cta),
        cta_label: (cta.textContent || '').trim().slice(0, 80)
      });
    }
  }, true);

  function locationOf(el){
    var sec = el.closest('section,header,footer,[data-section]');
    if(sec){
      return sec.getAttribute('data-section')
        || sec.id
        || sec.tagName.toLowerCase();
    }
    return 'unknown';
  }
  function hostOf(url){ try { return new URL(url).hostname; } catch(_){ return ''; } }
  function maskPhone(p){ p = (p||'').replace(/[^\d+]/g,''); return p.length < 4 ? '***' : p.slice(0,3)+'***'+p.slice(-2); }

  /* ── Scroll depth: 25 / 50 / 75 / 90 per page activation ── */
  var __qhDepthFired = {};
  function __qhResetScrollDepth(){ __qhDepthFired = {}; }
  window.__qhResetScrollDepth = __qhResetScrollDepth;
  var thresholds = [25, 50, 75, 90];
  window.addEventListener('scroll', function(){
    var doc = document.documentElement;
    var scrolled = (window.scrollY + window.innerHeight);
    var height = doc.scrollHeight;
    if(height <= window.innerHeight) return;
    var pct = Math.round((scrolled / height) * 100);
    thresholds.forEach(function(t){
      if(pct >= t && !__qhDepthFired[t]){
        __qhDepthFired[t] = 1;
        qhTrack('scroll_depth', { depth_pct: t });
      }
    });
  }, { passive: true });

  /* ── Form attempt + form view (contact form #cf-form) ── */
  document.addEventListener('DOMContentLoaded', function(){
    var form = document.getElementById('cf-form');
    if(!form) return;
    var seen = false;
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting && !seen){
          seen = true;
          qhTrack('form_view', { form_id: 'cf-form', form_location: 'contact' });
          io.disconnect();
        }
      });
    }, { threshold: 0.4 });
    io.observe(form);
  });

  /* ── Capture GA4 client_id for CRM tie-back (C-08) ──────────────────────
     Strategy: try window.gtag('get') first (works when GA4 Config tag
     exposes it). If window.gtag is not defined (new Google Tag type in
     GTM routes internally without exposing window.gtag), fall back to
     reading the _ga cookie which GA4 always sets after the first hit.
     Cookie format: GA1.<version>.<random>.<timestamp> → cid = last two parts.
     Stored on window.qhClientId + injected as hidden #cf-form field so
     Web3Forms forwards the cid to the CRM. */
  function qhInjectCid(cid) {
    if (!cid) return;
    window.qhClientId = cid;
    var form = document.getElementById('cf-form');
    if (form && !form.querySelector('input[name="ga_client_id"]')) {
      var hi = document.createElement('input');
      hi.type = 'hidden';
      hi.name = 'ga_client_id';
      hi.value = cid;
      form.appendChild(hi);
    }
  }
  setTimeout(function(){
    /* Primary: gtag('get') — works when window.gtag is defined */
    if (typeof window.gtag === 'function') {
      try { window.gtag('get', 'G-PMSJHJ679P', 'client_id', qhInjectCid); } catch(_){}
      return;
    }
    /* Fallback: read _ga cookie — set by GA4 after first collect hit */
    var m = document.cookie.match(/_ga=GA\d+\.\d+\.(\d+\.\d+)/);
    if (m) { qhInjectCid(m[1]); return; }
    /* Last resort: retry once more after another 2s (cookie may not be set yet) */
    setTimeout(function(){
      var m2 = document.cookie.match(/_ga=GA\d+\.\d+\.(\d+\.\d+)/);
      if (m2) qhInjectCid(m2[1]);
    }, 2000);
  }, 1500);
})();

/* ── Per-page lead/audit form (.qh-lead-form) ───────────────────────────────
   One delegated handler powers the audit-form CTA on every service page.
   Submits to Web3Forms (same access key as the contact form). On success,
   the form-card swaps to a confirmation block. On failure, a WhatsApp
   fallback is offered so the lead never disappears. */
(function(){
  var WA_NUMBER = '918147410751';
  var W3F_KEY = '9d24ab4d-33de-4076-9f42-77aab943b9ab';

  function fields(form) {
    var out = {};
    Array.prototype.forEach.call(form.querySelectorAll('[data-field]'), function(el){
      var key = el.getAttribute('data-field');
      if (el.type === 'checkbox') out[key] = el.checked;
      else out[key] = (el.value || '').trim();
    });
    return out;
  }
  function validate(form) {
    var ok = true;
    Array.prototype.forEach.call(form.querySelectorAll('[data-required]'), function(el){
      var group = el.closest('.form-group');
      var val = (el.type === 'checkbox') ? el.checked : (el.value || '').trim();
      var valid = !!val;
      if (el.type === 'email') valid = valid && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      el.setAttribute('aria-invalid',String(!valid));
      if (group) {
        group.classList.remove('has-error','is-valid');
        group.classList.add(valid ? 'is-valid' : 'has-error');
      }
      if (!valid) ok = false;
    });
    return ok;
  }
  function buildWaUrl(data) {
    var msg = "Hi, I'd like a free YouTube audit"
      + (data.hospital ? ' for ' + data.hospital : '')
      + '. ' + (data.name ? 'My name is ' + data.name + '. ' : '')
      + (data.phone ? 'Best number: ' + data.phone + '. ' : '')
      + 'Looking forward to hearing from you!';
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
  }
  function showSuccess(form, data) {
    // Fire Google Ads conversion event
    if (typeof gtag === 'function') {
      gtag('event', 'conversion', {
        'send_to': 'AW-18175807482/iCh7CKmol7AcEPqf89pD',
        'value': 1.0,
        'currency': 'INR'
      });
    }
    var card = form.closest('.form-card');
    if (!card) return;
    var name = (data.name || '').split(' ')[0];
    var greeting = name ? 'Thanks, ' + name + '.' : 'You\'re in.';
    var hospitalLine = data.hospital ? ' for <strong>' + data.hospital + '</strong>' : '';
    card.innerHTML =
      '<div style="text-align:center;padding:8px 0;">'
      + '<div style="width:56px;height:56px;border-radius:50%;background:var(--rust-pale);color:var(--accent-text);display:flex;align-items:center;justify-content:center;font-size:28px;margin:0 auto 16px;">✓</div>'
      + '<div style="font-family:\'Source Serif 4\',serif;font-size:26px;font-weight:700;line-height:1.15;color:var(--ink);margin-bottom:10px;">' + greeting + '</div>'
      + '<p style="font-size:15px;color:var(--ink-light);line-height:1.65;max-width:340px;margin:0 auto 8px;">Your audit request' + hospitalLine + ' is confirmed.</p>'
      + '<p style="font-size:13px;color:var(--ink-light);line-height:1.6;max-width:320px;margin:0 auto 22px;">We\'ll review your digital presence and send a written report — specific to your specialty mix, city, and competitors — to <strong>' + (data.email || 'your inbox') + '</strong> within 5 business days.</p>'
      + '<a href="' + buildWaUrl(data) + '" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:8px;padding:13px 24px;border-radius:100px;background:var(--ink);color:#fff;text-decoration:none;font-size:13px;font-weight:600;margin-bottom:14px;">Message us on WhatsApp →</a>'
      + '<p style="font-family:var(--font-body);font-size:10px;color:var(--ink-light);text-transform:uppercase;letter-spacing:.1em;margin:0;">Report in 5 business days · No commitment</p>'
      + '</div>';
  }
  function showFallback(form, data, status) {
    var st = form.querySelector('.qh-lead-status');
    if (!st) return;
    st.innerHTML =
      '<div style="color:#b32424;margin-bottom:8px;">'
      + (status || 'Couldn\'t send right now.')
      + '</div>'
      + '<a href="' + buildWaUrl(data) + '" target="_blank" rel="noopener" style="color:var(--accent-text);font-weight:600;text-decoration:underline;text-underline-offset:3px;">Send via WhatsApp instead →</a>';
  }
  function submit(form) {
    var btn = form.querySelector('.qh-lead-submit');
    if (!btn || btn.disabled) return;
    if (!validate(form)) {
      var first = form.querySelector('.has-error');
      if (first) {
        var inp = first.querySelector('input,select,textarea');
        if (inp) inp.focus();
      }
      return;
    }
    var data = fields(form);
    var location = form.getAttribute('data-form-location') || 'unknown';

    btn.disabled = true;
    var origLabel = btn.innerHTML;
    btn.innerHTML = 'Sending…';

    window.qhTrack && qhTrack('form_attempt', {
      form_id: 'qh-lead-form', form_location: location, valid: true
    });

    var fd = new FormData();
    fd.append('access_key', W3F_KEY);
    fd.append('subject', 'New audit request from /' + location);
    fd.append('from_name', 'Qlarify Health Website');
    fd.append('Hospital', data.hospital || '');
    fd.append('Name', data.name || '');
    fd.append('Email', data.email || '');
    fd.append('Phone', data.phone || '');
    fd.append('Website', data.website || '');
    fd.append('Page', location);
    if (window.qhClientId) fd.append('ga_client_id', window.qhClientId);

    fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd })
      .then(function(r){ return r.json(); })
      .then(function(j){
        if (j && j.success) {
          window.qhTrack && qhTrack('lead_form_submit', {
            form_id: 'qh-lead-form', form_location: location, lead_type: 'audit_form'
          });
          showSuccess(form, data);
        } else {
          btn.disabled = false; btn.innerHTML = origLabel;
          showFallback(form, data, 'Something went wrong.');
          window.qhTrack && qhTrack('form_error', { form_id: 'qh-lead-form', error_type: 'api_failure' });
        }
      })
      .catch(function(){
        btn.disabled = false; btn.innerHTML = origLabel;
        showFallback(form, data, 'Network error.');
        window.qhTrack && qhTrack('form_error', { form_id: 'qh-lead-form', error_type: 'network_error' });
      });
  }

  /* Delegated click + blur listeners — work for forms injected dynamically too. */
  document.addEventListener('click', function(e){
    var btn = e.target.closest && e.target.closest('.qh-lead-submit');
    if (!btn) return;
    var form = btn.closest('.qh-lead-form');
    if (!form) return;
    e.preventDefault();
    submit(form);
  });
  document.addEventListener('blur', function(e){
    var el = e.target;
    if (!el || !el.matches || !el.matches('.qh-lead-form [data-required]')) return;
    var group = el.closest('.form-group');
    if (!group) return;
    var val = (el.type === 'checkbox') ? el.checked : (el.value || '').trim();
    var valid = !!val;
    if (el.type === 'email') valid = valid && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    el.setAttribute('aria-invalid',String(!valid));
    group.classList.remove('has-error','is-valid');
    group.classList.add(valid ? 'is-valid' : 'has-error');
  }, true);
})();

/* ── Audit form (#audit-form) ──────────────────────────────────────────────── */
(function(){
  var form = document.getElementById('audit-form');
  if (!form) return;

  document.getElementById('af-submit').addEventListener('click', function(e){
    e.preventDefault();
    var hospital = (document.getElementById('af-hospital').value||'').trim();
    var name     = (document.getElementById('af-name').value||'').trim();
    var city     = (document.getElementById('af-city').value||'').trim();
    var email    = (document.getElementById('af-email').value||'').trim();
    var consent  = document.getElementById('af-consent').checked;
    var challenge= (document.getElementById('af-challenge').value||'').trim();
    var ok = true;

    ['af-hospital','af-name','af-city','af-email'].forEach(function(id){
      var el = document.getElementById(id);
      var g  = el.closest('.form-group');
      var v  = (el.tagName==='SELECT'?el.value:el.value||'').trim();
      var valid = !!v;
      if(id==='af-email') valid = valid && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      el.setAttribute('aria-invalid',String(!valid));
      g.classList.toggle('has-error', !valid);
      if(!valid) ok = false;
    });
    var ce = document.getElementById('af-consent-error');
    ce.hidden = consent;ce.closest('.form-group').classList.toggle('has-error',!consent);document.getElementById('af-consent').setAttribute('aria-invalid',String(!consent));
    if(!consent) ok = false;
    if(!ok) return;

    var btn = document.getElementById('af-submit');
    btn.disabled = true;
    btn.textContent = 'Sending…';

    var fd = new FormData();
    fd.append('access_key', '9d24ab4d-33de-4076-9f42-77aab943b9ab');
    fd.append('subject', 'New Video ROI Audit request — ' + hospital);
    fd.append('from_name', 'Qlarify Health Website');
    fd.append('Hospital', hospital);
    fd.append('Name', name);
    fd.append('City', city);
    fd.append('Email', email);
    if (challenge) fd.append('Challenge', challenge);

    fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd })
    .then(function(r){ return r.json(); })
    .then(function(data){
      if (data && data.success) {
        form.hidden = true;
        document.getElementById('af-success').hidden = false;
        window.qhTrack && qhTrack('lead_form_submit',{ form_id:'audit-form', form_location:'audit', lead_type:'audit' });
      } else {
        btn.disabled = false;
        btn.textContent = 'Book your free Video ROI Audit →';
        document.getElementById('af-fallback').hidden = false;
      }
    })
    .catch(function(){
      btn.disabled = false;
      btn.textContent = 'Book your free Video ROI Audit →';
      document.getElementById('af-fallback').hidden = false;
    });
  });
})();

document.addEventListener('DOMContentLoaded', function(){
  var pg = document.querySelector('.page.active');
  if (pg) { placeTopLeadForm(pg); placeArticleCta(pg); }
});

/* qh-accessibility */
(function(){
  document.addEventListener('keydown',function(e){
    if(e.key!=='Escape')return;
    var open=document.querySelector('.has-dd.dd-open');
    if(open){var btn=open.querySelector('button');open.classList.remove('dd-open');setDropdownState(open,false);if(btn)btn.focus();}
    if(document.getElementById('nav-links').classList.contains('mobile-open'))closeMobile(true);
  });
  document.addEventListener('focusin',function(e){
    if(document.body.classList.contains('menu-open')&&!e.target.closest('#main-nav'))closeMobile(false);
  });
})();
