// AIVYRA language toggle: English (default) / বাংলা. Choice persists.
(function(){
  var KEY='aivyra-lang';
  var BN={
    'WORKSPACE':'ওয়ার্কস্পেস','Command Center':'কমান্ড সেন্টার','Departments':'বিভাগসমূহ',
    'Team':'টিম','Desks':'ডেস্কসমূহ','Projects & Tasks':'প্রজেক্ট ও কাজ','Meeting Room':'মিটিং রুম',
    'Main Website':'মূল ওয়েবসাইট','Login':'লগইন','Logout':'লগআউট','AIVYRA Workspace':'AIVYRA ওয়ার্কস্পেস',
    'Managing Director':'ব্যবস্থাপনা পরিচালক','Managing':'ব্যবস্থাপনা','Director':'পরিচালক',
    'ACTIVE PROJECTS':'সক্রিয় প্রজেক্ট','AIVYRA + main website':'AIVYRA + মূল ওয়েবসাইট',
    'TEAM MEMBERS':'টিম সদস্য','Team positions':'টিমের পদ','OPEN TASKS':'খোলা কাজ',
    'Live Project Board':'লাইভ প্রজেক্ট বোর্ড','COMPLETED':'সম্পন্ন','Completed and verified':'সম্পন্ন ও যাচাই করা',
    'AIVYRA VIRTUAL OFFICE':'AIVYRA ভার্চুয়াল অফিস','04 departments':'০৪টি বিভাগ','05 profiles':'০৫টি প্রোফাইল',
    'Executive Office':'নির্বাহী অফিস','Planning, coordination & support':'পরিকল্পনা, সমন্বয় ও সহায়তা',
    'Development':'ডেভেলপমেন্ট','Web apps, code & integrations':'ওয়েব অ্যাপ, কোড ও ইন্টিগ্রেশন',
    'Design Studio':'ডিজাইন স্টুডিও','UI, branding & creative work':'UI, ব্র্যান্ডিং ও সৃজনশীল কাজ',
    'Project Management':'প্রজেক্ট ব্যবস্থাপনা','Tasks, planning & delivery':'কাজ, পরিকল্পনা ও ডেলিভারি',
    'Employee Profiles':'কর্মীদের প্রোফাইল','💬 Message Ms Nahida ▸':'💬 Ms Nahida-কে মেসেজ ▸','💬 Message Ms Nora ▸':'💬 Ms Nora-কে মেসেজ ▸','💬 Message Mr Araf ▸':'💬 Mr Araf-কে মেসেজ ▸','💬 Message Ms Zara ▸':'💬 Ms Zara-কে মেসেজ ▸','💬 Message Mr Anveer ▸':'💬 Mr Anveer-কে মেসেজ ▸','Active':'সক্রিয়','Inactive':'নিষ্ক্রিয়','Vacation':'ছুটিতে',
    'Executive Director':'নির্বাহী পরিচালক','Chief Executive Officer':'প্রধান নির্বাহী কর্মকর্তা',
    'Project Manager':'প্রজেক্ট ম্যানেজার','UI/UX Designer':'UI/UX ডিজাইনার','Full-Stack Developer':'ফুল-স্ট্যাক ডেভেলপার',
    'Managing Director (MD)':'ব্যবস্থাপনা পরিচালক (MD)','Executive Director (ED)':'নির্বাহী পরিচালক (ED)',
    'Chief Executive Officer (CEO)':'প্রধান নির্বাহী কর্মকর্তা (CEO)',
    'Department:':'বিভাগ:','Responsibilities:':'দায়িত্ব:',
    'Executive direction under the MD, coordinating the CEO and departments, turning decisions into tasks and reporting progress to the MD.':'MD-এর অধীনে নির্বাহী পরিচালনা, CEO ও বিভাগগুলোর সমন্বয়, সিদ্ধান্তকে কাজে রূপ দেওয়া এবং MD-কে অগ্রগতি জানানো।',
    'Strategy, decision support, coordinating departments and reporting to the MD.':'কৌশল, সিদ্ধান্তে সহায়তা, বিভাগগুলোর সমন্বয় এবং MD-কে রিপোর্ট করা।',
    'Breaking projects into tasks, assigning work, tracking deadlines and preparing progress reports.':'প্রজেক্টকে কাজে ভাগ করা, কাজ বণ্টন, সময়সীমা দেখা এবং অগ্রগতির রিপোর্ট তৈরি।',
    'User interface design, user experience, visual identity and design specifications.':'ইউজার ইন্টারফেস ডিজাইন, ইউজার অভিজ্ঞতা, ভিজ্যুয়াল পরিচিতি ও ডিজাইনের নির্দেশনা।',
    'Frontend and backend development, database integration, debugging and implementation.':'ফ্রন্টএন্ড ও ব্যাকএন্ড ডেভেলপমেন্ট, ডাটাবেস ইন্টিগ্রেশন, ডিবাগিং ও বাস্তবায়ন।',
    'View responsibilities ▾':'দায়িত্ব দেখুন ▾','Hide responsibilities ▴':'দায়িত্ব লুকান ▴',
    'PENDING WORK BY PERSON':'ব্যক্তি অনুযায়ী বাকি কাজ','No pending work':'কোনো বাকি কাজ নেই',
    '🔒 Log in to view pending work':'🔒 বাকি কাজ দেখতে লগইন করুন',
    'WORK IN PROGRESS':'চলমান কাজ','Project Board':'প্রজেক্ট বোর্ড','COLLABORATION':'সহযোগিতা',
    'MD DECISIONS':'MD-এর সিদ্ধান্ত','Decision Log':'সিদ্ধান্তের খাতা',
    '🔒 Internal — please log in to view.':'🔒 অভ্যন্তরীণ — দেখতে লগইন করুন।',
    'No tasks yet.':'এখনো কোনো কাজ নেই।','No meeting notes yet.':'এখনো কোনো মিটিং নোট নেই।',
    'No decisions yet.':'এখনো কোনো সিদ্ধান্ত নেই।','No matches found.':'কিছু পাওয়া যায়নি।',
    'Team meeting':'টিম মিটিং','Done':'সম্পন্ন','In progress':'চলমান','Planned':'পরিকল্পিত',
    'INTELLIGENCE BEYOND LIMITS':'সীমার বাইরে বুদ্ধিমত্তা','✉ Email us':'✉ ইমেইল করুন',
    'Office Login':'অফিস লগইন','Email':'ইমেইল','Password':'পাসওয়ার্ড','Sign In':'সাইন ইন',
    'Signing in...':'সাইন ইন হচ্ছে...',
    'For the MD and team members only. Visitors can explore the office and chat with AIVYRA AI without logging in.':'শুধু MD ও টিম সদস্যদের জন্য। ভিজিটররা লগইন ছাড়াই অফিস দেখতে ও AIVYRA AI-এর সঙ্গে কথা বলতে পারবেন।'
  };
  var EN={}; Object.keys(BN).forEach(function(k){EN[BN[k]]=k;});
  var lang='en';
  try{ lang=localStorage.getItem(KEY)==='bn'?'bn':'en'; }catch(e){}
  var applying=false;
  function trText(s,map){
    var t=s.trim(); if(!t) return s;
    if(map[t]) return s.replace(t,map[t]);
    var out=s;
    // dynamic fragments
    if(map===BN){
      out=out.replace(/(\d+) pending/,'$1টি বাকি').replace('Attendees:','উপস্থিত:');
    }else{
      out=out.replace(/(\d+)টি বাকি/,'$1 pending').replace('উপস্থিত:','Attendees:');
    }
    return out;
  }
  function apply(){
    applying=true;
    var map=lang==='bn'?BN:EN;
    var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{
      acceptNode:function(n){
        var p=n.parentElement;
        if(!p||p.closest('.aivyra-chat-box')||p.closest('#langToggle')||p.tagName==='SCRIPT'||p.tagName==='STYLE') return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }});
    var nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function(n){ var v=trText(n.nodeValue,map); if(v!==n.nodeValue) n.nodeValue=v; });
    var ph=document.getElementById('meetingSearch');
    if(ph) ph.placeholder=lang==='bn'?'মিটিং ও সিদ্ধান্ত খুঁজুন...':'Search meetings & decisions...';
    var lp=document.getElementById('loginPassword');
    if(lp) lp.placeholder=lang==='bn'?'পাসওয়ার্ড':'Password';
    document.documentElement.lang=lang==='bn'?'bn':'en';
    document.querySelectorAll('#langToggle button').forEach(function(b){
      var on=b.dataset.lang===lang;
      b.classList.toggle('on',on); b.setAttribute('aria-pressed',on?'true':'false');
    });
    applying=false;
  }
  function setLang(l){
    lang=l==='bn'?'bn':'en';
    try{ localStorage.setItem(KEY,lang); }catch(e){}
    apply();
  }
  document.querySelectorAll('#langToggle button').forEach(function(b){
    b.addEventListener('click',function(){ setLang(b.dataset.lang); });
  });
  // Re-apply when office.js renders dynamic content (desks, board, status, login)
  var timer=null;
  new MutationObserver(function(){
    if(applying) return;
    clearTimeout(timer); timer=setTimeout(apply,60);
  }).observe(document.body,{childList:true,subtree:true,characterData:true});
  apply();
})();
