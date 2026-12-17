// AIVYRA Messenger (free version): chat UI ready, AI brain connects with a free API key later
(function(){
  const btn=document.createElement('button');btn.className='aivyra-chat-fab';btn.setAttribute('aria-label','Open AIVYRA AI chat');
  btn.innerHTML='<img src="data:image/webp;base64,UklGRnIEAABXRUJQVlA4IGYEAAAQFwCdASqAAIAAPpFInUqlpKKhpxko0LASCWUA1lE9/y4NWFCsbkZ6xLDrVa/GoSWX9d4xt+/1T7BI6pJgENWoqQJ4gJeL9e+phqK11uyv+/eXKF1ULFYUDP4ZBNNft9CMqMJHNMKUte49iEIYjzN7l+E47H2KCl5sv6jzRdhRFXhlqh0Xjhdy5DU8df1cqDZfPMDkkqaSmEOcLtbCesdyeVclqTP13AqeelRYG+rqOc2ckCune8qWqdzip0aKPDSgAP75vf8/J6IL/x7/hOByLZL+4hzWc1Ed1J4ZaPjn9OXjaMR9bqIsvqHrtpmXZ+LqPOOO8vfgGvlmY6KrgoxvdpqoLMPBEPVThNu2L+A1vDOTanxWAhzLV+8gOaV0ppP0PA8nklodHgr6fkPSqzPSAMCujfT4J7XtuzeL2FORf5GXC+60g1FOskmYAfrx8IMAwOx2Xw85krKuZ6AE7VCO+9q9GBCX1WmpXy0kIjXRq0wXQ9tvkqrxcAFuN/tJgRDhSyI/VWGHdoFd6ScdhProB2LPoRlKbe6TCxHJ2aMEPpfFMhNpQsh/0O+mJN4XHHob8+nOPhqB9Jem5tR1M9bqc/eqfbiFImnhBD6sBMz7Eek3ZdeEQWaKOd8dpHTCiIGB60ZmVRcjohmbLDERMQA6WOzKbI3tfMgzVQDKZhoBvO6KuREv2o01vuw8u3HslEN4FwI0F2CTaVCVeJKpFMXD3hNAkR9XxwABt3D9pkaImtNv5vGrFszrQ/S2zCvz9oweRWkL9YgBE4Rt6IxrBiIDNYXwmx3R9gDBzw+7Ne5PYvYIKz9OZa68oVuQA39fRYXpe7a44YT5pY5SlHYNHUMqI//LTbfJnHmHtgqiHjBWiPGLMo6Q3vW+2B7TPErzmcH9gFfFlXfs8DbYIdRmRzXqgKvMRDAw9c7LWhNb7G4IWaL5MpfIz6GM0JP5o19nUNx3Rm/WNDGVFnFJ+LkMgVTRA/A5VUgiNdsRqgIyYQ8qQeO2KY79EzXkO5LgOlgdQlo1Y+xTgl9qA/dLVR4XTN5GoDr6dsGiKCFf7N5V38S6evJLCd07GMFzxLQa5dmQ8+/MXuO5DsSGpO7fagKvNVpdmylA+HPEFIIiF4zJtWV48SlJQWs2W3EsiyNGEXA0z72xNbx6rai1IAEhn2B3fjmqeZuzutK3ptOn0JK5EuAp/1+DmqyrTwA6HTFnQxw4MslLCdQQihNgYXag5gTElRmQAcv22gdHyB+/c52bciZkxoqlsk/7yYMkBf4a1XrPEzMvAOO1EzMr93hpKtDWMsSyYfDSFhQYjdNeypoWGFKdVIBs/VUTrLranh2r7ZAZkXl4m2xXQHEfPZKHi7YdF2rRPm+Y6vFe3DrzatCAWb7ADymYb+MJ5GYXQMe3yjc7Uf5PrdAY/W4iFcN5Mwl/eqhf9XBpdUwJkzQT6FvriQZBSyRCw2QkttbR5uIenVeAiuclYo5fzUybuDuCSC+ALB3HY44QSAAA" alt="AIVYRA" style="width:44px;height:44px;border-radius:50%;display:block">';
  btn.style.cssText='position:fixed;right:16px;bottom:16px;z-index:999;background:transparent;border:0;border-radius:50%;padding:0;box-shadow:0 10px 30px rgba(0,0,0,.35);cursor:pointer';
  const box=document.createElement('div');box.className='aivyra-chat-box';const st=document.createElement('style');st.textContent='body.light .aivyra-chat-box{background:#ffffff!important;color:#12211b!important;border-color:rgba(11,107,79,.35)!important}body.light .aivyra-chat-box .msg-ai{background:#eef3f0!important;color:#12211b!important}body.light .aivyra-chat-box #msgInput{background:#ffffff!important;color:#12211b!important;border-color:rgba(11,107,79,.4)!important}body.light .aivyra-chat-box .msg-chip{color:#8a6d1f!important}';document.head.appendChild(st);
  box.style.cssText='position:fixed;right:12px;bottom:76px;z-index:999;width:min(320px,calc(100vw - 24px));height:min(360px,52dvh);background:#0f1c2e;color:#e8f2ff;border:1px solid rgba(255,255,255,.15);border-radius:16px;display:none;flex-direction:column;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.45)';
  box.innerHTML='<div style="padding:12px 14px;background:#0b6b4f;font-weight:800"><span id="msgTitle">AIVYRA AI</span><button id="msgClose" style="float:right;background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer;line-height:1">✕</button></div><div id="msgList" style="flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:8px"></div><div style="display:flex;gap:8px;padding:10px"><input id="msgInput" placeholder="Write a message..." style="flex:1;min-width:0;box-sizing:border-box;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:#13263d;color:#fff;padding:10px"><button id="msgSend" style="background:#d4af37;border:0;border-radius:10px;padding:10px 14px;font-weight:800;cursor:pointer">Send</button></div>';
  document.body.appendChild(btn); document.body.appendChild(box);
  const list=box.querySelector('#msgList'), input=box.querySelector('#msgInput'), title=box.querySelector('#msgTitle');
  function isBn(){return document.documentElement.lang==='bn'||localStorage.getItem('aivyra-lang')==='bn';}
  function applyChatLang(){
    const bn=isBn();
    input.placeholder=currentRole?(bn?(' '+currentName+'-কে লিখুন...').trim():('Write to '+currentName+'...')):(bn?'বার্তা লিখুন...':'Write a message...');
    const sendBtn=box.querySelector('#msgSend'); if(sendBtn) sendBtn.textContent=bn?'পাঠান':'Send';
    document.querySelectorAll('.msg-chip[data-en]').forEach(c=>{c.textContent=bn?c.dataset.bn:c.dataset.en;});
  }
  let lastLang=isBn()?'bn':'en';
  setInterval(()=>{const l=isBn()?'bn':'en'; if(l!==lastLang){lastLang=l; applyChatLang();}},600);
  let currentRole=null, currentName='AIVYRA AI';
  const histories={};
  function saveHistory(){histories[currentRole||'generic']=list.innerHTML;}
  function openChat(role,name,roleTitle,greeting){
    saveHistory(); currentRole=role; currentName=name;
    title.textContent=role?(name+' — '+roleTitle):'AIVYRA AI';
    applyChatLang();
    box.style.display='flex';btn.style.display='none';
    const key=role||'generic';
    if(histories[key]){list.innerHTML=histories[key];list.querySelectorAll('button.msg-chip').forEach(c=>{c.onclick=()=>{c.parentElement.style.display='none';input.value=c.textContent;send();};});}
    else{list.innerHTML='';add(greeting,false);if(!role)list.appendChild(chips);}
    if(role){list.querySelectorAll('.team-chips').forEach(e=>e.remove());list.appendChild(makeTeamChips());}
    list.scrollTop=list.scrollHeight; input.focus();
  }
  function isLoggedIn(){try{const sess=JSON.parse(sessionStorage.getItem('aivyra-session')||'null');return !!(sess&&sess.access_token);}catch(e){return false;}}
  function requireLogin(){
    box.style.display='none';btn.style.display='block';
    const panel=document.getElementById('loginPanel');
    if(panel){panel.style.display='flex';const em=document.getElementById('loginEmail');if(em)em.focus();}
  }
  function updateTeamHints(){
    const logged=isLoggedIn();
    document.querySelectorAll('.profile-card[data-chat-role] .profile-hint').forEach(function(h){
      if(!h.dataset.name){const m=h.textContent.match(/Message (.+?)\s*▸/)||h.textContent.match(/(Ms Nahida|Ms Nora|Mr Araf|Ms Zara|Mr Anveer)/);if(m)h.dataset.name=m[1];}
      const name=h.dataset.name||'';
      const bn=document.documentElement.lang==='bn'||localStorage.getItem('aivyra-lang')==='bn';
      h.textContent=logged?('💬 Message '+name+' ▸'):(bn?'🔒 লগইন করে মেসেজ করুন':'🔒 Login to message '+name);
    });
    if(currentRole&&!logged&&box.style.display!=='none'){box.style.display='none';currentRole=null;currentName='AIVYRA AI';title.textContent='AIVYRA AI';}
  }
  window.openTeamChat=function(role,name,roleTitle){
    if(!isLoggedIn()){requireLogin();return;}
    openChat(role,name,roleTitle,'Hello MD Sir, I am '+name+'.');
  };
  setInterval(updateTeamHints,1000); updateTeamHints();
  window.openOfficeChat=function(){openChat(null,'AIVYRA AI','','আসসালামু আলাইকুম। আমি AIVYRA VIRTUAL OFFICE এর AI প্রতিনিধি। আপনাকে কি সহযোগিতা করতে পারি, স্যার।');};
  function fmt(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');}
  function add(text,me){
    const d=document.createElement('div');
    d.className=me?'msg-me':'msg-ai';
    d.innerHTML=fmt(text);
    d.style.cssText='max-width:85%;padding:9px 12px;border-radius:14px;font-size:14px;line-height:1.5;'+(me?'align-self:flex-end;background:#0b6b4f;color:#fff':'align-self:flex-start;background:#1b3350');
    list.appendChild(d); list.scrollTop=list.scrollHeight;
  }
  add('আসসালামু আলাইকুম। আমি AIVYRA VIRTUAL OFFICE এর AI প্রতিনিধি। আপনাকে কি সহযোগিতা করতে পারি, স্যার।',false);
  const chips=document.createElement('div');
  chips.style.cssText='display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start;max-width:95%';
  [['I want a website','ওয়েবসাইট বানাতে চাই'],['I want an application','অ্যাপ্লিকেশন বানাতে চাই'],['I want an AI assistant','AI অ্যাসিস্ট্যান্ট চাই'],['What services do you offer?','আপনারা কী কী কাজ করেন?']].forEach(pair=>{
    const t=pair[1];
    const c=document.createElement('button');c.className='msg-chip';c.dataset.en=pair[0];c.dataset.bn=pair[1];
    c.textContent=isBn()?pair[1]:pair[0];
    c.style.cssText='background:transparent;border:1px solid #d4af37;color:#e8c766;border-radius:999px;padding:6px 12px;font-size:13px;cursor:pointer';
    c.onclick=()=>{chips.style.display='none';input.value=t;send();};
    chips.appendChild(c);
  });
  const em=document.createElement('a');em.className='msg-chip';em.href='mailto:hello.hasanalamin@gmail.com';em.textContent='✉ Email us';em.style.cssText='background:transparent;border:1px solid #d4af37;color:#e8c766;border-radius:999px;padding:6px 12px;font-size:13px;cursor:pointer;text-decoration:none';chips.appendChild(em);
  list.appendChild(chips); applyChatLang();
  function makeTeamChips(){
    const bn=document.documentElement.lang==='bn'||localStorage.getItem('aivyra-lang')==='bn';
    const items=bn?[['তোমার কাজ কী?','তোমার কাজ কী?'],['আমার বাকি কাজ','আমার বাকি কাজ'],['বোর্ড রিপোর্ট','বোর্ড রিপোর্ট'],['রিপোর্ট দাও','রিপোর্ট দাও']]:[['What is your work?','What is your work?'],['My pending work','My pending work'],['Board report','Board report'],['Give report','Give me a report.']];
    const wrap=document.createElement('div');wrap.className='team-chips';
    wrap.style.cssText='display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start;max-width:95%';
    items.forEach(function(pair){
      const c=document.createElement('button');c.className='msg-chip team-chip';c.textContent=pair[0];
      c.style.cssText='background:transparent;border:1px solid #d4af37;color:#e8c766;border-radius:999px;padding:6px 12px;font-size:13px;cursor:pointer';
      c.onclick=()=>{wrap.style.display='none';input.value=pair[1];send(true);};
      wrap.appendChild(c);
    });
    return wrap;
  }

  function isWorkAssignment(v){
    const t=v.trim().toLowerCase();
    if(!t) return false;
    const casual=/(ঘুম|শুভ রাত্রি|বিদায়|বিদায়|আল্লাহ হাফেজ|good ?night|goodbye|\bbye\b|কেমন আছ|ধন্যবাদ|thank|আসসালামু|সালাম|assalamu|salam|রিপোর্ট দাও|give me a report|give report)/i;
    const work=/(কাজটা|কাজটি|এই কাজ|নতুন কাজ|task|project|প্রজেক্ট|বানাও|বানিয়ে দাও|বানিয়ে দাও|তৈরি কর|তৈরী কর|ডিজাইন কর|আপডেট কর|ঠিক করে দাও|ঠিক কর|চেক কর|যাচাই কর|লিখে দাও|যোগ কর|বসিয়ে দাও|বসিয়ে দাও|সেভ কর|শুরু কর|শেষ কর|সম্পূর্ণ কর|পাঠিয়ে দাও|পাঠিয়ে দাও|\b(make|create|build|design|update|fix|prepare|deploy|assign)\b)/i;
    if(casual.test(t)&&!work.test(t)) return false;
    if(/^(হাই|হ্যালো|hello|hi|ঠিক আছে|ওকে|ok|okay|হুম|✅|👍)[\s!.।]*$/i.test(t)) return false;
    if(/[?？]\s*$/.test(t)&&!/(করে দাও|বানিয়ে দাও|বানিয়ে দাও|ঠিক করে দাও)/.test(t)) return false;
    return work.test(t);
  }
  function fixSpelling(t){return t.replace(/হ্যা(?![ঁং])/g,'হ্যাঁ').replace(/কি বুঝতে পারছেন/g,'কী বুঝতে পারছেন').replace(/উওর/g,'উত্তর').replace(/দায়িত্ব/g,'দায়িত্ব').replace(/সাক্ষাৎকার/g,'সাক্ষাৎ').replace(/মহোদয়/g,'মহোদয়').replace(/বুঝতেছি/g,'বুঝতে পারছি').replace(/ঠিকাছে/g,'ঠিক আছে').replace(/জ্বي/g,'জি').replace(/MD Mr\. Hasan Alamin মহোদয়/g,'Mr. Hasan Alamin মহোদয়');}
  function qatarNow(){try{return new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Qatar',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date());}catch(e){return '';}}
  function cleanGenericReply(text,userText){
    let t=fixSpelling(String(text||'').split('\n').filter(l=>!/^\s*[*\-•]/.test(l)).join(' ').replace(/\*\*/g,'').trim());
    const userSalam=/(আসসালামু|সালাম|assalamu|salam)/i.test(userText);
    if(!userSalam) t=t.replace(/^(ওয়ালাইকুমুস সালাম|ওয়ালাইকুমুস সালাম|ওয়ালাইকুম আসসালাম|আসসালামু আলাইকুম)[,،!।\s]*/,'').trim();
    const parts=t.replace(/Mr\./g,'Mr').match(/[^।.!?]+[।.!?]+/g);
    if(parts&&parts.length>2) t=parts.slice(0,2).join(' ').trim().replace(/\bMr Hasan/g,'Mr. Hasan');
    return t||'দুঃখিত, আবার বলুন।';
  }
  function cleanTeamReply(text,userText){
    let t=fixSpelling(String(text||'').split('\n')[0].trim());
    t=t.replace(/MD Sir,?\s*Mr\.?\s*Hasan Alamin মহোদয়/g,'Mr. Hasan Alamin মহোদয়');
    t=t.replace(/MD\s+Mr\.?\s*Hasan Alamin মহোদয়/g,'Mr. Hasan Alamin মহোদয়');
    t=t.replace(/Mr Hasan Alamin মহোদয়/g,'Mr. Hasan Alamin মহোদয়');
    const userSalam=/(আসসালামু|সালাম|assalamu|salam)/i.test(userText);
    if(!userSalam) t=t.replace(/^(ওয়ালাইকুমুস সালাম|ওয়ালাইকুমুস সালাম|ওয়ালাইকুম আসসালাম|আসসালামু আলাইকুম)[,،!।\s]*/,'').trim();
    const bye=/(ঘুম|শুভ রাত্রি|বিদায়|বিদায়|আল্লাহ হাফেজ|good ?night|goodbye|\bbye\b)/i.test(userText);
    if(bye){
      t=t.replace(/কেমন আছেন\s*\??/g,'').replace(/how are you\s*\??/gi,'').trim();
      if(t.length<3) t=/[\u0980-\u09FF]/.test(userText)?'শুভ রাত্রি, MD Sir।':'Good night, MD Sir.';
    }
    const protectedT=t.replace(/Mr\./g,'Mr');
    const m=protectedT.match(/^[^।.!?]+[।.!?]/);
    if(m) t=m[0].trim().replace(/\bMr Hasan/g,'Mr. Hasan');
    if(t) t=t.charAt(0).toUpperCase()+t.slice(1);
    return t||'ঠিক আছে, MD Sir।';
  }

  const TEAM={sara:{name:'Ms Nahida',title:'Executive Director (ED)',owner:'Ms Nahida (ED)',legacy:['Ms Sara (ED)','Ms Sara'],duty:'অফিস পরিচালনা ও MD Sir-এর নির্দেশ বাস্তবায়ন'},nora:{name:'Ms Nora',title:'Chief Executive Officer (CEO)',owner:'Ms Nora (CEO)',duty:'টিমের কাজের তদারকি ও প্রজেক্ট এগিয়ে নেওয়া'},araf:{name:'Mr Araf',title:'Project Manager',owner:'Mr Araf',duty:'প্রজেক্ট পরিকল্পনা ও কাজের অগ্রগতি দেখা'},jara:{name:'Ms Zara',title:'UI/UX Designer',owner:'Ms Zara',duty:'ওয়েবসাইট ও অ্যাপের ডিজাইন'},anveer:{name:'Mr Anveer',title:'Full-Stack Developer',owner:'Mr Anveer',duty:'ওয়েবসাইট, অ্যাপ ও ডেটাবেস তৈরি'}};
  const RATES='Basic Website BDT 15,000 / QAR 450 / USD 125 থেকে, Business Website BDT 30,000 / QAR 900 / USD 250 থেকে, Dashboard/Web App BDT 60,000 / QAR 1,800 / USD 500 থেকে, AI Chatbot BDT 25,000 / QAR 750 / USD 210 থেকে, Monthly Maintenance BDT 5,000 / QAR 150 / USD 40। চূড়ান্ত দাম প্রজেক্ট অনুযায়ী Mr. Hasan Alamin মহোদয় নিশ্চিত করবেন।';
  function sess(){try{return JSON.parse(sessionStorage.getItem('aivyra-session')||'null');}catch(e){return null;}}
  async function sb(path,method,body,auth){
    const ss=sess(); const key='sb_publishable_EuPBlIzVy4ztbWnml3KEag_WinN7S5a';
    const r=await fetch('https://rtevxoywkcvbprafkhxr.supabase.co/rest/v1/'+path,{method:method||'GET',headers:{'Content-Type':'application/json','apikey':key,'Authorization':'Bearer '+((auth&&ss&&ss.access_token)||key),'Prefer':'return=representation'},body:body?JSON.stringify(body):undefined});
    if(!r.ok) throw new Error('save failed');
    return r.status===204?null:r.json().catch(()=>null);
  }
  async function boardTool(kind){
    const tasks=await sb('aivyra_tasks?select=*&order=id.asc','GET',null,true);
    const me=TEAM[currentRole];
    if(kind==='mine'){
      const mine=tasks.filter(t=>t.status!=='Done'&&(t.owner===me.owner||t.owner===me.name||(me.legacy||[]).includes(t.owner)));
      return mine.length?('MD Sir, আমার বাকি কাজ '+mine.length+'টি: '+mine.slice(0,3).map(t=>t.title).join('; ')+(mine.length>3?'। আরও আছে।':'।')):'MD Sir, আমার কোনো বাকি কাজ নেই।';
    }
    const open=tasks.filter(t=>t.status!=='Done').length, done=tasks.filter(t=>t.status==='Done').length;
    return 'MD Sir, বোর্ডে বাকি কাজ '+open+'টি, সম্পন্ন '+done+'টি।';
  }
  function localReply(v){
    const t=v.trim(), low=t.toLowerCase(), bn=/[\u0980-\u09FF]/.test(t);
    if(/(আসসালামু|assalamu)/i.test(t)&&t.length<40) return bn?'ওয়ালাইকুমুস সালাম, MD Sir।':'Wa alaikumus salam, MD Sir.';
    if(/(শুভ রাত্রি|good ?night|বিদায়|বিদায়|আল্লাহ হাফেজ|goodbye)/i.test(t)) return bn?'শুভ রাত্রি, MD Sir।':'Good night, MD Sir.';
    if(currentRole){
      const me=TEAM[currentRole];
      if(/(তুমি কে|আপনি কে|তোমার নাম|your name|who are you|তোমার পদ|your (post|role|title))/i.test(t)) return bn?('MD Sir, আমি '+me.name+', '+me.title+'।'):('MD Sir, I am '+me.name+', '+me.title+'.');
      if(/(আমি কে|who am i|আমাকে চিন|চেনো|recogn)/i.test(t)) return bn?'আপনি Mr. Hasan Alamin মহোদয়, আমাদের MD Sir।':'You are Mr. Hasan Alamin, our MD Sir.';
      if(/(ms nahida|মিস নাহিদা).*(কে|পদ|who|role)|নাহিদা.*(এডি|ed)/i.test(t)) return 'Ms Nahida আমাদের Executive Director (ED), MD Sir।';
      if(/(তোমার কাজ কী|তোমার কাজ কি|what is your work|your duty|দায়িত্ব কী)/i.test(t)) return 'MD Sir, আমার দায়িত্ব '+me.duty+'।';
      if(/(রেট|দাম|price|rate|cost)/i.test(t)) return RATES;
    } else {
      if(/(রেট|দাম|price|rate|cost|কত টাকা)/i.test(t)) return RATES;
      if(/(টিম|team|কে কে|কর্মী)/i.test(t)) return 'আমাদের টিম: Ms Nahida (ED), Ms Nora (CEO), Mr Araf (Project Manager), Ms Zara (UI/UX Designer), Mr Anveer (Full-Stack Developer)।';
      if(/(মালিক|owner|md কে|who is.*md)/i.test(t)) return 'AIVYRA-র মালিক ও MD হলেন Mr. Hasan Alamin মহোদয়, আর Ms Nahida হলেন ED।';
      if(/(সার্ভিস|service|কী কী কাজ|কি কি কাজ|what.*offer)/i.test(t)) return 'আমরা ওয়েবসাইট, অ্যাপ্লিকেশন ও পারসোনাল বা অফিসিয়াল AI অ্যাসিস্ট্যান্ট বানাই। কোনটা লাগবে বলুন, রেট জানিয়ে দিচ্ছি।';
    }
    return null;
  }
  async function send(skipSave){
    if(currentRole&&!isLoggedIn()){requireLogin();return;}
    const v=input.value.trim(); if(!v) return;
    chips.style.display='none';
    add(v,true); input.value='';
    // Free authenticated tools + deterministic replies (no AI cost, no internal change by visitors)
    try{
      if(currentRole&&/^(আমার বাকি কাজ|my pending work)$/i.test(v.trim())){add(await boardTool('mine'),false);return;}
      if(currentRole&&/^(বোর্ড রিপোর্ট|board report|রিপোর্ট দাও|give me a report\.?)$/i.test(v.trim())){add(await boardTool('report'),false);return;}
      const noteM=currentRole&&v.match(/^(?:নোট|note)\s*[:：]\s*(.+)$/i);
      if(noteM){await sb('aivyra_notes','POST',{text:TEAM[currentRole].name+': '+noteM[1].slice(0,500)},true);add('✅ নোট সেভ হয়েছে, MD Sir।',false);if(window.aivyraReloadBoard)window.aivyraReloadBoard();return;}
      const decM=currentRole&&v.match(/^(?:সিদ্ধান্ত|decision)\s*[:：]\s*(.+)$/i);
      if(decM){await sb('aivyra_decisions','POST',{text:decM[1].slice(0,500)},true);add('✅ সিদ্ধান্ত সেভ হয়েছে, MD Sir।',false);if(window.aivyraReloadBoard)window.aivyraReloadBoard();return;}
      const doneM=currentRole&&v.match(/^(?:সম্পন্ন|done)\s*[:：]\s*(.+)$/i);
      if(doneM){
        const tasks=await sb('aivyra_tasks?select=*&order=id.asc','GET',null,true);const me=TEAM[currentRole];
        const hit=tasks.find(t=>t.status!=='Done'&&(t.owner===me.owner||t.owner===me.name||(me.legacy||[]).includes(t.owner))&&t.title.toLowerCase().includes(doneM[1].trim().toLowerCase()));
        if(!hit){add('MD Sir, এই নামে আমার বাকি কাজ পাইনি।',false);return;}
        await sb('aivyra_tasks?id=eq.'+hit.id,'PATCH',{status:'Done'},true);add('✅ সম্পন্ন হিসেবে সেভ হয়েছে, MD Sir।',false);if(window.aivyraReloadBoard)window.aivyraReloadBoard();return;
      }
      if(!currentRole&&/(সাক্ষাৎ|মিটিং|meeting|appointment)/i.test(v)){
        const hasTime=/(\d|সকাল|দুপুর|বিকেল|সন্ধ্যা|রাত|am|pm)/i.test(v);
        const reply=hasTime?'ধন্যবাদ। আপনার নাম, কাজের বিষয় ও পছন্দের তারিখ-সময় পেয়েছি; অফিস সময় সকাল ১০টা–রাত ৮টা (কাতার)। তথ্য Mr. Hasan Alamin মহোদয়ের কাছে পাঠানো হয়েছে, সাক্ষাৎ তাঁর অনুমোদনের পরই নিশ্চিত হবে।':'সাক্ষাতের জন্য আপনার নাম, কাজের বিষয় ও পছন্দের তারিখ-সময় লিখুন। অফিস সময় সকাল ১০টা–রাত ৮টা (কাতার), ব্যক্তিগত নম্বর দেওয়া হয় না।';
        add(reply,false);sb('aivyra_messages','POST',{message:'[Meeting request] '+v,reply:reply},false).catch(()=>{});return;
      }
      const local=localReply(v);
      if(local){add(local,false);if(!currentRole)sb('aivyra_messages','POST',{message:v,reply:local},false).catch(()=>{});return;}
    }catch(e){add('দুঃখিত, টুলটা এখন কাজ করছে না। লগইন আছে কিনা দেখুন।',false);return;}
    let savedNote='';
    if(currentRole&&!skipSave&&isWorkAssignment(v)){
      let sess=null; try{sess=JSON.parse(sessionStorage.getItem('aivyra-session')||'null');}catch(e){}
      if(sess&&sess.access_token){
        const owners={sara:'Ms Nahida (ED)',nora:'Ms Nora (CEO)',araf:'Mr Araf',jara:'Ms Zara',anveer:'Mr Anveer'};
        try{
          const tr=await fetch('https://rtevxoywkcvbprafkhxr.supabase.co/rest/v1/aivyra_tasks',{method:'POST',headers:{'Content-Type':'application/json','apikey':'sb_publishable_EuPBlIzVy4ztbWnml3KEag_WinN7S5a','Authorization':'Bearer '+sess.access_token,'Prefer':'return=representation'},body:JSON.stringify({title:v.slice(0,300),owner:owners[currentRole]||currentName,status:'Planned'})});
          if(tr.ok){savedNote='✅ Saved to Project Board under '+currentName+' (pending).'; if(window.aivyraReloadBoard)window.aivyraReloadBoard();}
          else savedNote='⚠️ Could not save to Project Board. Please check login.';
        }catch(e){savedNote='⚠️ Could not save to Project Board.';}
      } else savedNote='🔒 Log in first — then assigned work will be saved to the Project Board.';
    }
    add('...',false);
    try{
      const hist=Array.from(list.querySelectorAll('.msg-me,.msg-ai')).slice(-7,-1).map(e=>(e.className==='msg-me'?'MD: ':'You: ')+e.textContent.trim()).join(' | ');
      const now=qatarNow(); const hour=parseInt(now)||12; const isDay=hour>=5&&hour<19;
      const common=' Answer ONLY what was asked, in his language, correct Bengali spelling (হ্যাঁ not হ্যা). Short: 1-2 sentences max, no lecture, no list, never repeat the same point or add unrelated lines. Use conversation history to answer follow-ups sensibly; never reply just হ্যাঁ to a what/why question. Current Qatar time '+now+' ('+(isDay?'daytime':'night')+'): greeting must match time — never say শুভ রাত্রি/good night in daytime; if he says rest in daytime, just acknowledge rest. NEVER give salam first; reply to salam only if he gave salam first. After goodbye, only say bye, no new greeting or how-are-you. History: '+hist+' Latest: ';
      const instr=currentRole?('[Instruction: You are '+TEAM[currentRole].name+', '+TEAM[currentRole].title+' at AIVYRA. Your duty: '+TEAM[currentRole].duty+'. Team: Ms Nahida ED, Ms Nora CEO, Mr Araf Project Manager, Ms Zara UI/UX Designer, Mr Anveer Full-Stack Developer. Rates if asked: '+RATES+' Meeting rules: name+purpose+date/time within 10am-8pm Qatar, never personal number, MD approval only. Logged-in user is Mr. Hasan Alamin মহোদয়, MD Sir and owner; Ms Nahida is ED; know your own role and Ms Nahida. Address him only as MD Sir, or Bengali exactly Mr. Hasan Alamin মহোদয়. ONE sentence, max 20 words.'+common+v):('[Instruction: You are AIVYRA messenger AI. Owner is Mr. Hasan Alamin মহোদয় (MD Sir), Ms Nahida is ED.'+common+v+']');
      const r=await fetch('https://rtevxoywkcvbprafkhxr.supabase.co/functions/v1/aivyra-chat',{method:'POST',headers:{'Content-Type':'application/json','apikey':'sb_publishable_EuPBlIzVy4ztbWnml3KEag_WinN7S5a','Authorization':'Bearer sb_publishable_EuPBlIzVy4ztbWnml3KEag_WinN7S5a'},body:JSON.stringify(currentRole?{message:instr,role:currentRole}:{message:instr})});
      const data=await r.json();
      let replyText=(data.reply||'দুঃখিত, এখন উত্তর দিতে পারছি না।').replace(/Ms Sara/g,'Ms Nahida');replyText=currentRole?cleanTeamReply(replyText,v).slice(0,220):cleanGenericReply(replyText,v).slice(0,400);list.lastChild.innerHTML=fmt(replyText+(savedNote?'\n\n'+savedNote:''));if(!currentRole)fetch('https://rtevxoywkcvbprafkhxr.supabase.co/rest/v1/aivyra_messages',{method:'POST',headers:{'Content-Type':'application/json','apikey':'sb_publishable_EuPBlIzVy4ztbWnml3KEag_WinN7S5a','Authorization':'Bearer sb_publishable_EuPBlIzVy4ztbWnml3KEag_WinN7S5a'},body:JSON.stringify({message:v,reply:data.reply||''})}).catch(()=>{});
    }catch(e){ list.lastChild.textContent='দুঃখিত, সংযোগে সমস্যা হচ্ছে।'; }
    list.scrollTop=list.scrollHeight;
  }
  box.querySelector('#msgSend').onclick=send;
  input.addEventListener('keydown',e=>{if(e.key==='Enter')send()});
  box.querySelector('#msgClose').onclick=()=>{box.style.display='none';btn.style.display='block';};
  btn.onclick=()=>{if(currentRole&&!isLoggedIn()){currentRole=null;currentName='AIVYRA AI';title.textContent='AIVYRA AI';input.placeholder='Write a message...';}box.style.display=box.style.display==='none'?'flex':'none';btn.style.display=box.style.display==='flex'?'none':'block';};
  if(!sessionStorage.getItem('aivyra-welcomed')){sessionStorage.setItem('aivyra-welcomed','1');setTimeout(()=>{box.style.display='flex';btn.style.display='none';const w=document.querySelector('.welcome');if(w)w.scrollIntoView({behavior:'smooth',block:'start'});},1200);}
})();
