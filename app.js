(() => {
"use strict";
const RAMADAN_DEFAULT = "2027-02-09";
const CITIES = {
  Dhaka:{bn:"ঢাকা",en:"Dhaka",lat:23.8103,lon:90.4125},
  Chattogram:{bn:"চট্টগ্রাম",en:"Chattogram",lat:22.3569,lon:91.7832},
  Sylhet:{bn:"সিলেট",en:"Sylhet",lat:24.8949,lon:91.8687},
  Rajshahi:{bn:"রাজশাহী",en:"Rajshahi",lat:24.3745,lon:88.6042},
  Khulna:{bn:"খুলনা",en:"Khulna",lat:22.8456,lon:89.5403},
  Barishal:{bn:"বরিশাল",en:"Barishal",lat:22.7010,lon:90.3535},
  Rangpur:{bn:"রংপুর",en:"Rangpur",lat:25.7439,lon:89.2752},
  Mymensingh:{bn:"ময়মনসিংহ",en:"Mymensingh",lat:24.7471,lon:90.4203}
};
const PRAYER_METHODS = Object.freeze([
 {value:1,bn:"ইউনিভার্সিটি অব ইসলামিক সায়েন্সেস, করাচি",en:"University of Islamic Sciences, Karachi"},
 {value:2,bn:"ইসলামিক সোসাইটি অব নর্থ আমেরিকা",en:"Islamic Society of North America (ISNA)"},
 {value:3,bn:"মুসলিম ওয়ার্ল্ড লীগ",en:"Muslim World League"},
 {value:5,bn:"মিশরের জেনারেল অথরিটি অব সার্ভে",en:"Egyptian General Authority of Survey"},
 {value:11,bn:"সিঙ্গাপুর MUIS",en:"MUIS Singapore"},
 {value:13,bn:"তুরস্ক Diyanet",en:"Diyanet, Türkiye"},
 {value:15,bn:"Moonsighting Committee Worldwide",en:"Moonsighting Committee Worldwide"}
]);
const DICT = {
  bn:{menu:"মেনু",home:"হোম",calendar:"রমজান ক্যালেন্ডার",prayer:"নামাজের সময়",quran:"আল-কুরআন",duas:"দোয়া ও যিকির",tools:"ইবাদত টুলস",settings:"সেটিংস",companion:"আপনার রমজানের সঙ্গী",calendarShort:"ক্যালেন্ডার",prayerShort:"নামাজ",quranShort:"কুরআন",greeting:"রমজান মোবারক",homeDesc:"ইবাদত, আত্মশুদ্ধি ও কৃতজ্ঞতায় ভরে উঠুক আপনার প্রতিটি দিন।",daysLeft:"দিন বাকি",ramadanDate:"সম্ভাব্য প্রথম রোজা",today:"আজ",fajr:"ফজর",sunrise:"সূর্যোদয়",dhuhr:"যোহর",asr:"আসর",maghrib:"মাগরিব",isha:"এশা",prayerToday:"আজকের নামাজের সময়",seeAll:"সব দেখুন",quickAccess:"দ্রুত প্রবেশ",quranDesc:"তিলাওয়াত ও অর্থসহ পড়ুন",duaDesc:"প্রতিদিনের প্রয়োজনীয় দোয়া",calendarDesc:"৩০ দিনের সেহরি ও ইফতার",toolsDesc:"তাসবিহ, যাকাত ও ট্র্যাকার",verseTitle:"আজকের স্মরণ",verseText:"অতএব তোমরা আমাকে স্মরণ করো, আমিও তোমাদের স্মরণ করব।",verseRef:"সূরা আল-বাকারা • ২:১৫২",provisional:"চাঁদ দেখার ওপর নির্ভরশীল • তারিখ পরিবর্তনযোগ্য",calculationNote:"নামাজের সময় AlAdhan API-এর জ্যোতির্বৈজ্ঞানিক হিসাব। স্থানীয় মসজিদ/ইসলামিক ফাউন্ডেশনের সময়সূচি অগ্রাধিকার দিন।",ramadanCalendar:"রমজান ১৪৪৮ ক্যালেন্ডার",calendarIntro:"নির্বাচিত শুরুর তারিখ থেকে ৩০ দিনের সম্ভাব্য সময়সূচি।",date:"তারিখ",ramadanDay:"রমজান",sehri:"সেহরির শেষ সময়",iftar:"ইফতার",scheduleLoading:"সময় সংগ্রহ করা হচ্ছে…",scheduleUnavailable:"সময় পাওয়া যায়নি",selectDate:"তারিখ নির্বাচন করুন",prayerIntro:"আপনার নির্বাচিত শহরের দৈনিক নামাজের সময়।",refresh:"রিফ্রেশ",quranIntro:"আরবি তিলাওয়াতের সঙ্গে বাংলা বা English অনুবাদ।",chooseSurah:"সূরা নির্বাচন করুন",loadingQuran:"সূরা লোড হচ্ছে…",quranUnavailable:"কুরআনের ডেটা লোড করা যায়নি। ইন্টারনেট সংযোগ পরীক্ষা করুন।",duaIntro:"কুরআন ও সুন্নাহ থেকে নির্বাচিত কিছু দোয়া।",toolsIntro:"দৈনন্দিন ইবাদত ও হিসাবের সহায়ক টুলস।",tasbih:"ডিজিটাল তাসবিহ",zakat:"যাকাত ক্যালকুলেটর",tracker:"ইবাদত ট্র্যাকার",qibla:"কিবলা",tapCount:"গণনা করতে চাপ দিন",reset:"রিসেট",assets:"যাকাতযোগ্য সম্পদ",cash:"নগদ টাকা ও ব্যাংক ব্যালেন্স",gold:"স্বর্ণের বর্তমান মূল্য",silver:"রূপার বর্তমান মূল্য",investment:"ব্যবসা/বিনিয়োগের যাকাতযোগ্য মূল্য",debts:"পরিশোধযোগ্য স্বল্পমেয়াদি ঋণ",nisab:"নিসাব সীমা (নিজে লিখুন)",calculate:"হিসাব করুন",zakatPayable:"প্রদেয় যাকাত (২.৫%)",zakatDisclaimer:"নিসাবের সঠিক সীমা, সম্পদের ধরন ও হাওল নির্ধারণে যোগ্য আলেমের পরামর্শ নিন।",todayTracker:"আজকের ইবাদত",fast:"আজ রোজা রেখেছি",prayersDone:"নামাজ আদায়",quranRead:"কুরআন পড়েছি",charity:"সদকা করেছি",progress:"আজকের অগ্রগতি",settingsIntro:"অ্যাপের ভাষা ও রমজানের সম্ভাব্য তারিখ ঠিক করুন। বিভাগ ও জেলা ওপরের বার থেকে নির্বাচন করুন।",language:"অ্যাপের ভাষা",city:"আপনার জেলা",startDate:"প্রথম রোজার সম্ভাব্য তারিখ",save:"সেটিংস সংরক্ষণ",reminders:"রিমাইন্ডার",enableNotifications:"নোটিফিকেশন চালু করুন",notificationNote:"রিমাইন্ডার পেতে অ্যাপ খোলা রাখতে হবে। ব্রাউজারের অনুমতি প্রয়োজন।",offline:"অফলাইন ব্যবহারের জন্য অ্যাপ ইনস্টল করুন",install:"ইনস্টল",installAppShort:"অ্যাপ",saved:"সেটিংস সংরক্ষণ হয়েছে",enabled:"অনুমতি পাওয়া গেছে",denied:"নোটিফিকেশন অনুমতি পাওয়া যায়নি",qiblaDirection:"কিবলার দিক",qiblaNote:"শহরের আনুমানিক অবস্থান থেকে কিবলার দিক।",notAvailable:"এখন পাওয়া যাচ্ছে না",load:"লোড করুন",source:"ডেটা সোর্স",startProvisional:"প্রকাশিত বাংলাদেশি সময়সূচি অনুযায়ী ৯ ফেব্রুয়ারি ২০২৭ সম্ভাব্য তারিখ; চূড়ান্ত ঘোষণা চাঁদ দেখার পর।"},
  en:{menu:"MENU",home:"Home",calendar:"Ramadan Calendar",prayer:"Prayer Times",quran:"Al-Quran",duas:"Dua & Dhikr",tools:"Worship Tools",settings:"Settings",companion:"YOUR RAMADAN COMPANION",calendarShort:"Calendar",prayerShort:"Prayer",quranShort:"Quran",greeting:"Ramadan Mubarak",homeDesc:"May every day be filled with worship, reflection and gratitude.",daysLeft:"days to go",ramadanDate:"Expected first fast",today:"Today",fajr:"Fajr",sunrise:"Sunrise",dhuhr:"Dhuhr",asr:"Asr",maghrib:"Maghrib",isha:"Isha",prayerToday:"Today's prayer times",seeAll:"View all",quickAccess:"Quick access",quranDesc:"Read with recitation and translation",duaDesc:"Essential daily supplications",calendarDesc:"30-day Sehri and Iftar schedule",toolsDesc:"Tasbih, Zakat and tracker",verseTitle:"Daily reminder",verseText:"So remember Me; I will remember you.",verseRef:"Al-Baqarah • 2:152",provisional:"Subject to moon sighting • date is editable",calculationNote:"Prayer times are calculated by the AlAdhan API. Follow your local mosque or Islamic Foundation timetable where it differs.",ramadanCalendar:"Ramadan 1448 Calendar",calendarIntro:"Indicative schedule for 30 days from the selected start date.",date:"Date",ramadanDay:"Day",sehri:"Sehri ends",iftar:"Iftar",scheduleLoading:"Loading prayer times…",scheduleUnavailable:"Times unavailable",selectDate:"Select date",prayerIntro:"Daily prayer times for your selected city.",refresh:"Refresh",quranIntro:"Arabic recitation with Bangla or English translation.",chooseSurah:"Choose a surah",loadingQuran:"Loading surah…",quranUnavailable:"Could not load Quran data. Check your internet connection.",duaIntro:"Selected supplications from the Quran and Sunnah.",toolsIntro:"Helpful tools for daily worship and calculations.",tasbih:"Digital Tasbih",zakat:"Zakat calculator",tracker:"Worship tracker",qibla:"Qibla",tapCount:"Tap to count",reset:"Reset",assets:"Zakatable assets",cash:"Cash and bank balance",gold:"Current value of gold",silver:"Current value of silver",investment:"Business/investment assets",debts:"Short-term payable debts",nisab:"Nisab threshold (enter value)",calculate:"Calculate",zakatPayable:"Zakat due (2.5%)",zakatDisclaimer:"For the correct nisab, asset categories and hawl, consult a qualified scholar.",todayTracker:"Today's worship",fast:"I fasted today",prayersDone:"I prayed",quranRead:"I read Quran",charity:"I gave charity",progress:"Today's progress",settingsIntro:"Set the app language and expected Ramadan start date. Choose your division and district from the top bar.",language:"App language",city:"Your district",startDate:"Expected first day of fasting",save:"Save settings",reminders:"Reminders",enableNotifications:"Enable notifications",notificationNote:"Keep the app open to receive browser notifications. Browser permission is required.",offline:"Install the app for offline use",install:"Install",installAppShort:"App",saved:"Settings saved",enabled:"Permission granted",denied:"Notification permission was not granted",qiblaDirection:"Qibla direction",qiblaNote:"Approximate Qibla direction from your selected city.",notAvailable:"Not available right now",load:"Load",source:"Data source",startProvisional:"Bangladesh schedules currently indicate 9 February 2027 as a likely date; the official date depends on moon sighting."}
};
const AR_PRAYERS = [{key:"fajr",name:"ফজর",en:"Fajr",symbol:"✦"},{key:"sunrise",name:"সূর্যোদয়",en:"Sunrise",symbol:"☼"},{key:"dhuhr",name:"যোহর",en:"Dhuhr",symbol:"☀"},{key:"asr",name:"আসর",en:"Asr",symbol:"◒"},{key:"maghrib",name:"মাগরিব",en:"Maghrib",symbol:"☾"},{key:"isha",name:"এশা",en:"Isha",symbol:"✧"}];
const DUAS = [
 {title:{bn:"জ্ঞান বৃদ্ধির দোয়া",en:"Prayer for beneficial knowledge"},context:"সূরা ত্ব-হা • ২০:১১৪",ar:"رَبِّ زِدْنِي عِلْمًا",trans:"Rabbi zidni ilma",meaning:{bn:"হে আমার রব, আমার জ্ঞান বৃদ্ধি করে দিন।",en:"My Lord, increase me in knowledge."}},
 {title:{bn:"দুনিয়া ও আখিরাতের কল্যাণ",en:"Good in this life and the next"},context:"সূরা আল-বাকারা • ২:২০১",ar:"رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",trans:"Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhaban-nar",meaning:{bn:"হে আমাদের রব, দুনিয়াতে কল্যাণ দিন, আখিরাতেও কল্যাণ দিন এবং জাহান্নামের শাস্তি থেকে রক্ষা করুন।",en:"Our Lord, grant us good in this world and the Hereafter, and protect us from the punishment of the Fire."}},
 {title:{bn:"আল্লাহর যিকিরে সাহায্য",en:"Help in remembering Allah"},context:"আবু দাউদ • ১৫২২",ar:"اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",trans:"Allahumma a'inni ala dhikrika wa shukrika wa husni ibadatik",meaning:{bn:"হে আল্লাহ, আপনার যিকির, শুকরিয়া ও সুন্দরভাবে ইবাদত করতে আমাকে সাহায্য করুন।",en:"O Allah, help me to remember You, thank You and worship You in the best manner."}},
 {title:{bn:"ইফতারের সময়ের দোয়া",en:"Supplication at Iftar"},context:"আবু দাউদ • ২৩৫৭",ar:"ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ",trans:"Dhahaba adh-dhama'u wabtallatil-'urooqu wa thabatal-ajru in sha Allah",meaning:{bn:"পিপাসা দূর হলো, শিরা-উপশিরা সিক্ত হলো এবং আল্লাহ চাইলে প্রতিদান নিশ্চিত হলো।",en:"The thirst has gone, the veins are moistened and the reward is confirmed, if Allah wills."}}
];
let DISTRICT_INDEX=[];
let DIVISION_INDEX=[];
let SURAH_REQUEST_ID = 0;
let PRAYER_REQUEST_ID = 0;
let TOMORROW_REQUEST_ID = 0;
let CALENDAR_REQUEST_ID = 0;
let QIBLA_REQUEST_ID = 0;
const DIVISION_ALIASES = Object.freeze({ Chattagram: "Chattogram", Barisal: "Barishal" });
const DISTRICT_ALIASES = Object.freeze({
  Comilla: "Cumilla",
  Coxsbazar: "Cox's Bazar",
  Barisal: "Barishal"
});
const storedCity = localStorage.getItem("ramadan-city") || "Dhaka";
const storedDivision = localStorage.getItem("ramadan-division") || "";
const savedTasbih = Number(localStorage.getItem("ramadan-tasbih") || 0);
const storedPrayerMethod = Number(localStorage.getItem("ramadan-prayer-method") || 1);
const storedAsrSchool = Number(localStorage.getItem("ramadan-asr-school") || 1);
const state = {
  lang: localStorage.getItem("ramadan-lang") || "bn",
  city: DISTRICT_ALIASES[storedCity] || storedCity,
  division: DIVISION_ALIASES[storedDivision] || storedDivision,
  start: localStorage.getItem("ramadan-start") || RAMADAN_DEFAULT,
  theme: localStorage.getItem("ramadan-theme") || "dark",
  calculationMethod: PRAYER_METHODS.some(method => method.value === storedPrayerMethod) ? storedPrayerMethod : 1,
  asrSchool: storedAsrSchool === 0 || storedAsrSchool === 1 ? storedAsrSchool : 1,
  page: "home",
  tool: "tasbih",
  times: null,
  nextDayTimes: null,
  nextDayLoading: false,
  nextDayAttemptAt: 0,
  prayerDate: null,
  calendarData: {},
  surahs: null,
  surahNumber: 1,
  tasbih: Number.isSafeInteger(savedTasbih) && savedTasbih > 0 ? savedTasbih : 0,
  qibla: null,
  installPrompt: null,
  installReturnFocus: null,
  isInstalled: window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true,
  isIOS: /iphone|ipad|ipod/i.test(window.navigator.userAgent || "") || (window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1),
  installDismissed: localStorage.getItem("ramadan-install-dismissed") === "1",
  liveTimer: null,
  reminderMinutes: Number(localStorage.getItem("ramadan-reminder-minutes") || 10)
};
const requestedPage=new URLSearchParams(location.search).get("page");
if(["home","calendar","prayer","quran","duas","tools","settings"].includes(requestedPage))state.page=requestedPage;
const $ = (s,root=document) => root.querySelector(s);
const $$ = (s,root=document) => Array.from(root.querySelectorAll(s));
const t = k => (DICT[state.lang] && DICT[state.lang][k]) || k;
const isBn = () => state.lang==="bn";
const cityName = () => CITIES[state.city] ? CITIES[state.city][state.lang] : state.city;
const localISO = d => [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
const fromISO = s => {const a=s.split("-").map(Number);return new Date(a[0],a[1]-1,a[2],12,0,0)};
const dateLabel = d => new Intl.DateTimeFormat(isBn()?"bn-BD":"en-GB",{day:"numeric",month:"long",year:"numeric"}).format(d);
const timeNow = () => new Date();
const toast = msg => {const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2500)};
const safeText = s => String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const timeOnly = value => String(value == null ? "—" : value).trim().split(/\s+/)[0];
const displayTime = value => window.RamadanTime.formatPrayerTime(value, state.lang);
const prayerConfigKey = (method=state.calculationMethod, school=state.asrSchool) => "m"+method+"-s"+school;
function isValidPrayerTimings(timings){
 return Boolean(timings && ["Fajr","Asr","Maghrib","Isha"].every(key=>window.RamadanTime.parseTime(timings[key])));
}
function readPrayerCache(key){
 try{
  const raw=sessionStorage.getItem(key);
  if(!raw)return null;
  const value=JSON.parse(raw);
  if(isValidPrayerTimings(value))return value;
  sessionStorage.removeItem(key);
 }catch(error){
  console.warn("Discarding invalid cached prayer times:",error);
  try{sessionStorage.removeItem(key);}catch(storageError){console.warn(storageError);}
 }
 return null;
}
function fetchWithTimeout(url, timeoutMs=15000){
 const controller=new AbortController();
 const timeout=setTimeout(()=>controller.abort(),timeoutMs);
 return fetch(url,{signal:controller.signal}).finally(()=>clearTimeout(timeout));
}
const cityCoords = () => CITIES[state.city] || CITIES.Dhaka;
const currentDateKey = () => {const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Dhaka",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());const p=Object.fromEntries(parts.map(x=>[x.type,x.value]));return p.year+"-"+p.month+"-"+p.day;};
const addISODate = (iso,days) => {const [y,m,d]=iso.split("-").map(Number);const dt=new Date(Date.UTC(y,m-1,d+days));return dt.getUTCFullYear()+"-"+String(dt.getUTCMonth()+1).padStart(2,"0")+"-"+String(dt.getUTCDate()).padStart(2,"0");};
const apiDateFromISO = iso => {const [y,m,d]=iso.split("-");return d+"-"+m+"-"+y;};
const dhakaTimestamp = (iso,hhmm) => window.RamadanTime.dhakaTimestamp(iso,hhmm);
const isRamadanDate = iso => iso>=state.start && iso<=addISODate(state.start,29);
const parsePrayerDate = d => [String(d.getDate()).padStart(2,"0"),String(d.getMonth()+1).padStart(2,"0"),d.getFullYear()].join("-");
const setTheme = () => {document.body.dataset.theme=state.theme;$("#theme-toggle").textContent=state.theme==="dark"?"☼":"☾";localStorage.setItem("ramadan-theme",state.theme)};
function selectedDistrict(){return DISTRICT_INDEX.find(d=>d.name===state.city)||null;}
function districtsForUI(division=state.division){return DISTRICT_INDEX.filter(d=>d.division===division);}
function divisionOptionsHtml(){return DIVISION_INDEX.map(d=>'<option value="'+safeText(d.name)+'">'+safeText(state.lang==="bn"?d.bn_name:d.name)+'</option>').join("");}
function districtOptionsHtml(division=state.division){return districtsForUI(division).map(d=>'<option value="'+safeText(d.name)+'">'+safeText(state.lang==="bn"?d.bn_name:d.name)+'</option>').join("");}
function populateCities(){
 // The selected division is authoritative. Do not let the previously selected
 // district switch the division back while the user is changing divisions.
 if(!DIVISION_INDEX.some(d=>d.name===state.division)){
  const current=selectedDistrict();
  state.division=current?.division||DIVISION_INDEX.find(d=>d.name==="Dhaka")?.name||DIVISION_INDEX[0]?.name||"";
 }
 const available=districtsForUI();
 if(available.length&&!available.some(d=>d.name===state.city))state.city=available[0].name;
 const divisionHtml=DIVISION_INDEX.length?divisionOptionsHtml():'<option value="">'+(isBn()?"বিভাগ লোড হচ্ছে…":"Loading divisions…")+'</option>';
 const districtHtml=DISTRICT_INDEX.length?districtOptionsHtml():'<option value="">'+(isBn()?"জেলা লোড হচ্ছে…":"Loading districts…")+'</option>';
 const topDivision=$("#top-division"),topDistrict=$("#top-city");
 const divisionLabel=$("#top-division-label"),districtLabel=$("#top-district-label");
 if(divisionLabel)divisionLabel.textContent=isBn()?"বিভাগ":"Division";
 if(districtLabel)districtLabel.textContent=isBn()?"জেলা":"District";
 if(topDivision){topDivision.innerHTML=divisionHtml;topDivision.value=state.division;}
 if(topDistrict){topDistrict.innerHTML=districtHtml;topDistrict.value=state.city;}
}
async function loadDistrictIndex(){
 try{
  const response=await fetchWithTimeout("./districts.json");if(!response.ok)throw new Error("District index unavailable");
  const data=await response.json();
  DISTRICT_INDEX=(data.districts||[]).filter(d=>Number.isFinite(Number(d.lat))&&Number.isFinite(Number(d.lon)));
  const divisions=new Map();
  DISTRICT_INDEX.forEach(d=>{CITIES[d.name]={bn:d.bn_name,en:d.name,lat:Number(d.lat),lon:Number(d.lon)};if(!divisions.has(d.division))divisions.set(d.division,{name:d.division,bn_name:d.division_bn||d.division});});
  DIVISION_INDEX=[...divisions.values()].sort((a,b)=>a.name.localeCompare(b.name));
  const saved=selectedDistrict();if(saved)state.division=saved.division;
  if(!state.division||!DIVISION_INDEX.some(d=>d.name===state.division))state.division=DIVISION_INDEX.find(d=>d.name==="Dhaka")?.name||DIVISION_INDEX[0]?.name||"";
  if(!saved){const first=districtsForUI().find(d=>d.name==="Dhaka")||districtsForUI()[0];if(first)state.city=first.name;}
  localStorage.setItem("ramadan-division",state.division);localStorage.setItem("ramadan-city",state.city);
  populateCities();state.times=null;state.nextDayTimes=null;state.nextDayAttemptAt=0;state.nextDayLoading=false;invalidateLocationRequests();state.prayerDate=null;state.calendarData={};
  if(["home","prayer","calendar","settings"].includes(state.page))render();
 }catch(error){console.warn("District list:",error);}
}

function updateLabels(){ $$("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(DICT[state.lang][key])el.textContent=DICT[state.lang][key]});$("#top-date").textContent=dateLabel(timeNow());populateCities();document.documentElement.lang=isBn()?"bn":"en";updateInstallUI();updateOnlineStatus();}
function titleBlock(kicker,title,desc,extra){return '<div class="page-heading"><div><div class="page-kicker">'+safeText(kicker)+'</div><h1>'+safeText(title)+'</h1><p>'+safeText(desc)+'</p></div>'+(extra||"")+'</div>'}
function countdown(){const target=fromISO(state.start),today=fromISO(currentDateKey());const days=Math.round((target-today)/86400000);return Math.max(0,days)}
function prayerCards(){return AR_PRAYERS.filter(p=>p.key!=="sunrise").map(p=>{const value=state.times?displayTime(state.times[p.key==="fajr"?"Fajr":p.key==="dhuhr"?"Dhuhr":p.key==="asr"?"Asr":p.key==="maghrib"?"Maghrib":"Isha"]):"—";return '<div class="prayer-mini"><div class="prayer-symbol">'+p.symbol+'</div><small>'+t(p.key)+'</small><strong>'+safeText(value)+'</strong></div>'}).join("")}

async function loadTomorrowPrayerTimes(){
 if(state.nextDayLoading||(state.nextDayAttemptAt&&Date.now()-state.nextDayAttemptAt<60000))return;
 const requestId=++TOMORROW_REQUEST_ID,requestedCity=state.city,requestedMethod=state.calculationMethod,requestedSchool=state.asrSchool;
 const tomorrow=addISODate(currentDateKey(),1),c=CITIES[requestedCity]||CITIES.Dhaka,key=requestedCity+"-"+tomorrow+"-"+prayerConfigKey(requestedMethod,requestedSchool);
 state.nextDayLoading=true;state.nextDayAttemptAt=Date.now();
 try{
  const cached=readPrayerCache("times-"+key);
  if(cached){
   if(state.city===requestedCity&&state.calculationMethod===requestedMethod&&state.asrSchool===requestedSchool&&requestId===TOMORROW_REQUEST_ID)state.nextDayTimes=cached;
   return;
  }
  const url="https://api.aladhan.com/v1/timings/"+apiDateFromISO(tomorrow)+"?latitude="+c.lat+"&longitude="+c.lon+"&method="+requestedMethod+"&school="+requestedSchool;
  const res=await fetchWithTimeout(url);if(!res.ok)throw new Error("Tomorrow timings unavailable");
  const json=await res.json();if(json.code!==200||!isValidPrayerTimings(json.data&&json.data.timings))throw new Error("Tomorrow timing API error");
  if(state.city!==requestedCity||state.calculationMethod!==requestedMethod||state.asrSchool!==requestedSchool||requestId!==TOMORROW_REQUEST_ID)return;
  state.nextDayTimes=json.data.timings;
  sessionStorage.setItem("times-"+key,JSON.stringify(state.nextDayTimes));
 }catch(error){console.warn("Tomorrow prayer times unavailable:",error);}
 finally{
  if(requestId===TOMORROW_REQUEST_ID){
   state.nextDayLoading=false;
   updateLiveCountdown();
  }
 }
}
function updateLiveCountdown(){
 const clock=$("#live-countdown");if(!clock)return;
 if(!state.times){clock.textContent="--:--:--";return;}
 const today=currentDateKey(),now=Date.now(),fajr=timeOnly(state.times.Fajr),maghrib=timeOnly(state.times.Maghrib);
 let label="",target=null,targetTime="",targetDay=today;
 if(now<dhakaTimestamp(today,fajr)){
  label=isRamadanDate(today)?(isBn()?"সেহরি শেষ হতে বাকি":"Time until Sehri ends"):(isBn()?"পরবর্তী ফজর":"Next Fajr");
  target=dhakaTimestamp(today,fajr);targetTime=fajr;
 }else if(now<dhakaTimestamp(today,maghrib)){
  label=isRamadanDate(today)?(isBn()?"ইফতার হতে বাকি":"Time until Iftar"):(isBn()?"পরবর্তী মাগরিব":"Next Maghrib");
  target=dhakaTimestamp(today,maghrib);targetTime=maghrib;
 }else{
  label=isRamadanDate(today)?(isBn()?"আগামী সেহরি শেষ হতে বাকি":"Time until tomorrow's Sehri"):(isBn()?"আগামী ফজর":"Tomorrow's Fajr");
  targetDay=addISODate(today,1);
  if(!state.nextDayTimes){loadTomorrowPrayerTimes();clock.textContent="--:--:--";const labelEl=$("#live-event-label");if(labelEl)labelEl.textContent=label;return;}
  targetTime=timeOnly(state.nextDayTimes.Fajr);target=dhakaTimestamp(targetDay,targetTime);
 }
 const seconds=Math.max(0,Math.floor((target-now)/1000)),hours=Math.floor(seconds/3600),minutes=Math.floor((seconds%3600)/60),secs=seconds%60;
 clock.textContent=[hours,minutes,secs].map(v=>String(v).padStart(2,"0")).join(":");
 const labelEl=$("#live-event-label"),timeEl=$("#live-event-time"),status=$("#live-ramadan-status");
 if(labelEl)labelEl.textContent=label;
 if(timeEl)timeEl.textContent=(isBn()?"সময়: ":"At: ")+displayTime(targetTime)+" · "+targetDay;
 if(status)status.textContent=isRamadanDate(today)?(isBn()?"রমজান চলছে":"Ramadan is in progress"):(isBn()?"রমজান শুরুর আগে/পরে":"Outside Ramadan dates");
}
function updateInstallUI(){
 const headerBtn=$("#header-install-btn");
 if(headerBtn){
  headerBtn.hidden=state.isInstalled;
  headerBtn.title=isBn()?"ফোনে অ্যাপ ইনস্টল করুন":"Install app";
 }
 const banner=$("#home-install-banner");
 if(banner)banner.hidden=state.isInstalled||state.installDismissed;
}
function updateOnlineStatus(){
 const banner=$("#offline-banner"),text=$("#offline-text");
 if(!banner)return;
 banner.hidden=navigator.onLine;
 if(text)text.textContent=isBn()?"অফলাইন মোড — সংরক্ষিত ডেটা দেখানো হচ্ছে":"Offline mode — showing saved data";
}
function openInstallModal(){
 const modal=$("#install-modal"),title=$("#install-modal-title"),sub=$("#install-modal-sub"),body=$("#install-modal-body"),ok=$("#install-modal-ok");
 if(!modal||!body)return;
 if(title)title.textContent=isBn()?"ফোনে অ্যাপ ইনস্টল করুন":"Install on your phone";
 if(sub)sub.textContent=isBn()?"Ramadan 2027 • হোম স্ক্রিন ও অফলাইন সাপোর্ট":"Ramadan 2027 • Home screen & offline access";
 if(ok)ok.textContent=isBn()?"বুঝেছি":"Got it";
 const steps=state.isIOS
  ?(isBn()
   ?[["১","আপনার iPhone বা iPad ব্রাউজারের <strong>Share</strong> বাটনে চাপ দিন।"],["২","নিচে স্ক্রল করে <strong>Add to Home Screen</strong> নির্বাচন করুন।"],["৩","ডান কোনায় <strong>Add</strong> চাপলে অ্যাপ আইকন চলে আসবে।"]]
   :[["1","Tap the <strong>Share</strong> button in Safari or your iPhone / iPad browser."],["2","Scroll down and tap <strong>Add to Home Screen</strong>."],["3","Tap <strong>Add</strong> to place the app on your home screen."]])
  :(isBn()
   ?[["১","আপনার ব্রাউজারের উপরের <strong>⋮ বা Menu</strong> বাটনে চাপ দিন।"],["২","<strong>Install app</strong> অথবা <strong>Add to Home screen</strong> নির্বাচন করুন।"],["৩","<strong>Install</strong> চাপলে অ্যাপটি আপনার ডিভাইসে যুক্ত হবে।"]]
   :[["1","Open your browser menu (⋮ or Menu)."],["2","Select <strong>Install app</strong> or <strong>Add to Home screen</strong>."],["3","Confirm <strong>Install</strong> to add the app to your device."]]);
 const note=isBn()?"একবার অনলাইনে খুললে অ্যাপ শেল, জেলা তালিকা ও আগে খোলা সূরা অফলাইনেও ব্যবহার করা যাবে।":"Once opened online, the app shell, district list and previously opened Surahs are available offline.";
 body.innerHTML='<p class="install-note">'+note+'</p>'+steps.map(s=>'<div class="install-step"><b>'+s[0]+'</b><div>'+s[1]+'</div></div>').join("");
 state.installReturnFocus=document.activeElement;
 modal.hidden=false;
 $("#install-modal-close")?.focus();
}
function closeInstallModal(){
 const modal=$("#install-modal");
 if(!modal||modal.hidden)return;
 modal.hidden=true;
 const previousFocus=state.installReturnFocus;
 state.installReturnFocus=null;
 if(previousFocus&&previousFocus.isConnected&&typeof previousFocus.focus==="function")previousFocus.focus();
}
async function triggerInstall(){
 if(state.isInstalled){toast(isBn()?"অ্যাপটি ইতিমধ্যে ইনস্টল করা আছে":"App is already installed");return;}
 if(state.installPrompt){
  const promptEvent=state.installPrompt;
  state.installPrompt=null;
  await promptEvent.prompt();
  const choice=await promptEvent.userChoice.catch(()=>({outcome:"dismissed"}));
  if(choice&&choice.outcome==="accepted"){
   state.isInstalled=true;
   updateInstallUI();
   toast(isBn()?"অ্যাপ ইনস্টল সম্পন্ন হয়েছে":"App installed successfully");
  }
  return;
 }
 openInstallModal();
}
function renderHome(){
 const days=countdown(),start=fromISO(state.start);
 const dateText=new Intl.DateTimeFormat(isBn()?"bn-BD":"en-GB",{day:"numeric",month:"long",year:"numeric"}).format(start);
 const installCard=(!state.isInstalled&&!state.installDismissed)
  ?'<section class="install-banner" id="home-install-banner"><div class="install-banner-left"><img src="./pwa-192x192.png" alt="Ramadan 2027" width="42" height="42" class="install-banner-icon"><div><h3>'+(isBn()?"ফোন বা কম্পিউটারে অ্যাপ হিসেবে ব্যবহার করুন":"Install Ramadan 2027 on your phone")+'</h3><p>'+(isBn()?"হোম স্ক্রিনে রাখুন, দ্রুত চালু করুন ও অফলাইনে পড়ুন।":"Add to your home screen for fast launch and offline access.")+'</p></div></div><div class="install-banner-actions"><button class="primary-btn" id="home-install-btn">↓ '+(isBn()?"ইনস্টল করুন":"Install app")+'</button><button class="install-dismiss" id="install-banner-dismiss" aria-label="Dismiss">✕</button></div></section>'
  :"";
 return titleBlock("RAMADAN 1448 • 2027",t("greeting"),t("homeDesc"),'<span class="pill"><span class="dot"></span>'+safeText(cityName())+'</span>')+
 '<section class="hero"><div class="hero-copy"><div class="hero-tag">✦ RAMADAN KAREEM • 1448 AH</div><h1>'+t("greeting")+'<br><span style="color:var(--gold2)">A month of mercy & renewal</span></h1><p>'+t("homeDesc")+'</p><p class="hero-note">'+t("provisional")+'</p></div><div class="countdown-panel"><div><small>'+t("daysLeft")+'</small><strong class="countdown-number">'+days+'</strong><span class="countdown-caption">'+(isBn()?"রমজান শুরু হতে":"until Ramadan begins")+'</span></div><div class="hero-date">'+t("ramadanDate")+'<br><strong>'+dateText+'</strong></div></div></section>'+
 '<section class="fasting-live panel"><div class="live-top"><div><span class="live-eyebrow">LIVE • RAMADAN 1448</span><h2 id="live-event-label">পরবর্তী ওয়াক্ত / Next prayer</h2><p id="live-ramadan-status">—</p></div><div class="live-clock-wrap"><span class="live-clock-icon">◷</span><strong id="live-countdown">--:--:--</strong><small id="live-event-time">—</small></div></div><div class="live-bottom"><span>✦ Your local district schedule</span><span>Bangladesh • UTC+6</span></div></section>'+
 installCard+
 '<section class="official-timetable panel"><div><span class="page-kicker">ISLAMIC FOUNDATION • 1448 AH</span><h3>৬৪ জেলার রমজান সময়সূচি / 64-district Ramadan timetable</h3><p>নিজ জেলার PDF সময়সূচি দেখুন / Open your district’s timetable PDF</p></div><a class="primary-btn" href="https://www.kivabe.com/ramadan/islamic-foundation/all.php" target="_blank" rel="noopener noreferrer">PDF Directory ↗</a></section>'+
 '<section class="stats-grid"><div class="stat-card"><div class="stat-icon">☾</div><div><span class="stat-label">'+t("ramadanDate")+'</span><strong class="stat-value">'+(isBn()?"৯ ফেব্রু":"9 Feb")+'</strong><span class="stat-sub">'+(isBn()?"সম্ভাব্য":"provisional")+'</span></div></div><div class="stat-card"><div class="stat-icon">⌖</div><div><span class="stat-label">'+t("city")+'</span><strong class="stat-value">'+safeText(cityName())+'</strong><span class="stat-sub">Bangladesh</span></div></div><div class="stat-card"><div class="stat-icon">◷</div><div><span class="stat-label">'+t("today")+'</span><strong class="stat-value">'+dateLabel(timeNow()).split(" ").slice(0,2).join(" ")+'</strong><span class="stat-sub">'+(isBn()?"স্থানীয় তারিখ":"Local date")+'</span></div></div><div class="stat-card"><div class="stat-icon">۞</div><div><span class="stat-label">Hijri</span><strong class="stat-value">1448 AH</strong><span class="stat-sub">Ramadan year</span></div></div></section>'+
 '<div class="section-row"><h2>'+t("prayerToday")+'</h2><button class="text-link" data-page="prayer">'+t("seeAll")+' ↗</button></div><div class="prayer-strip">'+prayerCards()+'</div>'+
 '<div class="section-row"><h2>'+t("quickAccess")+'</h2></div><div class="quick-grid"><button class="feature-card" data-page="calendar"><span class="feature-icon">▦</span><strong>'+t("calendar")+'</strong><small>'+t("calendarDesc")+'</small></button><button class="feature-card" data-page="quran"><span class="feature-icon">۞</span><strong>'+t("quran")+'</strong><small>'+t("quranDesc")+'</small></button><button class="feature-card" data-page="duas"><span class="feature-icon">✧</span><strong>'+t("duas")+'</strong><small>'+t("duaDesc")+'</small></button><button class="feature-card" data-page="tools"><span class="feature-icon">◎</span><strong>'+t("tools")+'</strong><small>'+t("toolsDesc")+'</small></button></div>'+
 '<div class="section-row"><h2>'+t("verseTitle")+'</h2></div><div class="panel"><div class="verse-arabic" dir="rtl">فَاذْكُرُونِي أَذْكُرْكُمْ</div><div class="verse-translation">'+t("verseText")+'</div><p style="text-align:right;margin-bottom:0">'+t("verseRef")+'</p></div>'+
 '<p class="small muted" style="margin-top:20px">'+t("calculationNote")+'</p>';
}
function renderPrayer(){
 const date=new Date();
 return titleBlock("SALAH • DAILY",t("prayer"),t("prayerIntro"),'<span class="pill">'+safeText(cityName())+'</span>')+
 '<div class="panel"><div class="toolbar" style="justify-content:space-between;margin-bottom:15px"><div><strong>'+dateLabel(date)+'</strong><div class="small muted">'+safeText(cityName())+', Bangladesh</div></div><button class="secondary-btn" id="refresh-prayer">↻ '+t("refresh")+'</button></div><div id="prayer-loading" class="empty-state">'+t("scheduleLoading")+'</div><div id="prayer-list" class="prayer-list"></div></div><div class="note" style="margin-top:15px"><strong>Note:</strong> '+t("calculationNote")+'</div>';
}
function renderPrayerRows(){
 const el=$("#prayer-list"),loading=$("#prayer-loading");if(!el)return;
 if(!state.times){loading.textContent=t("scheduleUnavailable");return}
 loading.hidden=true;
 const keys=["Fajr","Sunrise","Dhuhr","Asr","Maghrib","Isha"];
 el.innerHTML=keys.map(k=>{const meta=AR_PRAYERS.find(p=>p.key===({"Fajr":"fajr","Sunrise":"sunrise","Dhuhr":"dhuhr","Asr":"asr","Maghrib":"maghrib","Isha":"isha"}[k]));return '<div class="prayer-row"><div class="prayer-row-left"><span class="symbol">'+meta.symbol+'</span><div><strong>'+t(meta.key)+'</strong><small>'+k+'</small></div></div><time>'+safeText(displayTime(state.times[k]))+'</time></div>'}).join("");
}
async function loadPrayerTimes(){
 const requestId=++PRAYER_REQUEST_ID,requestedCity=state.city,requestedMethod=state.calculationMethod,requestedSchool=state.asrSchool;
 const coords=CITIES[requestedCity]||CITIES.Dhaka,date=apiDateFromISO(currentDateKey()),key=requestedCity+"-"+currentDateKey()+"-"+prayerConfigKey(requestedMethod,requestedSchool);
 try{
  const cached=readPrayerCache("times-"+key);
  if(requestId!==PRAYER_REQUEST_ID||state.city!==requestedCity||state.calculationMethod!==requestedMethod||state.asrSchool!==requestedSchool)return;
  if(cached){
   state.times=cached;state.prayerDate=currentDateKey();renderPrayerRows();
   if(state.page==="home"){
    const strip=$(".prayer-strip");if(strip)strip.innerHTML=prayerCards();
    updateLiveCountdown();
   }
   return;
  }
  const url="https://api.aladhan.com/v1/timings/"+date+"?latitude="+coords.lat+"&longitude="+coords.lon+"&method="+requestedMethod+"&school="+requestedSchool;
  const res=await fetchWithTimeout(url);if(!res.ok)throw new Error("API "+res.status);
  const json=await res.json();if(json.code!==200||!isValidPrayerTimings(json.data&&json.data.timings))throw new Error("Prayer API error");
  if(requestId!==PRAYER_REQUEST_ID||state.city!==requestedCity||state.calculationMethod!==requestedMethod||state.asrSchool!==requestedSchool)return;
  state.times=json.data.timings;state.prayerDate=currentDateKey();state.nextDayTimes=null;
  sessionStorage.setItem("times-"+key,JSON.stringify(state.times));renderPrayerRows();
  if(state.page==="home"){
   const strip=$(".prayer-strip");if(strip)strip.innerHTML=prayerCards();
   updateLiveCountdown();
  }
 }catch(err){
  if(requestId!==PRAYER_REQUEST_ID||state.city!==requestedCity||state.calculationMethod!==requestedMethod||state.asrSchool!==requestedSchool)return;
  console.warn(err);const el=$("#prayer-loading");if(el)el.textContent=t("scheduleUnavailable");
 }
}
function renderCalendar(){return titleBlock("RAMADAN 1448 AH",t("ramadanCalendar"),t("calendarIntro"))+
 '<div class="official-timetable panel"><div><span class="page-kicker">ISLAMIC FOUNDATION • 2027</span><h3>৬৪ জেলার PDF সময়সূচি / 64-district PDF timetable</h3><p>জেলা অনুযায়ী প্রকাশিত সময়সূচি মিলিয়ে নিন / Verify your district’s published timetable</p></div><a class="primary-btn" href="https://www.kivabe.com/ramadan/islamic-foundation/all.php" target="_blank" rel="noopener noreferrer">PDF Directory ↗</a></div><div class="panel"><div class="toolbar" style="justify-content:space-between;margin-bottom:14px"><div><strong>'+safeText(dateLabel(fromISO(state.start)))+'</strong><div class="small muted">'+t("startProvisional")+'</div></div><button class="secondary-btn" id="reload-calendar">↻ '+t("refresh")+'</button></div><div id="calendar-status" class="empty-state">'+t("scheduleLoading")+'</div><div class="table-wrap"><table id="calendar-table"><thead><tr><th>'+t("ramadanDay")+'</th><th>'+t("date")+'</th><th>'+t("sehri")+'</th><th>'+t("iftar")+'</th><th>'+t("fajr")+' / '+t("maghrib")+'</th></tr></thead><tbody></tbody></table></div></div><div class="note" style="margin-top:14px">'+t("calculationNote")+'</div>'}
async function getMonthData(y,m,requestedCity=state.city,requestedMethod=state.calculationMethod,requestedSchool=state.asrSchool){
 const id=requestedCity+"-"+y+"-"+m+"-"+prayerConfigKey(requestedMethod,requestedSchool);if(state.calendarData[id])return state.calendarData[id];
 const c=CITIES[requestedCity]||CITIES.Dhaka;
 const url="https://api.aladhan.com/v1/calendar?latitude="+c.lat+"&longitude="+c.lon+"&method="+requestedMethod+"&school="+requestedSchool+"&month="+m+"&year="+y;
 const res=await fetchWithTimeout(url);if(!res.ok)throw new Error("Calendar API "+res.status);
 const json=await res.json();if(json.code!==200)throw new Error("Calendar API error");
 const data={};(json.data||[]).forEach(row=>{
  const parts=row.date.gregorian.date.split("-");
  const iso=parts[2]+"-"+parts[1]+"-"+parts[0];
  data[iso]=row.timings;
 });
 if(state.city===requestedCity&&state.calculationMethod===requestedMethod&&state.asrSchool===requestedSchool)state.calendarData[id]=data;
 return data;
}
async function loadCalendar(){
 const requestId=++CALENDAR_REQUEST_ID,requestedCity=state.city,requestedMethod=state.calculationMethod,requestedSchool=state.asrSchool;
 const configKey=prayerConfigKey(requestedMethod,requestedSchool);
 const start=fromISO(state.start),dates=Array.from({length:30},(_,i)=>{
  const d=new Date(start);d.setDate(start.getDate()+i);return d;
 });
 const months=[...new Set(dates.map(d=>d.getFullYear()+"-"+(d.getMonth()+1)))];
 try{
  await Promise.all(months.map(id=>{
   const [y,m]=id.split("-").map(Number);
   return getMonthData(y,m,requestedCity,requestedMethod,requestedSchool);
  }));
  if(requestId!==CALENDAR_REQUEST_ID||state.city!==requestedCity||state.calculationMethod!==requestedMethod||state.asrSchool!==requestedSchool)return;
  const tbody=$("#calendar-table tbody");if(!tbody)return;
  tbody.innerHTML=dates.map((d,i)=>{
   const iso=localISO(d),monthKey=requestedCity+"-"+d.getFullYear()+"-"+(d.getMonth()+1)+"-"+configKey;
   const data=state.calendarData[monthKey]||{},timings=data[iso];
   return '<tr class="'+(iso===currentDateKey()?"today-row":"")+'"><td><strong>'+String(i+1).padStart(2,"0")+'</strong></td><td>'+safeText(new Intl.DateTimeFormat(isBn()?"bn-BD":"en-GB",{weekday:"short",day:"numeric",month:"short"}).format(d))+'</td><td>'+(timings?safeText(displayTime(timings.Fajr)):"—")+'</td><td>'+(timings?safeText(displayTime(timings.Maghrib)):"—")+'</td><td>'+(timings?safeText(displayTime(timings.Fajr))+" / "+safeText(displayTime(timings.Maghrib)):t("scheduleUnavailable"))+'</td></tr>';
  }).join("");
  $("#calendar-status").textContent=isBn()?"AlAdhan-এর হিসাবভিত্তিক সময় • স্থানীয় সময়সূচির সঙ্গে মিলিয়ে নিন":"Calculated by AlAdhan • verify with your local timetable";
 }catch(err){
  if(requestId!==CALENDAR_REQUEST_ID||state.city!==requestedCity||state.calculationMethod!==requestedMethod||state.asrSchool!==requestedSchool)return;
  console.warn(err);const status=$("#calendar-status");if(status)status.textContent=t("scheduleUnavailable");
 }
}
function renderQuran(){return titleBlock("AL-QURAN • RECITATION",t("quran"),t("quranIntro"))+
 '<div class="quran-layout"><div class="panel"><input class="field" id="surah-search" placeholder="'+(isBn()?"সূরা খুঁজুন…":"Search surah…")+'" style="width:100%;margin-bottom:12px"><div class="surah-list" id="surah-list"><div class="empty-state">'+t("loadingQuran")+'</div></div></div><div class="panel"><div class="toolbar" style="justify-content:space-between"><div><h3 id="surah-title" style="margin:0">'+t("chooseSurah")+'</h3><small id="surah-meta" class="muted"></small></div><span class="pill">۞  القرآن</span></div><div id="quran-cache-status" class="small muted" style="margin-top:10px"></div><div id="verses" style="margin-top:12px"><div class="empty-state">'+t("loadingQuran")+'</div></div></div></div>'}
async function loadSurahs(){
 const cacheKey=new URL("./quran-cache/surah-index.json",location.href).href;
 let j=null,cache=null;
 try{
  if("caches" in window)cache=await caches.open("ramadan-quran-cache-v2");
 }catch(cacheError){console.warn("Quran cache unavailable",cacheError)}
 try{
  const response=await fetchWithTimeout("https://api.alquran.cloud/v1/surah");
  if(!response.ok)throw new Error("Surah index request failed");
  j=await response.json();
  if(!j||!Array.isArray(j.data))throw new Error("Invalid Surah index response");
  if(cache){
   try{await cache.put(cacheKey,new Response(JSON.stringify(j),{headers:{"Content-Type":"application/json"}}))}
   catch(cacheError){console.warn("Could not cache Surah index",cacheError)}
  }
 }catch(networkError){
  console.warn("Quran index unavailable online; trying saved index",networkError);
  try{
   const saved=cache&&await cache.match(cacheKey);
   if(saved)j=await saved.json();
  }catch(cacheError){console.warn("Saved Surah index could not be read",cacheError)}
 }
 if(!j||!Array.isArray(j.data)){
  const list=$("#surah-list");
  if(list)list.innerHTML='<div class="empty-state">'+t("quranUnavailable")+'</div>';
  return;
 }
 state.surahs=j.data;
 renderSurahList();
 await loadSurah(state.surahNumber);
}
function renderSurahList(filter=""){
 const list=$("#surah-list");if(!list||!state.surahs)return;
 const f=filter.toLowerCase();
 list.innerHTML=state.surahs.filter(s=>String(s.number).includes(f)||s.englishName.toLowerCase().includes(f)||s.name.includes(f)||s.englishNameTranslation.toLowerCase().includes(f)).map(s=>'<button class="surah-option '+(s.number===state.surahNumber?"active":"")+'" data-surah="'+s.number+'">'+s.number+'. '+safeText(s.englishName)+' <small>'+safeText(s.name)+'</small></button>').join("");
}
async function loadSurah(n){
 const requestId=++SURAH_REQUEST_ID;
 state.surahNumber=Math.min(114,Math.max(1,Number(n)||1));renderSurahList($("#surah-search")?$("#surah-search").value:"");
 const title=$("#surah-title"),meta=$("#surah-meta"),verses=$("#verses"),cacheStatus=$("#quran-cache-status");if(!verses)return;
 title.textContent=t("loadingQuran");verses.innerHTML='<div class="empty-state"><span class="loader"></span></div>';
 const edition=isBn()?"bn.bengali":"en.sahih",apiUrl="https://api.alquran.cloud/v1/surah/"+state.surahNumber+"/editions/quran-uthmani,"+edition,cacheKey=new URL("./quran-cache/surah-"+state.surahNumber+"-"+edition+".json",location.href).href;
 let j=null,offline=false;
 try{
  const r=await fetchWithTimeout(apiUrl);if(!r.ok)throw new Error("surah");j=await r.json();
  if("caches" in window){const cache=await caches.open("ramadan-quran-cache-v2");await cache.put(cacheKey,new Response(JSON.stringify(j),{headers:{"Content-Type":"application/json"}}));}
 }catch(e){
  console.warn("Quran network unavailable; trying saved Surah",e);
  try{const cache=await caches.open("ramadan-quran-cache-v2"),saved=await cache.match(cacheKey);if(saved){j=await saved.json();offline=true;}}catch(cacheError){console.warn(cacheError);}
 }
 if(requestId!==SURAH_REQUEST_ID)return;
 if(!j||!j.data||!j.data[0]||!j.data[1]){title.textContent=t("quran");verses.innerHTML='<div class="empty-state">'+t("quranUnavailable")+'</div>';return;}
 const ar=j.data[0],tr=j.data[1];title.textContent=ar.englishName+" • "+ar.name;meta.textContent=ar.numberOfAyahs+" "+(isBn()?"আয়াত":"verses")+" · "+ar.revelationType;
 verses.innerHTML=ar.ayahs.map((a,i)=>'<article class="verse-card"><span class="verse-number">'+a.numberInSurah+'</span><div class="arabic" dir="rtl">'+safeText(a.text)+'</div><div class="translation">'+safeText(tr.ayahs[i]?tr.ayahs[i].text:"")+'</div></article>').join("");
 if(cacheStatus)cacheStatus.textContent=offline?(isBn()?"অফলাইন কপি থেকে দেখানো হচ্ছে।":"Showing saved offline copy."):(isBn()?"এই সূরাটি এই ডিভাইসে অফলাইনের জন্য সংরক্ষিত হয়েছে।":"This Surah is now saved on this device for offline reading.");
}
function renderDuas(){
 return titleBlock("DUA • DHIKR",t("duas"),t("duaIntro"))+'<div class="dua-grid">'+DUAS.map(d=>'<article class="dua-card"><h3>'+safeText(d.title[state.lang])+'</h3><div class="dua-context">'+safeText(d.context)+'</div><div class="arabic" dir="rtl">'+d.ar+'</div><div class="translit">'+safeText(d.trans)+'</div><div class="meaning">'+safeText(d.meaning[state.lang])+'</div></article>').join("")+'</div><div class="note" style="margin-top:16px">'+(isBn()?"দোয়ার অর্থ ও সূত্র প্রয়োজনে নির্ভরযোগ্য আলেমের কাছে যাচাই করে নিন।":"Please verify supplication wording and references with a qualified scholar when needed.")+'</div>';
}
function renderTools(){
 const tabs=[["tasbih",t("tasbih")],["zakat",t("zakat")],["tracker",t("tracker")],["qibla",t("qibla")]];
 let content="";
 if(state.tool==="tasbih")content='<div class="tool-layout"><div class="panel tasbih-display"><h3>'+t("tasbih")+'</h3><div class="tasbih-count" id="tasbih-count">'+state.tasbih+'</div><div class="tasbih-label">'+t("tapCount")+'</div><button class="tasbih-tap" id="tasbih-tap" aria-label="Count tasbih">✧</button><div class="tasbih-actions"><button class="secondary-btn" id="tasbih-reset">↺ '+t("reset")+'</button></div></div><div class="panel"><h3>'+(isBn()?"যিকির":"Dhikr")+'</h3><div class="verse-arabic" dir="rtl">سُبْحَانَ اللَّهِ</div><p>'+(isBn()?"সুবহানাল্লাহ — আল্লাহ পবিত্র ও মহান।":"SubhanAllah — Glory be to Allah.")+'</p><div class="verse-arabic" dir="rtl">الْحَمْدُ لِلَّهِ</div><p>'+(isBn()?"আলহামদুলিল্লাহ — সকল প্রশংসা আল্লাহর।":"Alhamdulillah — All praise belongs to Allah.")+'</p><div class="verse-arabic" dir="rtl">اللَّهُ أَكْبَرُ</div><p>'+(isBn()?"আল্লাহু আকবার — আল্লাহ সর্বশ্রেষ্ঠ।":"Allahu Akbar — Allah is the Greatest.")+'</p></div></div>';
 if(state.tool==="zakat")content='<div class="panel"><h3>'+t("assets")+'</h3><div class="form-grid"><div class="form-field"><label>'+t("cash")+'</label><input class="field zakat-input" id="z-cash" type="number" min="0" value="0"></div><div class="form-field"><label>'+t("gold")+'</label><input class="field zakat-input" id="z-gold" type="number" min="0" value="0"></div><div class="form-field"><label>'+t("silver")+'</label><input class="field zakat-input" id="z-silver" type="number" min="0" value="0"></div><div class="form-field"><label>'+t("investment")+'</label><input class="field zakat-input" id="z-invest" type="number" min="0" value="0"></div><div class="form-field"><label>'+t("debts")+'</label><input class="field zakat-input" id="z-debts" type="number" min="0" value="0"></div><div class="form-field"><label>'+t("nisab")+'</label><input class="field zakat-input" id="z-nisab" type="number" min="0" value="0"></div></div><button class="primary-btn" id="z-calc" style="margin-top:16px">'+t("calculate")+'</button><div class="result-card" style="margin-top:16px"><span class="small muted">'+t("zakatPayable")+'</span><strong id="z-result">৳ 0.00</strong><span class="small muted" id="z-base"></span></div><p>'+t("zakatDisclaimer")+'</p></div>';
 if(state.tool==="tracker")content=renderTracker();
 if(state.tool==="qibla")content='<div class="panel" style="text-align:center"><h3>'+t("qiblaDirection")+'</h3><div class="qibla-compass"><div class="qibla-arrow" id="qibla-arrow">↑</div></div><div class="tasbih-count" style="font-size:32px" id="qibla-degree">'+(state.qibla===null?"—":Math.round(state.qibla)+"°")+'</div><p>'+t("qiblaNote")+'</p><button class="primary-btn" id="load-qibla">'+t("load")+'</button></div>';
 return titleBlock("WORSHIP • UTILITIES",t("tools"),t("toolsIntro"))+'<div class="tabs">'+tabs.map(a=>'<button class="tab-btn '+(state.tool===a[0]?"active":"")+'" data-tool="'+a[0]+'">'+a[1]+'</button>').join("")+'</div>'+content;
}
function readStoredObject(key){
 try{
  const value=JSON.parse(localStorage.getItem(key)||"{}");
  return value&&typeof value==="object"&&!Array.isArray(value)?value:{};
 }catch(error){
  console.warn("Invalid saved data for",key,error);
  return {};
 }
}
function renderTracker(){
 const tasks=[["fast",t("fast")],["prayers",t("prayersDone")],["quran",t("quranRead")],["charity",t("charity")]],key="ramadan-tracker-"+currentDateKey(),saved=readStoredObject(key),done=tasks.filter(x=>saved[x[0]]).length;
 return '<div class="panel"><div class="section-row" style="margin-top:0"><h3>'+t("todayTracker")+'</h3><span class="pill">'+done+'/'+tasks.length+'</span></div><div class="progress-track"><span style="width:'+(done/tasks.length*100)+'%"></span></div><p>'+t("progress")+'</p><div class="checklist">'+tasks.map(x=>'<label class="check-item '+(saved[x[0]]?"done":"")+'"><input type="checkbox" data-track="'+x[0]+'" '+(saved[x[0]]?"checked":"")+'><span>'+x[1]+'</span></label>').join("")+'</div><p class="small muted">'+(isBn()?"আপনার অগ্রগতি এই ডিভাইসেই সংরক্ষিত থাকবে।":"Your progress is stored on this device.")+'</p></div>';
}
function renderSettings(){
 const installControl=state.isInstalled
  ?'<span class="pill">✓ '+(isBn()?"অ্যাপ ইনস্টল করা আছে":"Installed as app")+'</span>'
  :'<button class="secondary-btn" id="install-app">↓ '+t("install")+'</button>';
 const methodOptions=PRAYER_METHODS.map(method=>'<option value="'+method.value+'">'+safeText(isBn()?method.bn:method.en)+'</option>').join("");
 const schoolOptions='<option value="0">'+(isBn()?"শাফেয়ি (Standard)":"Shafi (standard)")+'</option><option value="1">'+(isBn()?"হানাফি":"Hanafi")+'</option>';
 const calculationSettings='<section class="setting-card"><h3>'+(isBn()?"নামাজের সময় গণনা":"Prayer time calculation")+'</h3><p>'+(isBn()?"গণনার পদ্ধতি ও আসরের মাজহাব নির্বাচন করুন। এগুলো AlAdhan হিসাব বদলাবে; স্থানীয় ইসলামিক ফাউন্ডেশন/মসজিদের সময়সূচিই অগ্রাধিকার দিন।":"Choose a calculation method and Asr school. These change AlAdhan estimates; follow your local mosque or Islamic Foundation timetable where it differs.")+'</p><div class="form-field"><label for="setting-method">'+(isBn()?"গণনার পদ্ধতি":"Calculation method")+'</label><select class="field" id="setting-method" style="width:100%">'+methodOptions+'</select></div><div class="form-field"><label for="setting-asr-school">'+(isBn()?"আসরের পদ্ধতি":"Asr school")+'</label><select class="field" id="setting-asr-school" style="width:100%">'+schoolOptions+'</select></div><p class="small muted">'+(isBn()?"করাচি (Method 1) এবং হানাফি বর্তমানে ডিফল্ট।":"Karachi (Method 1) and Hanafi are the defaults.")+'</p></section>';
 return titleBlock("PREFERENCES",t("settings"),t("settingsIntro"))+
 '<div class="settings-grid"><section class="setting-card"><h3>'+t("language")+'</h3><p>বাংলা / English</p><div class="form-field"><select class="field" id="setting-lang" style="width:100%"><option value="bn">বাংলা</option><option value="en">English</option></select></div></section><section class="setting-card"><h3>'+t("startDate")+'</h3><p>'+t("startProvisional")+'</p><div class="form-field"><input class="field" type="date" id="setting-start" value="'+safeText(state.start)+'" style="width:100%"></div></section>'+calculationSettings+'<section class="setting-card"><h3>'+t("reminders")+'</h3><p>'+t("notificationNote")+'</p><button class="secondary-btn" id="enable-notifications">'+t("enableNotifications")+'</button><div class="form-field"><label>রিমাইন্ডার কত মিনিট আগে / Reminder lead time</label><select class="field" id="reminder-minutes" style="width:100%"><option value="5">5 min</option><option value="10">10 min</option><option value="15">15 min</option><option value="20">20 min</option><option value="30">30 min</option></select></div></section><section class="setting-card"><h3>'+t("offline")+'</h3><p>'+(isBn()?"হোম স্ক্রিনে যোগ করলে দ্রুত চালু করতে পারবেন। প্রথমবার অনলাইনে খুলুন।":"Add to your home screen for quick access. Open online once first.")+'</p>'+installControl+'</section><section class="setting-card"><h3>Data & Privacy</h3><p>'+(isBn()?"ব্যক্তিগত ট্র্যাকার ও সেটিংস আপনার ডিভাইসের ব্রাউজারে থাকে।":"Personal tracker and settings stay in this browser on your device.")+'</p><span class="pill">Local storage only</span></section></div><div style="margin-top:18px"><button class="primary-btn" id="save-settings">'+t("save")+'</button></div>';
}
function render(){
 updateLabels();setTheme();
 const app=$("#app");
 const pages={home:renderHome,calendar:renderCalendar,prayer:renderPrayer,quran:renderQuran,duas:renderDuas,tools:renderTools,settings:renderSettings};
 app.innerHTML=(pages[state.page]||renderHome)();
 $$(".nav-link,.mobile-nav").forEach(b=>{
  const active=b.dataset.page===state.page;
  b.classList.toggle("active",active);
  if(active)b.setAttribute("aria-current","page");
  else b.removeAttribute("aria-current");
 });
 if(state.page==="home"||state.page==="prayer"){loadPrayerTimes();if(state.times)renderPrayerRows()}
 if(state.page==="calendar")loadCalendar();
 if(state.page==="quran"&&!state.surahs)loadSurahs();else if(state.page==="quran"&&state.surahs){renderSurahList();loadSurah(state.surahNumber)}
 if(state.page==="settings"){$("#setting-lang").value=state.lang;$("#setting-method").value=String(state.calculationMethod);$("#setting-asr-school").value=String(state.asrSchool);populateCities();const reminder=$("#reminder-minutes");if(reminder)reminder.value=String(state.reminderMinutes||10)}
 if(state.liveTimer){clearInterval(state.liveTimer);state.liveTimer=null;}
 if(state.page==="home"){updateLiveCountdown();state.liveTimer=setInterval(()=>{if(state.prayerDate&&state.prayerDate!==currentDateKey()){state.times=null;state.nextDayTimes=null;state.prayerDate=null;loadPrayerTimes();}updateLiveCountdown();},1000);}
}
function calculateZakat(){
 const val=id=>Math.max(0,Number($("#"+id).value)||0);
 const assets=val("z-cash")+val("z-gold")+val("z-silver")+val("z-invest")-val("z-debts"),nisab=val("z-nisab"),due=nisab>0&&assets>=nisab?assets*.025:0;
 $("#z-result").textContent=new Intl.NumberFormat(isBn()?"bn-BD":"en-BD",{style:"currency",currency:"BDT",maximumFractionDigits:2}).format(Math.max(0,due));
 $("#z-base").textContent=nisab>0?(assets>=nisab?(isBn()?"যাকাতযোগ্য সম্পদ: ":"Zakatable net assets: ")+new Intl.NumberFormat(isBn()?"bn-BD":"en-BD",{style:"currency",currency:"BDT"}).format(Math.max(0,assets)):(isBn()?"সম্পদ নিসাবের নিচে।":"Assets are below the entered nisab.")):(isBn()?"হিসাবের জন্য নিসাব সীমা লিখুন।":"Enter the nisab threshold to calculate.");
}
async function loadQibla(){
 const requestId=++QIBLA_REQUEST_ID,requestedCity=state.city,c=CITIES[requestedCity]||CITIES.Dhaka;
 const initialDegree=$("#qibla-degree");if(initialDegree)initialDegree.textContent="…";
 try{
  const response=await fetchWithTimeout("https://api.aladhan.com/v1/qibla/"+c.lat+"/"+c.lon);
  if(!response.ok)throw new Error("Qibla API "+response.status);
  const json=await response.json();
  const direction=Number(json&&json.data&&json.data.direction);
  if(!Number.isFinite(direction))throw new Error("Invalid Qibla response");
  if(requestId!==QIBLA_REQUEST_ID||state.city!==requestedCity)return;
  const degree=$("#qibla-degree"),arrow=$("#qibla-arrow");
  if(!degree||!arrow)return;
  state.qibla=direction;
  degree.textContent=Math.round(direction)+"°";
  arrow.style.setProperty("--qibla-angle",direction+"deg");
  arrow.style.transform="rotate("+direction+"deg)";
 }catch(error){
  if(requestId!==QIBLA_REQUEST_ID||state.city!==requestedCity)return;
  const degree=$("#qibla-degree");if(degree)degree.textContent=t("notAvailable");
  console.warn(error);
 }
}
function changePage(page){state.page=page;render();$("#app").focus({preventScroll:true});window.scrollTo({top:0,behavior:"smooth"})}
function saveSettings(){
 const lang=$("#setting-lang").value,start=$("#setting-start").value,reminderMinutes=Number($("#reminder-minutes")?.value||state.reminderMinutes||10);
 const method=Number($("#setting-method")?.value),asrSchool=Number($("#setting-asr-school")?.value);
 if(!start||!/^\d{4}-\d{2}-\d{2}$/.test(start)){toast(isBn()?"সঠিক তারিখ নির্বাচন করুন":"Select a valid date");return}
 if(!PRAYER_METHODS.some(item=>item.value===method)||![0,1].includes(asrSchool)){toast(isBn()?"নামাজের হিসাবের পদ্ধতি সঠিক নয়":"Choose a valid prayer calculation setting");return}
 state.lang=lang;state.start=start;state.reminderMinutes=reminderMinutes;state.calculationMethod=method;state.asrSchool=asrSchool;
 invalidateLocationRequests();
 state.times=null;state.nextDayTimes=null;state.nextDayAttemptAt=0;state.nextDayLoading=false;state.prayerDate=null;state.calendarData={};
 localStorage.setItem("ramadan-lang",lang);localStorage.setItem("ramadan-division",state.division);localStorage.setItem("ramadan-city",state.city);localStorage.setItem("ramadan-start",start);localStorage.setItem("ramadan-reminder-minutes",String(reminderMinutes));
 localStorage.setItem("ramadan-prayer-method",String(method));localStorage.setItem("ramadan-asr-school",String(asrSchool));
 render();toast(t("saved"));
}
async function enableNotifications(){
 if(!("Notification" in window)){toast("Notifications are not supported in this browser");return}
 const p=await Notification.requestPermission();toast(p==="granted"?t("enabled"):t("denied"));
}
document.addEventListener("click",e=>{
 const page=e.target.closest("[data-page]");if(page){changePage(page.dataset.page);return}
 const tool=e.target.closest("[data-tool]");if(tool){state.tool=tool.dataset.tool;render();return}
 if(e.target.closest("#language-toggle")){state.lang=state.lang==="bn"?"en":"bn";localStorage.setItem("ramadan-lang",state.lang);render();return}
 if(e.target.closest("#theme-toggle")){state.theme=state.theme==="dark"?"light":"dark";setTheme();return}
 if(e.target.closest("#refresh-prayer")){state.times=null;loadPrayerTimes();return}
 if(e.target.closest("#reload-calendar")){state.calendarData={};loadCalendar();return}
 if(e.target.closest("#tasbih-tap")){state.tasbih++;localStorage.setItem("ramadan-tasbih",state.tasbih);$("#tasbih-count").textContent=state.tasbih;return}
 if(e.target.closest("#tasbih-reset")){state.tasbih=0;localStorage.setItem("ramadan-tasbih","0");$("#tasbih-count").textContent="0";return}
 if(e.target.closest("#z-calc")){calculateZakat();return}
 if(e.target.closest("#save-settings")){saveSettings();return}
 if(e.target.closest("#enable-notifications")){enableNotifications();return}
 if(e.target.closest("#load-qibla")){loadQibla();return}
 if(e.target.closest("#install-app")||e.target.closest("#header-install-btn")||e.target.closest("#home-install-btn")){triggerInstall();return}
 if(e.target.closest("#install-banner-dismiss")){state.installDismissed=true;localStorage.setItem("ramadan-install-dismissed","1");updateInstallUI();return}
 if(e.target.closest("#install-modal-close")||e.target.closest("#install-modal-ok")||e.target.id==="install-modal"){closeInstallModal();return}
 const surah=e.target.closest("[data-surah]");if(surah){loadSurah(Number(surah.dataset.surah));return}
});
function invalidateLocationRequests(){
 PRAYER_REQUEST_ID++;
 TOMORROW_REQUEST_ID++;
 CALENDAR_REQUEST_ID++;
 QIBLA_REQUEST_ID++;
 state.nextDayLoading=false;
 state.nextDayAttemptAt=0;
}
document.addEventListener("change",e=>{
 if(e.target.id==="top-division"){
  state.division=e.target.value;const districts=districtsForUI(state.division);
  state.city=(districts.find(d=>d.name==="Dhaka")||districts[0]||{}).name||"";
  localStorage.setItem("ramadan-division",state.division);localStorage.setItem("ramadan-city",state.city);
  state.times=null;state.nextDayTimes=null;state.nextDayAttemptAt=0;state.nextDayLoading=false;invalidateLocationRequests();state.prayerDate=null;state.calendarData={};
  populateCities();render();return;
 }
 if(e.target.id==="top-city"){
  state.city=e.target.value;const district=selectedDistrict();if(district)state.division=district.division;
  localStorage.setItem("ramadan-division",state.division);localStorage.setItem("ramadan-city",state.city);
  state.times=null;state.nextDayTimes=null;state.nextDayAttemptAt=0;state.nextDayLoading=false;invalidateLocationRequests();state.prayerDate=null;state.calendarData={};
  populateCities();render();return;
 }
 if(e.target.matches("[data-track]")){const key="ramadan-tracker-"+currentDateKey(),saved=readStoredObject(key);saved[e.target.dataset.track]=e.target.checked;localStorage.setItem(key,JSON.stringify(saved));const app=$("#app");if(state.page==="tools"&&state.tool==="tracker"){const y=app.scrollTop;app.innerHTML=renderTools();app.scrollTop=y}return}
});
document.addEventListener("input",e=>{if(e.target.id==="surah-search")renderSurahList(e.target.value)});
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();state.installPrompt=e;updateInstallUI();});
window.addEventListener("appinstalled",()=>{state.isInstalled=true;state.installPrompt=null;closeInstallModal();updateInstallUI();if(state.page==="settings")render();toast(isBn()?"অ্যাপ ইনস্টল সম্পন্ন হয়েছে":"App installed successfully");});
window.addEventListener("online",()=>{updateOnlineStatus();toast(isBn()?"ইন্টারনেট সংযোগ ফিরে এসেছে":"You're back online");});
window.addEventListener("offline",()=>{updateOnlineStatus();toast(isBn()?"আপনি এখন অফলাইনে আছেন":"You are offline");});
document.addEventListener("keydown",e=>{
 const modal=$("#install-modal");
 if(!modal||modal.hidden)return;
 if(e.key==="Escape"){closeInstallModal();return;}
 if(e.key!=="Tab")return;
 const focusable=Array.from(modal.querySelectorAll("button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled])")).filter(el=>!el.hidden);
 if(!focusable.length){e.preventDefault();return;}
 const first=focusable[0],last=focusable[focusable.length-1];
 if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
 else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
});
if("serviceWorker" in navigator){
 let refreshing=false;
 let hadController=Boolean(navigator.serviceWorker.controller);
 navigator.serviceWorker.addEventListener("controllerchange",()=>{
  if(!hadController){hadController=true;return;}
  if(refreshing)return;
  refreshing=true;
  location.reload();
 });
 window.addEventListener("load",()=>{
  navigator.serviceWorker.register("./service-worker.js?v=15",{updateViaCache:"none"})
   .catch(error=>console.warn("Service worker registration failed:",error));
 });
}
setInterval(()=>{
 if(!state.times||!("Notification" in window)||Notification.permission!=="granted")return;
 const now=Date.now(),today=currentDateKey();
 [["Fajr","sehri"],["Maghrib","iftar"]].forEach(([field,label])=>{
  const target=timeOnly(state.times[field]);if(!window.RamadanTime.parseTime(target))return;
  const eventAt=dhakaTimestamp(today,target),reminderAt=eventAt-(state.reminderMinutes||10)*60000;
  const key="ramadan-notice-"+today+"-"+label;
  if(now>=reminderAt&&now<eventAt&&!localStorage.getItem(key)){
   new Notification(label==="sehri"?(isBn()?"সেহরির সময় শেষ হতে "+(state.reminderMinutes||10)+" মিনিট বাকি":(state.reminderMinutes||10)+" minutes until Fajr / Sehri ends"):(isBn()?"ইফতারের আর "+(state.reminderMinutes||10)+" মিনিট বাকি":(state.reminderMinutes||10)+" minutes until Iftar"),{body:cityName()+" • "+displayTime(target),icon:"./icon.svg"});
   localStorage.setItem(key,"1");
  }
 });
},20000);
render();
loadDistrictIndex();
})();