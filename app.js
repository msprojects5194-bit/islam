"use strict";
/* Islam — static web version (GitHub Pages). Same data sources as the Android app.
   Religious content: Ahl al-Sunnah wal-Jama'ah sources only, no Isra'iliyyat. */
const $=s=>document.querySelector(s), el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const store={get(k,d){try{const v=localStorage.getItem("islam."+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem("islam."+k,JSON.stringify(v))}catch(e){}}};
const S={lang:store.get("lang","ar"),theme:store.get("theme",0),loc:store.get("loc",{cc:"EG",country:"مصر",state:"القاهرة",lat:30.0444,lng:31.2357,tz:"Africa/Cairo"}),
 reciter:store.get("reciter",0),muezzin:store.get("muezzin","adhan"),adhanOn:store.get("adhanOn",true),preReminder:store.get("preReminder",true),prePrayers:store.get("prePrayers",{}),seq:store.get("seq",true),repeat:store.get("repeat",0),
 page:store.get("page",1),playerFont:store.get("playerFont",""),mushafType:store.get("mushafType","kingfahd"),bookmark:store.get("bookmark",0),transLang:store.get("transLang","en.sahih"),homeOrder:store.get("homeOrder",null)};
const save=()=>{for(const k of["lang","theme","loc","reciter","muezzin","adhanOn","preReminder","prePrayers","seq","repeat","page","playerFont","mushafType","bookmark","transLang","homeOrder"])store.set(k,S[k])};

/* ---------- i18n (13 UI languages; religious texts stay in documented Arabic) ---------- */
const LANGS=[["ar","العربية","rtl"],["en","English","ltr"],["fr","Français","ltr"],["ur","اردو","rtl"],["id","Bahasa Indonesia","ltr"],["tr","Türkçe","ltr"],["es","Español","ltr"],["de","Deutsch","ltr"],["bn","বাংলা","ltr"],["ru","Русский","ltr"],["zh","中文","ltr"],["hi","हिन्दी","ltr"],["ms","Bahasa Melayu","ltr"]];
const KEYS=["home","quran","adhkar","prayer","hadith","live","misbaha","tafsir","translation","stories","downloads","sources","settings","nextPrayer","morning","evening","continueReading","themes","chooseTheme","back","search","play","pause","stop","next","prev","reciter","chooseReciter","downloadAll","deleteAll","selectAll","delete","confirmDelete","confirmDelete2","cancel","yes","surah","page","juz","bookmark","goPage","index","quality","auto","recommended","notInStream","mute","audioOnly","sleep","fullscreen","retry","watchYoutube","makkah","madinah","country","state","muezzin","adhanSound","language","about","all","sahihOnly","hasanUp","source","grade","virtue","reset","target","count","todayDone","prayerAdhkar","allChapters","sequential","repeat","elapsed","remaining","download","downloaded","listen","tafsirOf","meaningOf","saved","loading","error","noResults","chooseCountry","chooseState","preview","currentTheme","interface","fajr","sunrise","dhuhr","asr","maghrib","isha","sleepAdhkar","listenDhikr","stopListening","ttsUnavailable","listenOne","listenAll","resume","stopAll","preReminder","approachingPrayer","beforePrayer","minimizePlayer","expandPlayer","ayah","reorder","nowPlaying","paused","todayTimes","morningDesc","eveningDesc","after","hour","minute","second","tabMorning","tabEvening","tabSleep","tabPrayers","currentDhikr","repeatLabel","timesWord","tapToCount","upcoming","completedWord","dhikrCount","calmWave","ofWord","noRecording","sheikhVoice","names","nameMeaning","nameExplanation","quranEvidence","hadithEvidence","scholarlyStatements","relatedNames","namesRead","markRead","unmarkRead","liveSub","swapView","focusChan","showBoth","audioFrom","switchAudio","soundOn","splitBoth","audioOnlyDesc","dataSaver","screenOffListen","audioOnlyNote","liveNow","haramMakkah","haramMadinah","highestQuality","srcYoutube","srcHls","srcNote","ytQualityNote","notInHls","switchToYt","share","timeRemaining","drawerSub","tasbih","vibration","customDhikr","totalCount","elapsedShort","tajweedMushaf","kingFahdMushaf","mushafType","chooseSurah","searchSurah","tasbihSub","resetLabel","makki","madani","recent"];
const AR={home:"الرئيسية",quran:"القرآن",adhkar:"الأذكار",prayer:"الصلاة",hadith:"الأحاديث",live:"البث المباشر",misbaha:"المسبحة",tafsir:"التفسير",translation:"الترجمة",stories:"القصص",downloads:"التنزيلات",sources:"المصادر",settings:"الإعدادات",nextPrayer:"الصلاة القادمة",morning:"أذكار الصباح",evening:"أذكار المساء",continueReading:"متابعة القراءة",themes:"الواجهات",chooseTheme:"اختيار من 30 واجهة مختلفة",back:"رجوع",search:"بحث…",play:"تشغيل",pause:"إيقاف مؤقت",stop:"إيقاف",next:"التالي",prev:"السابق",reciter:"القارئ",chooseReciter:"اختر القارئ",downloadAll:"تحميل كل سور القارئ",deleteAll:"مسح الكل",selectAll:"تحديد الكل",delete:"مسح",confirmDelete:"متأكد من المسح؟",confirmDelete2:"تأكيد أخير: المسح نهائي ولا يمكن التراجع",cancel:"إلغاء",yes:"نعم، امسح",surah:"سورة",page:"الصفحة",juz:"الجزء",bookmark:"علامة مرجعية",goPage:"اذهب لصفحة",index:"الفهرس",quality:"الجودة",auto:"تلقائي",recommended:"موصى به",notInStream:"غير متاحة في البث الرسمي",mute:"كتم",audioOnly:"صوت فقط",sleep:"مؤقت النوم",fullscreen:"ملء الشاشة",retry:"إعادة المحاولة",watchYoutube:"المشاهدة على يوتيوب الرسمي",makkah:"مكة المكرمة",madinah:"المدينة المنورة",country:"البلد",state:"المحافظة / الولاية / الإمارة",muezzin:"المؤذن",adhanSound:"صوت الأذان",language:"لغة الواجهة",about:"عن البرنامج",all:"الكل",sahihOnly:"الصحيح فقط",hasanUp:"الحسن فأعلى",source:"المصدر",grade:"الدرجة",virtue:"الفضل",reset:"تصفير",target:"الهدف",count:"العدد",todayDone:"أُنجز اليوم",prayerAdhkar:"أذكار الصلاة",allChapters:"كل أبواب حصن المسلم",sequential:"متتابعة",repeat:"تكرار",elapsed:"المنقضي",remaining:"المتبقي",download:"تحميل",downloaded:"تم التحميل",listen:"استماع",tafsirOf:"تفسير الآية",meaningOf:"ترجمة المعنى",saved:"تم الحفظ",loading:"جارٍ التحميل…",error:"حدث خطأ، حاول مرة أخرى",noResults:"لا توجد نتائج",chooseCountry:"اختر البلد",chooseState:"اختر المحافظة",preview:"سماع",currentTheme:"الواجهة الحالية",interface:"الواجهة",fajr:"الفجر",sunrise:"الشروق",dhuhr:"الظهر",asr:"العصر",maghrib:"المغرب",isha:"العشاء",sleepAdhkar:"أذكار النوم",listenDhikr:"استماع للذكر",stopListening:"إيقاف الاستماع",ttsUnavailable:"النطق العربي غير متاح في هذا المتصفح",listenOne:"استماع لذكر واحد",listenAll:"استماع لكامل الأذكار",resume:"استئناف",stopAll:"إيقاف كامل",preReminder:"تنبيه قبل الصلاة بـ20 دقيقة",approachingPrayer:"اقتربت صلاة ",beforePrayer:"قبل صلاة ",minimizePlayer:"تصغير المشغّل",expandPlayer:"إظهار المشغّل",ayah:"الآية",reorder:"اضغط مطولًا واسحب لترتيب الأيقونات",nowPlaying:"يُتلى الآن",paused:"متوقف مؤقتًا",todayTimes:"مواقيت اليوم",morningDesc:"حصن يومك بذكر الله",eveningDesc:"طمأنينة لقلبك قبل النوم",after:"بعد",hour:"ساعة",minute:"دقيقة",second:"ثانية",tabMorning:"الصباح",tabEvening:"المساء",tabSleep:"النوم",tabPrayers:"الصلوات",currentDhikr:"الذكر الحالي",repeatLabel:"عدد التكرار",timesWord:"مرة",tapToCount:"اضغط للتسبيح",upcoming:"القادم",completedWord:"مكتمل",dhikrCount:"ذكرًا",calmWave:"موجة صوتية هادئة",ofWord:"من",noRecording:"لا يوجد تسجيل موثق متاح لهذا الذكر بعد",sheikhVoice:"بصوت الشيخ",names:"أسماء الله الحسنى",nameMeaning:"المعنى",nameExplanation:"الشرح",quranEvidence:"أدلة القرآن",hadithEvidence:"أدلة السنة",scholarlyStatements:"أقوال العلماء",relatedNames:"أسماء ذات صلة",namesRead:"أسماء قرأتها",markRead:"قرأته",unmarkRead:"إلغاء علامة القراءة",liveSub:"بث حي من الحرمين الشريفين",swapView:"تبديل العرض",focusChan:"تركيز على القناة",showBoth:"عرض القناتين",audioFrom:"الصوت من",switchAudio:"تبديل الصوت",soundOn:"الصوت يعمل",splitBoth:"القناتان تعملان معًا، والصوت من قناة واحدة فقط",audioOnlyDesc:"استماع صوتي فقط مع توفير البيانات",dataSaver:"توفير البيانات",screenOffListen:"الاستماع مع إغلاق الشاشة",audioOnlyNote:"يُخفى الفيديو ويُختار أدنى مسار متاح؛ وإن لم يوفر البث مسارًا صوتيًا مستقلًا فقد يستمر المتصفح في تحميل فيديو منخفض الجودة.",liveNow:"مباشر الآن",haramMakkah:"الحرم المكي",haramMadinah:"المسجد النبوي",highestQuality:"أعلى جودة متاحة فعليًا في البث الرسمي: 360p",srcYoutube:"يوتيوب الرسمي (حتى 1080p)",srcHls:"البث المباشر HLS (حتى 360p)",srcNote:"العرض المقسم على مصدر HLS، ويوتيوب الرسمي لقناة واحدة بجودة أعلى",ytQualityNote:"تُطبَّق الجودة المختارة في مشغل يوتيوب، وقد يكيّفها يوتيوب تلقائيًا حسب الاتصال",notInHls:"غير متاحة في مصدر HLS — بدّل ليوتيوب الرسمي",switchToYt:"التبديل ليوتيوب الرسمي",share:"مشاركة",timeRemaining:"الوقت المتبقي",drawerSub:"رفيقك اليومي للقرآن والذكر",tasbih:"تسبيح",vibration:"اهتزاز",customDhikr:"ذكر مخصص",totalCount:"الإجمالي",elapsedShort:"مضى",tajweedMushaf:"مصحف التجويد الملوّن",kingFahdMushaf:"مصحف الملك فهد",mushafType:"نوع المصحف",chooseSurah:"اختر سورة",searchSurah:"ابحث عن سورة بالاسم أو الرقم…",tasbihSub:"سبّح واذكر بقلب مطمئن",resetLabel:"إعادة تعيين",makki:"مكية",madani:"مدنية",recent:"الأخيرة"};
const TR={
en:["Home","Quran","Adhkar","Prayer","Hadith","Live","Misbaha","Tafsir","Translation","Stories","Downloads","Sources","Settings","Next prayer","Morning adhkar","Evening adhkar","Continue reading","Interfaces","Choose from 30 interfaces","Back","Search…","Play","Pause","Stop","Next","Previous","Reciter","Choose reciter","Download all surahs","Delete all","Select all","Delete","Delete for sure?","Final confirmation: deletion is permanent","Cancel","Yes, delete","Surah","Page","Juz","Bookmark","Go to page","Index","Quality","Auto","Recommended","Not available in the official stream","Mute","Audio only","Sleep timer","Fullscreen","Retry","Watch on official YouTube","Makkah","Madinah","Country","State / Province","Muezzin","Adhan sound","Interface language","About","All","Sahih only","Hasan and above","Source","Grade","Virtue","Reset","Target","Count","Done today","Prayer adhkar","All Hisn al-Muslim chapters","Sequential","Repeat","Elapsed","Remaining","Download","Downloaded","Listen","Ayah tafsir","Meaning translation","Saved","Loading…","An error occurred, try again","No results","Choose country","Choose state","Preview","Current interface","Interface","Fajr","Sunrise","Dhuhr","Asr","Maghrib","Isha","Sleep adhkar","Listen to dhikr","Stop listening","Arabic speech is not available in this browser","Listen to one dhikr","Listen to all adhkar","Resume","Stop completely","Alert 20 minutes before prayer","Prayer is approaching: ","Before ","Minimize player","Show player","Ayah","Long-press and drag to reorder icons","Now playing","Paused","Today's prayer times","Fortify your day with remembrance of Allah","Peace for your heart before sleep","in","Hour","Minute","Second","Morning","Evening","Sleep","Prayers","Current dhikr","Repetitions","times","Tap to count","Up next","Completed","adhkar","Calm sound wave","of","No verified recording is available for this dhikr yet","Voice of Sheikh","Names of Allah","Meaning","Explanation","Qur'an evidence","Sunnah evidence","Scholars' statements","Related names","Names you have read","Mark as read","Unmark as read","Live from the Two Holy Mosques","Swap view","Focus channel","Show both","Audio from","Switch audio","Sound on","Both channels play together; sound comes from one channel only","Audio-only listening with data saving","Data saver","Listen with the screen off","Video is hidden and the lowest available track is chosen; if the stream has no separate audio track, the browser may still download low-quality video.","Live now","The Makkah Haram","The Prophet's Mosque","Highest quality actually available in the official stream: 360p","Official YouTube (up to 1080p)","HLS live stream (up to 360p)","Split view uses the HLS source; official YouTube is one channel at higher quality","The chosen quality is applied in the YouTube player, and YouTube may adapt it automatically to your connection","Not available on the HLS source — switch to official YouTube","Switch to official YouTube","Share","Time remaining","Your daily companion for Quran and dhikr","Tasbih","Vibration","Custom dhikr","Total","Elapsed","Tajweed Mushaf","King Fahd Mushaf","Mushaf type","Choose a surah","Search for a surah by name or number…","Glorify and remember with a tranquil heart","Reset","Makki","Madani","Recent"],
fr:["Accueil","Coran","Adhkar","Prière","Hadith","Direct","Misbaha","Tafsir","Traduction","Histoires","Téléchargements","Sources","Réglages","Prochaine prière","Adhkar du matin","Adhkar du soir","Continuer la lecture","Interfaces","Choisir parmi 30 interfaces","Retour","Rechercher…","Lire","Pause","Arrêter","Suivant","Précédent","Récitateur","Choisir le récitateur","Tout télécharger","Tout supprimer","Tout sélectionner","Supprimer","Supprimer vraiment ?","Confirmation finale : suppression définitive","Annuler","Oui, supprimer","Sourate","Page","Juz","Signet","Aller à la page","Index","Qualité","Auto","Recommandé","Non disponible dans le flux officiel","Muet","Audio seul","Minuterie","Plein écran","Réessayer","YouTube officiel","La Mecque","Médine","Pays","État / Province","Muezzin","Son de l'adhan","Langue","À propos","Tout","Sahih seulement","Hasan et plus","Source","Degré","Mérite","Réinitialiser","Objectif","Compteur","Fait aujourd'hui","Adhkar de la prière","Tous les chapitres","Enchaîné","Répéter","Écoulé","Restant","Télécharger","Téléchargé","Écouter","Tafsir du verset","Sens traduit","Enregistré","Chargement…","Erreur, réessayez","Aucun résultat","Choisir le pays","Choisir l'état","Écouter","Interface actuelle","Interface","Fajr","Lever du soleil","Dhuhr","Asr","Maghrib","Isha","Adhkar du sommeil","Écouter l'invocation","Arrêter l'écoute","La synthèse vocale arabe n'est pas disponible dans ce navigateur","Écouter une invocation","Écouter toutes les invocations","Reprendre","Arrêt complet","Alerte 20 minutes avant la prière","La prière approche : ","Avant ","Réduire le lecteur","Afficher le lecteur","Verset","Appui long et glisser pour réorganiser","Lecture en cours","En pause","Horaires du jour","Fortifie ta journée par le rappel d'Allah","Paix pour ton cœur avant le sommeil","dans","Heure","Minute","Seconde","Matin","Soir","Sommeil","Prières","Invocation actuelle","Répétitions","fois","Touchez pour compter","À venir","Terminé","invocations","Onde sonore apaisante","sur","Aucun enregistrement vérifié n'est encore disponible pour cette invocation","Voix du cheikh","Noms d'Allah","Signification","Explication","Preuves du Coran","Preuves de la Sunna","Paroles des savants","Noms liés","Noms lus","Marquer comme lu","Retirer la marque","En direct des deux mosquées sacrées","Inverser l'affichage","Centrer sur la chaîne","Afficher les deux","Son de","Changer le son","Son activé","Les deux chaînes jouent ensemble ; le son vient d'une seule chaîne","Écoute audio uniquement avec économie de données","Économie de données","Écouter écran éteint","La vidéo est masquée et la piste la plus basse est choisie ; sans piste audio séparée, le navigateur peut encore télécharger une vidéo basse qualité.","En direct","Le Haram de La Mecque","La Mosquée du Prophète","Qualité maximale réellement disponible dans le flux officiel : 360p","YouTube officiel (jusqu'à 1080p)","Diffusion HLS (jusqu'à 360p)","La vue partagée utilise la source HLS ; YouTube officiel est une seule chaîne en meilleure qualité","La qualité choisie est appliquée dans le lecteur YouTube, qui peut l'adapter automatiquement à votre connexion","Non disponible sur la source HLS — passez à YouTube officiel","Passer à YouTube officiel","Partager","Temps restant","Ton compagnon quotidien du Coran et du dhikr","Tasbih","Vibration","Dhikr personnalisé","Total","Écoulé","Mushaf Tajwid","Mushaf du roi Fahd","Type de mushaf","Choisir une sourate","Rechercher une sourate par nom ou numéro…","Glorifie et souviens-toi le cœur apaisé","Réinitialiser","Mecquoise","Médinoise","Récents"],
ur:["ہوم","قرآن","اذکار","نماز","حدیث","براہ راست","تسبیح","تفسیر","ترجمہ","قصے","ڈاؤن لوڈز","مصادر","ترتیبات","اگلی نماز","صبح کے اذکار","شام کے اذکار","تلاوت جاری رکھیں","انٹرفیس","30 انٹرفیس میں سے منتخب کریں","واپس","تلاش…","چلائیں","روکیں","بند کریں","اگلا","پچھلا","قاری","قاری منتخب کریں","تمام سورتیں ڈاؤن لوڈ کریں","سب حذف کریں","سب منتخب کریں","حذف کریں","کیا واقعی حذف کریں؟","آخری تصدیق: حذف مستقل ہے","منسوخ","ہاں، حذف کریں","سورت","صفحہ","پارہ","نشان","صفحے پر جائیں","فہرست","معیار","خودکار","تجویز کردہ","سرکاری نشریات میں دستیاب نہیں","خاموش","صرف آواز","نیند ٹائمر","فل اسکرین","دوبارہ کوشش","سرکاری یوٹیوب","مکہ مکرمہ","مدینہ منورہ","ملک","صوبہ / ریاست","مؤذن","اذان کی آواز","زبان","تعارف","سب","صرف صحیح","حسن اور اوپر","مصدر","درجہ","فضیلت","ری سیٹ","ہدف","گنتی","آج مکمل","نماز کے اذکار","حصن المسلم کے تمام ابواب","مسلسل","دہرائیں","گزرا ہوا","باقی","ڈاؤن لوڈ","ڈاؤن لوڈ ہو گیا","سنیں","آیت کی تفسیر","معنی کا ترجمہ","محفوظ ہو گیا","لوڈ ہو رہا ہے…","خرابی، دوبارہ کوشش کریں","کوئی نتیجہ نہیں","ملک منتخب کریں","صوبہ منتخب کریں","سنیں","موجودہ انٹرفیس","انٹرفیس","فجر","طلوع آفتاب","ظہر","عصر","مغرب","عشاء","سونے کے اذکار","ذکر سنیں","سننا بند کریں","اس براؤزر میں عربی آواز دستیاب نہیں","ایک ذکر سنیں","تمام اذکار سنیں","جاری رکھیں","مکمل بند کریں","نماز سے 20 منٹ پہلے اطلاع","نماز کا وقت قریب ہے: ","سے پہلے ","پلیئر چھوٹا کریں","پلیئر دکھائیں","آیت","آئیکن ترتیب دینے کے لیے دیر تک دبا کر کھینچیں","اب تلاوت ہو رہی ہے","رکا ہوا","آج کے اوقات","اپنے دن کو اللہ کے ذکر سے محفوظ کریں","سونے سے پہلے دل کا سکون","بعد","گھنٹہ","منٹ","سیکنڈ","صبح","شام","نیند","نمازیں","موجودہ ذکر","تکرار کی تعداد","مرتبہ","گننے کے لیے دبائیں","اگلے","مکمل","اذکار","پرسکون صوتی لہر","میں سے","اس ذکر کی کوئی مستند ریکارڈنگ ابھی دستیاب نہیں","شیخ کی آواز میں","اللہ کے نام","معنی","شرح","قرآن کے دلائل","سنت کے دلائل","علماء کے اقوال","متعلقہ نام","پڑھے ہوئے نام","پڑھا ہوا نشان لگائیں","نشان ہٹائیں","حرمین شریفین سے براہ راست","منظر بدلیں","چینل پر توجہ دیں","دونوں دکھائیں","آواز از","آواز بدلیں","آواز آن ہے","دونوں چینل ساتھ چلتے ہیں؛ آواز صرف ایک چینل سے آتی ہے","ڈیٹا بچت کے ساتھ صرف آڈیو سننا","ڈیٹا بچت","اسکرین بند کرکے سنیں","ویڈیو چھپا دی جاتی ہے اور سب سے کم ٹریک منتخب ہوتا ہے؛ اگر الگ آڈیو ٹریک نہ ہو تو براؤزر کم معیار کی ویڈیو ڈاؤن لوڈ کر سکتا ہے۔","ابھی براہ راست","حرم مکی","مسجد نبوی","سرکاری اسٹریم میں اصل زیادہ سے زیادہ معیار: 360p","سرکاری یوٹیوب (1080p تک)","HLS لائیو اسٹریم (360p تک)","تقسیم شدہ منظر HLS ماخذ پر ہے؛ سرکاری یوٹیوب ایک چینل اعلیٰ معیار میں ہے","منتخب معیار یوٹیوب پلیئر میں لاگو ہوتا ہے، اور یوٹیوب اسے کنکشن کے مطابق خود بدل سکتا ہے","HLS ماخذ پر دستیاب نہیں — سرکاری یوٹیوب پر جائیں","سرکاری یوٹیوب پر جائیں","شیئر کریں","باقی وقت","قرآن و ذکر کے لیے آپ کا روزمرہ ساتھی","تسبیح","وائبریشن","کسٹم ذکر","مجموعی","گزرا","تجوید مصحف","مصحف ملک فہد","مصحف کی قسم","سورہ منتخب کریں","نام یا نمبر سے سورہ تلاش کریں…","مطمئن دل سے تسبیح اور ذکر کریں","ری سیٹ","مکی","مدنی","حالیہ"],
id:["Beranda","Quran","Zikir","Salat","Hadis","Siaran Langsung","Tasbih","Tafsir","Terjemahan","Kisah","Unduhan","Sumber","Pengaturan","Salat berikutnya","Zikir pagi","Zikir petang","Lanjutkan membaca","Antarmuka","Pilih dari 30 antarmuka","Kembali","Cari…","Putar","Jeda","Berhenti","Berikutnya","Sebelumnya","Qari","Pilih qari","Unduh semua surah","Hapus semua","Pilih semua","Hapus","Yakin hapus?","Konfirmasi akhir: penghapusan permanen","Batal","Ya, hapus","Surah","Halaman","Juz","Penanda","Ke halaman","Indeks","Kualitas","Otomatis","Disarankan","Tidak tersedia di siaran resmi","Bisukan","Audio saja","Timer tidur","Layar penuh","Coba lagi","YouTube resmi","Makkah","Madinah","Negara","Provinsi / Negara bagian","Muazin","Suara azan","Bahasa","Tentang","Semua","Sahih saja","Hasan ke atas","Sumber","Derajat","Keutamaan","Atur ulang","Target","Hitungan","Selesai hari ini","Zikir salat","Semua bab Hisnul Muslim","Berurutan","Ulangi","Berlalu","Tersisa","Unduh","Terunduh","Dengarkan","Tafsir ayat","Terjemahan makna","Tersimpan","Memuat…","Terjadi kesalahan, coba lagi","Tidak ada hasil","Pilih negara","Pilih provinsi","Dengar","Antarmuka saat ini","Antarmuka","Subuh","Terbit","Zuhur","Asar","Magrib","Isya","Zikir tidur","Dengarkan zikir","Berhenti mendengarkan","Suara bahasa Arab tidak tersedia di browser ini","Dengarkan satu zikir","Dengarkan semua zikir","Lanjutkan","Berhenti sepenuhnya","Pengingat 20 menit sebelum salat","Waktu salat mendekat: ","Sebelum ","Perkecil pemutar","Tampilkan pemutar","Ayat","Tekan lama dan seret untuk mengatur ikon","Sedang diputar","Dijeda","Jadwal hari ini","Bentengi harimu dengan zikir kepada Allah","Ketenangan hati sebelum tidur","dalam","Jam","Menit","Detik","Pagi","Petang","Tidur","Salat","Zikir saat ini","Jumlah pengulangan","kali","Ketuk untuk menghitung","Berikutnya","Selesai","zikir","Gelombang suara yang tenang","dari","Belum ada rekaman terverifikasi untuk zikir ini","Suara Syaikh","Nama-nama Allah","Makna","Penjelasan","Dalil Al-Quran","Dalil Sunnah","Perkataan ulama","Nama terkait","Nama yang telah dibaca","Tandai sudah dibaca","Hapus tanda","Langsung dari Dua Masjid Suci","Tukar tampilan","Fokus saluran","Tampilkan keduanya","Audio dari","Ganti audio","Suara aktif","Kedua saluran diputar bersama; suara hanya dari satu saluran","Mendengarkan audio saja dengan hemat data","Hemat data","Dengarkan dengan layar mati","Video disembunyikan dan trek terendah dipilih; jika tidak ada trek audio terpisah, browser mungkin tetap mengunduh video kualitas rendah.","Sedang langsung","Masjidil Haram Makkah","Masjid Nabawi","Kualitas tertinggi yang benar-benar tersedia di siaran resmi: 360p","YouTube resmi (hingga 1080p)","Siaran langsung HLS (hingga 360p)","Tampilan terbagi memakai sumber HLS; YouTube resmi satu saluran dengan kualitas lebih tinggi","Kualitas pilihan diterapkan di pemutar YouTube, dan YouTube dapat menyesuaikannya otomatis dengan koneksi Anda","Tidak tersedia di sumber HLS — beralih ke YouTube resmi","Beralih ke YouTube resmi","Bagikan","Waktu tersisa","Teman harianmu untuk Quran dan zikir","Tasbih","Getaran","Zikir khusus","Total","Berlalu","Mushaf Tajwid","Mushaf Raja Fahd","Jenis mushaf","Pilih surah","Cari surah berdasarkan nama atau nomor…","Bertasbih dan berzikir dengan hati tenang","Atur ulang","Makkiyah","Madaniyah","Terbaru"],
tr:["Ana Sayfa","Kur'an","Zikirler","Namaz","Hadis","Canlı Yayın","Tesbih","Tefsir","Çeviri","Kıssalar","İndirilenler","Kaynaklar","Ayarlar","Sonraki namaz","Sabah zikirleri","Akşam zikirleri","Okumaya devam et","Arayüzler","30 arayüzden seç","Geri","Ara…","Oynat","Duraklat","Durdur","Sonraki","Önceki","Okuyucu","Okuyucu seç","Tüm sureleri indir","Tümünü sil","Tümünü seç","Sil","Silmek istiyor musunuz?","Son onay: silme kalıcıdır","İptal","Evet, sil","Sure","Sayfa","Cüz","Yer işareti","Sayfaya git","Fihrist","Kalite","Otomatik","Önerilen","Resmi yayında yok","Sessiz","Sadece ses","Uyku zamanlayıcı","Tam ekran","Tekrar dene","Resmi YouTube","Mekke","Medine","Ülke","İl / Eyalet","Müezzin","Ezan sesi","Dil","Hakkında","Tümü","Sadece sahih","Hasen ve üzeri","Kaynak","Derece","Fazilet","Sıfırla","Hedef","Sayaç","Bugün tamamlandı","Namaz zikirleri","Hisnü'l-Müslim'in tüm bölümleri","Ardışık","Tekrar","Geçen","Kalan","İndir","İndirildi","Dinle","Ayet tefsiri","Meâl çevirisi","Kaydedildi","Yükleniyor…","Hata oluştu, tekrar deneyin","Sonuç yok","Ülke seç","İl seç","Dinle","Geçerli arayüz","Arayüz","İmsak","Güneş","Öğle","İkindi","Akşam","Yatsı","Uyku zikirleri","Zikri dinle","Dinlemeyi durdur","Bu tarayıcıda Arapça seslendirme yok","Tek zikir dinle","Tüm zikirleri dinle","Devam et","Tamamen durdur","Namazdan 20 dakika önce uyarı","Namaz vakti yaklaşıyor: "," öncesi ","Oynatıcıyı küçült","Oynatıcıyı göster","Ayet","Simgeleri sıralamak için basılı tutup sürükleyin","Şimdi çalıyor","Duraklatıldı","Bugünün vakitleri","Günün Allah'ı zikirle korunsun","Uyumadan önce kalbine huzur","sonra","Saat","Dakika","Saniye","Sabah","Akşam","Uyku","Namazlar","Şu anki zikir","Tekrar sayısı","kez","Saymak için dokunun","Sıradaki","Tamamlandı","zikir","Sakin ses dalgası","/","Bu zikir için henüz doğrulanmış kayıt yok","Şeyhin sesiyle","Allah'ın İsimleri","Anlamı","Açıklama","Kur'an delilleri","Sünnet delilleri","Âlimlerin sözleri","İlgili isimler","Okuduğunuz isimler","Okundu işaretle","İşareti kaldır","İki Kutsal Mescid'den canlı","Görünümü değiştir","Kanala odaklan","İkisini de göster","Ses kaynağı","Sesi değiştir","Ses açık","İki kanal birlikte oynar; ses yalnızca bir kanaldan gelir","Veri tasarrufuyla yalnızca ses dinleme","Veri tasarrufu","Ekran kapalıyken dinle","Video gizlenir ve en düşük parça seçilir; ayrı ses parçası yoksa tarayıcı düşük kaliteli video indirmeye devam edebilir.","Şimdi canlı","Mekke Haremi","Mescid-i Nebevi","Resmî yayında gerçekten mevcut en yüksek kalite: 360p","Resmî YouTube (1080p'ye kadar)","HLS canlı yayın (360p'ye kadar)","Bölünmüş görünüm HLS kaynağını kullanır; resmî YouTube tek kanal, daha yüksek kalite","Seçilen kalite YouTube oynatıcısında uygulanır; YouTube bağlantınıza göre otomatik uyarlayabilir","HLS kaynağında yok — resmî YouTube'a geçin","Resmî YouTube'a geç","Paylaş","Kalan süre","Kur'an ve zikir için günlük arkadaşın","Tesbih","Titreşim","Özel zikir","Toplam","Geçen","Tecvid Mushafı","Kral Fahd Mushafı","Mushaf türü","Sure seç","Sureyi ad veya numarayla arayın…","Huzurlu bir kalple tesbih et ve zikret","Sıfırla","Mekki","Medeni","Son"],
es:["Inicio","Corán","Adhkar","Oración","Hadiz","En vivo","Misbaha","Tafsir","Traducción","Historias","Descargas","Fuentes","Ajustes","Próxima oración","Adhkar de la mañana","Adhkar de la tarde","Seguir leyendo","Interfaces","Elige entre 30 interfaces","Atrás","Buscar…","Reproducir","Pausa","Detener","Siguiente","Anterior","Recitador","Elegir recitador","Descargar todas las suras","Borrar todo","Seleccionar todo","Borrar","¿Borrar seguro?","Confirmación final: borrado permanente","Cancelar","Sí, borrar","Sura","Página","Yuz","Marcador","Ir a la página","Índice","Calidad","Automática","Recomendada","No disponible en la emisión oficial","Silencio","Solo audio","Temporizador","Pantalla completa","Reintentar","YouTube oficial","La Meca","Medina","País","Estado / Provincia","Almuédano","Sonido del adhan","Idioma","Acerca de","Todo","Solo sahih","Hasan o superior","Fuente","Grado","Virtud","Reiniciar","Meta","Cuenta","Hecho hoy","Adhkar de la oración","Todos los capítulos","Continuo","Repetir","Transcurrido","Restante","Descargar","Descargado","Escuchar","Tafsir del versículo","Traducción del sentido","Guardado","Cargando…","Error, inténtalo de nuevo","Sin resultados","Elegir país","Elegir estado","Escuchar","Interfaz actual","Interfaz","Fajr","Amanecer","Dhuhr","Asr","Magrib","Isha","Adhkar del sueño","Escuchar la invocación","Detener la escucha","La voz en árabe no está disponible en este navegador","Escuchar una invocación","Escuchar todas las invocaciones","Reanudar","Detener por completo","Aviso 20 minutos antes de la oración","Se acerca la oración: ","Antes de ","Minimizar reproductor","Mostrar reproductor","Aya","Mantén pulsado y arrastra para ordenar","Reproduciendo","En pausa","Horarios de hoy","Protege tu día con el recuerdo de Allah","Paz para tu corazón antes de dormir","en","Hora","Minuto","Segundo","Mañana","Tarde","Sueño","Oraciones","Dhikr actual","Repeticiones","veces","Toca para contar","A continuación","Completado","adhkar","Onda sonora tranquila","de","Aún no hay una grabación verificada para este dhikr","Voz del sheij","Nombres de Allah","Significado","Explicación","Evidencia del Corán","Evidencia de la Sunna","Dichos de los sabios","Nombres relacionados","Nombres leídos","Marcar como leído","Quitar la marca","En directo desde las dos mezquitas sagradas","Intercambiar vista","Enfocar canal","Mostrar ambos","Audio de","Cambiar audio","Sonido activado","Ambos canales se reproducen a la vez; el sonido viene de un solo canal","Escucha solo audio con ahorro de datos","Ahorro de datos","Escuchar con la pantalla apagada","El vídeo se oculta y se elige la pista más baja; si no hay pista de audio separada, el navegador puede seguir descargando vídeo de baja calidad.","En directo ahora","El Haram de La Meca","La Mezquita del Profeta","Calidad máxima realmente disponible en la emisión oficial: 360p","YouTube oficial (hasta 1080p)","Transmisión HLS (hasta 360p)","La vista dividida usa la fuente HLS; YouTube oficial es un solo canal con mayor calidad","La calidad elegida se aplica en el reproductor de YouTube, que puede adaptarla automáticamente a tu conexión","No disponible en la fuente HLS: cambia a YouTube oficial","Cambiar a YouTube oficial","Compartir","Tiempo restante","Tu compañero diario del Corán y el dhikr","Tasbih","Vibración","Dhikr personalizado","Total","Transcurrido","Mushaf de taywid","Mushaf del rey Fahd","Tipo de mushaf","Elegir una sura","Buscar una sura por nombre o número…","Glorifica y recuerda con el corazón tranquilo","Restablecer","Mecana","Medinense","Recientes"],
de:["Start","Koran","Adhkar","Gebet","Hadith","Live","Misbaha","Tafsir","Übersetzung","Geschichten","Downloads","Quellen","Einstellungen","Nächstes Gebet","Morgen-Adhkar","Abend-Adhkar","Weiterlesen","Oberflächen","Aus 30 Oberflächen wählen","Zurück","Suchen…","Abspielen","Pause","Stopp","Weiter","Zurück","Rezitator","Rezitator wählen","Alle Suren laden","Alle löschen","Alle auswählen","Löschen","Wirklich löschen?","Letzte Bestätigung: Löschen ist endgültig","Abbrechen","Ja, löschen","Sure","Seite","Dschuz","Lesezeichen","Zu Seite","Index","Qualität","Automatisch","Empfohlen","Im offiziellen Stream nicht verfügbar","Stumm","Nur Audio","Schlaftimer","Vollbild","Erneut versuchen","Offizielles YouTube","Mekka","Medina","Land","Bundesland / Provinz","Muezzin","Adhan-Ton","Sprache","Über","Alle","Nur sahih","Hasan und höher","Quelle","Grad","Vorzug","Zurücksetzen","Ziel","Zähler","Heute erledigt","Gebets-Adhkar","Alle Kapitel von Hisn al-Muslim","Fortlaufend","Wiederholen","Vergangen","Verbleibend","Herunterladen","Heruntergeladen","Anhören","Vers-Tafsir","Bedeutungsübersetzung","Gespeichert","Lädt…","Fehler, bitte erneut versuchen","Keine Ergebnisse","Land wählen","Provinz wählen","Anhören","Aktuelle Oberfläche","Oberfläche","Fadschr","Sonnenaufgang","Dhuhr","Asr","Maghrib","Ischa","Schlaf-Adhkar","Dhikr anhören","Anhören stoppen","Arabische Sprachausgabe in diesem Browser nicht verfügbar","Ein Dhikr anhören","Alle Dhikr anhören","Fortsetzen","Ganz stoppen","Hinweis 20 Minuten vor dem Gebet","Gebetszeit naht: ","Vor ","Player minimieren","Player anzeigen","Vers","Lang drücken und ziehen zum Sortieren","Wird abgespielt","Pausiert","Zeiten heute","Schütze deinen Tag mit dem Gedenken an Allah","Ruhe für dein Herz vor dem Schlaf","in","Stunde","Minute","Sekunde","Morgen","Abend","Schlaf","Gebete","Aktueller Dhikr","Wiederholungen","Mal","Tippen zum Zählen","Als Nächstes","Abgeschlossen","Adhkar","Ruhige Klangwelle","von","Für diesen Dhikr ist noch keine geprüfte Aufnahme verfügbar","Stimme von Scheich","Namen Allahs","Bedeutung","Erklärung","Koran-Belege","Sunna-Belege","Aussagen der Gelehrten","Verwandte Namen","Gelesene Namen","Als gelesen markieren","Markierung entfernen","Live aus den beiden heiligen Moscheen","Ansicht tauschen","Kanal fokussieren","Beide anzeigen","Ton von","Ton wechseln","Ton an","Beide Kanäle laufen zusammen; der Ton kommt nur von einem Kanal","Nur Audio hören mit Datensparmodus","Datensparen","Mit ausgeschaltetem Bildschirm hören","Das Video wird ausgeblendet und die niedrigste Spur gewählt; ohne separate Tonspur lädt der Browser möglicherweise weiterhin Video in niedriger Qualität.","Jetzt live","Der Haram von Mekka","Die Prophetenmoschee","Höchste tatsächlich verfügbare Qualität im offiziellen Stream: 360p","Offizielles YouTube (bis 1080p)","HLS-Livestream (bis 360p)","Die geteilte Ansicht nutzt die HLS-Quelle; offizielles YouTube ist ein Kanal in höherer Qualität","Die gewählte Qualität wird im YouTube-Player angewendet; YouTube kann sie automatisch an Ihre Verbindung anpassen","In der HLS-Quelle nicht verfügbar — zum offiziellen YouTube wechseln","Zum offiziellen YouTube wechseln","Teilen","Verbleibende Zeit","Dein täglicher Begleiter für Koran und Dhikr","Tasbih","Vibration","Eigener Dhikr","Gesamt","Vergangen","Tadschwid-Mushaf","König-Fahd-Mushaf","Mushaf-Typ","Sure wählen","Sure nach Name oder Nummer suchen…","Preise und gedenke mit ruhigem Herzen","Zurücksetzen","Mekkanisch","Medinensisch","Zuletzt"],
bn:["হোম","কুরআন","আযকার","নামাজ","হাদিস","লাইভ","তাসবিহ","তাফসির","অনুবাদ","কাহিনি","ডাউনলোড","উৎস","সেটিংস","পরবর্তী নামাজ","সকালের আযকার","সন্ধ্যার আযকার","পড়া চালিয়ে যান","ইন্টারফেস","৩০টি ইন্টারফেস থেকে বেছে নিন","ফিরুন","খুঁজুন…","চালান","বিরতি","বন্ধ","পরবর্তী","আগের","ক্বারী","ক্বারী বেছে নিন","সব সূরা ডাউনলোড","সব মুছুন","সব নির্বাচন","মুছুন","নিশ্চিত মুছবেন?","চূড়ান্ত নিশ্চিতকরণ: মুছে ফেলা স্থায়ী","বাতিল","হ্যাঁ, মুছুন","সূরা","পৃষ্ঠা","পারা","বুকমার্ক","পৃষ্ঠায় যান","সূচি","মান","স্বয়ংক্রিয়","প্রস্তাবিত","অফিসিয়াল সম্প্রচারে নেই","নীরব","শুধু অডিও","স্লিপ টাইমার","ফুলস্ক্রিন","আবার চেষ্টা","অফিসিয়াল ইউটিউব","মক্কা","মদিনা","দেশ","রাজ্য / প্রদেশ","মুয়াজ্জিন","আযানের শব্দ","ভাষা","সম্পর্কে","সব","শুধু সহিহ","হাসান ও তার ঊর্ধ্বে","উৎস","মান","ফজিলত","রিসেট","লক্ষ্য","গণনা","আজ সম্পন্ন","নামাজের আযকার","হিসনুল মুসলিমের সব অধ্যায়","ধারাবাহিক","পুনরাবৃত্তি","অতিবাহিত","বাকি","ডাউনলোড","ডাউনলোড হয়েছে","শুনুন","আয়াতের তাফসির","অর্থের অনুবাদ","সংরক্ষিত","লোড হচ্ছে…","ত্রুটি, আবার চেষ্টা করুন","কোনো ফলাফল নেই","দেশ বেছে নিন","রাজ্য বেছে নিন","শুনুন","বর্তমান ইন্টারফেস","ইন্টারফেস","ফজর","সূর্যোদয়","যোহর","আসর","মাগরিব","ইশা","ঘুমের আযকার","যিকর শুনুন","শোনা বন্ধ করুন","এই ব্রাউজারে আরবি কণ্ঠ উপলব্ধ নয়","একটি যিকর শুনুন","সব যিকর শুনুন","আবার শুরু","সম্পূর্ণ বন্ধ","নামাজের ২০ মিনিট আগে সতর্কতা","নামাজের সময় ঘনিয়ে এসেছে: ","আগে ","প্লেয়ার ছোট করুন","প্লেয়ার দেখান","আয়াত","আইকন সাজাতে চেপে ধরে টানুন","এখন চলছে","থামানো","আজকের সময়","আল্লাহর যিকরে আপনার দিন সুরক্ষিত হোক","ঘুমের আগে হৃদয়ের প্রশান্তি","পরে","ঘণ্টা","মিনিট","সেকেন্ড","সকাল","সন্ধ্যা","ঘুম","নামাজসমূহ","বর্তমান যিকর","পুনরাবৃত্তির সংখ্যা","বার","গণনা করতে চাপুন","পরবর্তী","সম্পন্ন","আযকার","শান্ত শব্দতরঙ্গ","এর মধ্যে","এই যিকরের জন্য এখনো কোনো যাচাইকৃত রেকর্ডিং নেই","শায়খের কণ্ঠে","আল্লাহর নামসমূহ","অর্থ","ব্যাখ্যা","কুরআনের দলিল","সুন্নাহর দলিল","আলেমদের বক্তব্য","সম্পর্কিত নাম","পড়া নামসমূহ","পড়া হিসেবে চিহ্নিত করুন","চিহ্ন সরান","দুই পবিত্র মসজিদ থেকে সরাসরি","দৃশ্য অদলবদল","চ্যানেলে ফোকাস","দুটোই দেখান","অডিও যেখান থেকে","অডিও বদলান","শব্দ চালু","দুটি চ্যানেল একসঙ্গে চলে; শব্দ আসে শুধু একটি চ্যানেল থেকে","ডেটা সাশ্রয়ে শুধু অডিও শোনা","ডেটা সাশ্রয়","স্ক্রিন বন্ধ করে শুনুন","ভিডিও লুকানো হয় এবং সর্বনিম্ন ট্র্যাক বেছে নেওয়া হয়; আলাদা অডিও ট্র্যাক না থাকলে ব্রাউজার কম মানের ভিডিও ডাউনলোড করতে পারে।","এখন সরাসরি","মক্কার হারাম","মসজিদে নববী","অফিসিয়াল স্ট্রিমে প্রকৃত সর্বোচ্চ মান: 360p","অফিসিয়াল ইউটিউব (1080p পর্যন্ত)","HLS লাইভ স্ট্রিম (360p পর্যন্ত)","বিভক্ত দৃশ্য HLS উৎসে; অফিসিয়াল ইউটিউব একটি চ্যানেল উচ্চ মানে","নির্বাচিত মান ইউটিউব প্লেয়ারে প্রয়োগ হয়, ইউটিউব সংযোগ অনুযায়ী স্বয়ংক্রিয়ভাবে বদলাতে পারে","HLS উৎসে নেই — অফিসিয়াল ইউটিউবে যান","অফিসিয়াল ইউটিউবে যান","শেয়ার","অবশিষ্ট সময়","কুরআন ও যিকরের জন্য আপনার দৈনন্দিন সঙ্গী","তাসবিহ","কম্পন","কাস্টম যিকর","মোট","অতিবাহিত","তাজবীদ মুসহাফ","বাদশাহ ফাহদ মুসহাফ","মুসহাফের ধরন","সূরা বাছুন","নাম বা নম্বর দিয়ে সূরা খুঁজুন…","প্রশান্ত হৃদয়ে তাসবিহ ও যিকর করুন","রিসেট","মাক্কি","মাদানি","সাম্প্রতিক"],
ru:["Главная","Коран","Азкары","Намаз","Хадисы","Прямой эфир","Мисбаха","Тафсир","Перевод","Истории","Загрузки","Источники","Настройки","Следующий намаз","Утренние азкары","Вечерние азкары","Продолжить чтение","Интерфейсы","Выбрать из 30 интерфейсов","Назад","Поиск…","Играть","Пауза","Стоп","Далее","Назад","Чтец","Выбрать чтеца","Скачать все суры","Удалить всё","Выбрать всё","Удалить","Точно удалить?","Последнее подтверждение: удаление навсегда","Отмена","Да, удалить","Сура","Страница","Джуз","Закладка","К странице","Оглавление","Качество","Авто","Рекомендуется","Нет в официальном эфире","Без звука","Только аудио","Таймер сна","Во весь экран","Повторить","Официальный YouTube","Мекка","Медина","Страна","Область / штат","Муэдзин","Звук азана","Язык","О программе","Все","Только сахих","Хасан и выше","Источник","Степень","Достоинство","Сброс","Цель","Счёт","Сделано сегодня","Азкары намаза","Все главы Хисн аль-Муслим","Подряд","Повтор","Прошло","Осталось","Скачать","Скачано","Слушать","Тафсир аята","Перевод смысла","Сохранено","Загрузка…","Ошибка, попробуйте снова","Нет результатов","Выбрать страну","Выбрать область","Слушать","Текущий интерфейс","Интерфейс","Фаджр","Восход","Зухр","Аср","Магриб","Иша","Азкары перед сном","Слушать азкар","Остановить прослушивание","Арабская озвучка недоступна в этом браузере","Слушать один азкар","Слушать все азкары","Продолжить","Полная остановка","Напоминание за 20 минут до намаза","Приближается намаз: ","Перед ","Свернуть плеер","Показать плеер","Аят","Удерживайте и перетаскивайте значки","Сейчас звучит","Пауза","Расписание на сегодня","Укрепите день поминанием Аллаха","Покой сердцу перед сном","через","Час","Минута","Секунда","Утро","Вечер","Сон","Намазы","Текущий азкар","Количество повторений","раз","Нажмите, чтобы считать","Далее","Завершено","азкаров","Спокойная звуковая волна","из","Для этого азкара пока нет проверенной записи","Голос шейха","Имена Аллаха","Значение","Объяснение","Доказательства из Корана","Доказательства из Сунны","Слова учёных","Связанные имена","Прочитанные имена","Отметить как прочитанное","Снять отметку","Прямая трансляция из двух священных мечетей","Поменять вид","Фокус на канале","Показать оба","Звук с канала","Сменить звук","Звук включён","Оба канала играют вместе; звук идёт только с одного канала","Прослушивание только аудио с экономией трафика","Экономия трафика","Слушать с выключенным экраном","Видео скрывается и выбирается самая низкая дорожка; без отдельной аудиодорожки браузер может продолжать загружать видео низкого качества.","Сейчас в эфире","Харам Мекки","Мечеть Пророка","Максимальное качество, реально доступное в официальном потоке: 360p","Официальный YouTube (до 1080p)","Прямой эфир HLS (до 360p)","Разделённый вид — на источнике HLS; официальный YouTube — один канал в лучшем качестве","Выбранное качество применяется в плеере YouTube, который может автоматически адаптировать его под соединение","Недоступно в источнике HLS — переключитесь на официальный YouTube","Переключиться на официальный YouTube","Поделиться","Оставшееся время","Ваш ежедневный спутник для Корана и зикра","Тасбих","Вибрация","Свой зикр","Итого","Прошло","Мусхаф таджвида","Мусхаф короля Фахда","Тип мусхафа","Выбрать суру","Поиск суры по названию или номеру…","Прославляй и поминай со спокойным сердцем","Сброс","Мекканская","Мединская","Недавние"],
zh:["主页","古兰经","赞词","礼拜","圣训","直播","念珠","经注","译文","故事","下载","来源","设置","下一次礼拜","晨间赞词","晚间赞词","继续阅读","界面","从30种界面中选择","返回","搜索…","播放","暂停","停止","下一个","上一个","诵读者","选择诵读者","下载全部章节","全部删除","全选","删除","确定删除吗？","最后确认：删除不可恢复","取消","是，删除","章","页","卷","书签","转到页","目录","画质","自动","推荐","官方直播中不可用","静音","仅音频","睡眠定时","全屏","重试","官方YouTube","麦加","麦地那","国家","省 / 州","宣礼员","宣礼声","语言","关于","全部","仅可靠圣训","良好及以上","来源","等级","功德","重置","目标","计数","今日完成","礼拜赞词","《穆斯林的堡垒》全部章节","连续播放","重复","已播放","剩余","下载","已下载","收听","节文经注","意义译文","已保存","加载中…","出错，请重试","无结果","选择国家","选择省份","试听","当前界面","界面","晨礼","日出","晌礼","晡礼","昏礼","宵礼","睡前赞词","聆听赞词","停止聆听","此浏览器不支持阿拉伯语语音","聆听一条赞词","聆听全部赞词","继续","完全停止","礼拜前20分钟提醒","礼拜时间临近：","之前 ","收起播放器","显示播放器","经文","长按并拖动以排列图标","正在播放","已暂停","今日礼拜时间","以记念真主护佑你的一天","睡前心灵的安宁","后","时","分","秒","早晨","傍晚","睡前","礼拜","当前赞词","重复次数","次","点击计数","接下来","已完成","条赞词","平静的声波","/","此赞词尚无经核实的录音","谢赫的声音","真主的尊名","含义","讲解","古兰经证据","圣训证据","学者言论","相关尊名","已读尊名","标记为已读","取消标记","两圣寺直播","交换画面","聚焦频道","显示两个频道","声音来自","切换声音","声音已开","两个频道同时播放；声音只来自一个频道","省流量纯音频收听","省流量","熄屏收听","视频将被隐藏并选择最低码率轨道；若直播没有独立音频轨道，浏览器仍可能下载低画质视频。","正在直播","麦加禁寺","先知清真寺","官方直播实际可用的最高画质：360p","官方 YouTube（最高 1080p）","HLS 直播（最高 360p）","分屏视图使用 HLS 源；官方 YouTube 为单频道更高画质","所选画质会在 YouTube 播放器中应用，YouTube 可能根据网络自动调整","HLS 源不支持 — 请切换到官方 YouTube","切换到官方 YouTube","分享","剩余时间","你每日的古兰经与赞词伙伴","赞念","振动","自定义赞词","总计","已播放","诵读规则古兰经","法赫德国王古兰经","古兰经版本","选择章节","按名称或编号搜索苏拉…","以安宁的心赞颂与记念","重置","麦加章","麦地那章","最近"],
hi:["होम","क़ुरआन","अज़कार","नमाज़","हदीस","लाइव","तस्बीह","तफ़सीर","अनुवाद","क़िस्से","डाउनलोड","स्रोत","सेटिंग्स","अगली नमाज़","सुबह के अज़कार","शाम के अज़कार","पढ़ना जारी रखें","इंटरफ़ेस","30 इंटरफ़ेस में से चुनें","वापस","खोजें…","चलाएँ","रोकें","बंद करें","अगला","पिछला","क़ारी","क़ारी चुनें","सभी सूरह डाउनलोड करें","सब हटाएँ","सब चुनें","हटाएँ","क्या सचमुच हटाएँ?","अंतिम पुष्टि: हटाना स्थायी है","रद्द करें","हाँ, हटाएँ","सूरह","पृष्ठ","पारा","बुकमार्क","पृष्ठ पर जाएँ","सूची","गुणवत्ता","स्वचालित","अनुशंसित","आधिकारिक प्रसारण में उपलब्ध नहीं","मौन","केवल ऑडियो","स्लीप टाइमर","फ़ुलस्क्रीन","फिर कोशिश करें","आधिकारिक YouTube","मक्का","मदीना","देश","राज्य / प्रांत","मुअज़्ज़िन","अज़ान की आवाज़","भाषा","परिचय","सभी","केवल सहीह","हसन और ऊपर","स्रोत","दर्जा","फ़ज़ीलत","रीसेट","लक्ष्य","गिनती","आज पूरा","नमाज़ के अज़कार","हिस्नुल मुस्लिम के सभी अध्याय","लगातार","दोहराएँ","बीता हुआ","शेष","डाउनलोड","डाउनलोड हो गया","सुनें","आयत की तफ़सीर","अर्थ का अनुवाद","सहेजा गया","लोड हो रहा है…","त्रुटि, फिर कोशिश करें","कोई परिणाम नहीं","देश चुनें","राज्य चुनें","सुनें","वर्तमान इंटरफ़ेस","इंटरफ़ेस","फ़ज्र","सूर्योदय","ज़ुहर","अस्र","मग़रिब","इशा","सोने के अज़कार","ज़िक्र सुनें","सुनना बंद करें","इस ब्राउज़र में अरबी आवाज़ उपलब्ध नहीं","एक ज़िक्र सुनें","सभी अज़कार सुनें","जारी रखें","पूरी तरह बंद करें","नमाज़ से 20 मिनट पहले सूचना","नमाज़ का समय क़रीब है: ","से पहले ","प्लेयर छोटा करें","प्लेयर दिखाएँ","आयत","आइकन क्रमबद्ध करने के लिए देर तक दबाकर खींचें","अब चल रहा है","रुका हुआ","आज के समय","अल्लाह के ज़िक्र से अपने दिन की हिफ़ाज़त करें","सोने से पहले दिल का सुकून","बाद","घंटा","मिनट","सेकंड","सुबह","शाम","नींद","नमाज़ें","वर्तमान ज़िक्र","दोहराव की संख्या","बार","गिनने के लिए दबाएँ","आगे","पूर्ण","अज़कार","शांत ध्वनि तरंग","में से","इस ज़िक्र की कोई प्रमाणित रिकॉर्डिंग अभी उपलब्ध नहीं है","शेख़ की आवाज़ में","अल्लाह के नाम","अर्थ","व्याख्या","क़ुरआन के प्रमाण","सुन्नत के प्रमाण","उलमा के कथन","संबंधित नाम","पढ़े हुए नाम","पढ़ा हुआ चिह्नित करें","चिह्न हटाएँ","दो पवित्र मस्जिदों से लाइव","दृश्य बदलें","चैनल पर फ़ोकस","दोनों दिखाएँ","ऑडियो स्रोत","ऑडियो बदलें","ध्वनि चालू","दोनों चैनल साथ चलते हैं; ध्वनि केवल एक चैनल से आती है","डेटा बचत के साथ केवल ऑडियो सुनना","डेटा बचत","स्क्रीन बंद करके सुनें","वीडियो छिपा दिया जाता है और सबसे निम्न ट्रैक चुना जाता है; अलग ऑडियो ट्रैक न हो तो ब्राउज़र कम गुणवत्ता का वीडियो डाउनलोड कर सकता है।","अभी लाइव","मक्का का हरम","मस्जिद-ए-नबवी","आधिकारिक स्ट्रीम में वास्तव में उपलब्ध उच्चतम गुणवत्ता: 360p","आधिकारिक YouTube (1080p तक)","HLS लाइव स्ट्रीम (360p तक)","विभाजित दृश्य HLS स्रोत पर है; आधिकारिक YouTube एक चैनल उच्च गुणवत्ता में है","चुनी गुणवत्ता YouTube प्लेयर में लागू होती है, YouTube कनेक्शन के अनुसार स्वतः बदल सकता है","HLS स्रोत में उपलब्ध नहीं — आधिकारिक YouTube पर जाएँ","आधिकारिक YouTube पर जाएँ","साझा करें","शेष समय","क़ुरआन और ज़िक्र के लिए आपका दैनिक साथी","तस्बीह","कंपन","कस्टम ज़िक्र","कुल","बीता","तजवीद मुसहफ़","किंग फ़हद मुसहफ़","मुसहफ़ प्रकार","सूरह चुनें","नाम या नंबर से सूरह खोजें…","शांत हृदय से तस्बीह और ज़िक्र करें","रीसेट","मक्की","मदनी","हाल की"],
ms:["Laman Utama","Al-Quran","Zikir","Solat","Hadis","Siaran Langsung","Tasbih","Tafsir","Terjemahan","Kisah","Muat Turun","Sumber","Tetapan","Solat seterusnya","Zikir pagi","Zikir petang","Teruskan membaca","Antara Muka","Pilih daripada 30 antara muka","Kembali","Cari…","Main","Jeda","Berhenti","Seterusnya","Sebelumnya","Qari","Pilih qari","Muat turun semua surah","Padam semua","Pilih semua","Padam","Pasti padam?","Pengesahan akhir: pemadaman kekal","Batal","Ya, padam","Surah","Halaman","Juzuk","Penanda buku","Ke halaman","Indeks","Kualiti","Auto","Disyorkan","Tidak tersedia dalam siaran rasmi","Senyap","Audio sahaja","Pemasa tidur","Skrin penuh","Cuba lagi","YouTube rasmi","Makkah","Madinah","Negara","Negeri / Wilayah","Muazin","Bunyi azan","Bahasa","Perihal","Semua","Sahih sahaja","Hasan ke atas","Sumber","Darjat","Kelebihan","Set semula","Sasaran","Kiraan","Siap hari ini","Zikir solat","Semua bab Hisnul Muslim","Berturutan","Ulang","Berlalu","Baki","Muat turun","Dimuat turun","Dengar","Tafsir ayat","Terjemahan makna","Disimpan","Memuatkan…","Ralat, cuba lagi","Tiada hasil","Pilih negara","Pilih negeri","Dengar","Antara muka semasa","Antara muka","Subuh","Terbit matahari","Zohor","Asar","Maghrib","Isyak","Zikir tidur","Dengar zikir","Berhenti mendengar","Suara Arab tidak tersedia dalam pelayar ini","Dengar satu zikir","Dengar semua zikir","Sambung","Berhenti sepenuhnya","Peringatan 20 minit sebelum solat","Waktu solat semakin hampir: ","Sebelum ","Kecilkan pemain","Tunjukkan pemain","Ayat","Tekan lama dan seret untuk menyusun ikon","Sedang dimainkan","Dijeda","Waktu hari ini","Lindungi harimu dengan zikir kepada Allah","Ketenangan hati sebelum tidur","dalam","Jam","Minit","Saat","Pagi","Petang","Tidur","Solat","Zikir semasa","Bilangan ulangan","kali","Ketuk untuk mengira","Seterusnya","Selesai","zikir","Gelombang bunyi yang tenang","daripada","Belum ada rakaman yang disahkan untuk zikir ini","Suara Syeikh","Nama-nama Allah","Makna","Penerangan","Dalil Al-Quran","Dalil Sunnah","Kata-kata ulama","Nama berkaitan","Nama yang telah dibaca","Tandakan telah dibaca","Buang tanda","Langsung dari Dua Masjid Suci","Tukar paparan","Fokus saluran","Tunjuk kedua-duanya","Audio dari","Tukar audio","Bunyi hidup","Kedua-dua saluran dimainkan bersama; bunyi hanya dari satu saluran","Mendengar audio sahaja dengan penjimatan data","Penjimat data","Dengar dengan skrin dimatikan","Video disembunyikan dan trek terendah dipilih; jika tiada trek audio berasingan, pelayar mungkin masih memuat turun video kualiti rendah.","Sedang langsung","Masjidil Haram Makkah","Masjid Nabawi","Kualiti tertinggi yang benar-benar tersedia dalam siaran rasmi: 360p","YouTube rasmi (sehingga 1080p)","Strim langsung HLS (sehingga 360p)","Paparan terbahagi menggunakan sumber HLS; YouTube rasmi satu saluran berkualiti lebih tinggi","Kualiti pilihan digunakan dalam pemain YouTube, dan YouTube mungkin menyesuaikannya secara automatik mengikut sambungan anda","Tidak tersedia pada sumber HLS — tukar ke YouTube rasmi","Tukar ke YouTube rasmi","Kongsi","Masa berbaki","Teman harianmu untuk Al-Quran dan zikir","Tasbih","Getaran","Zikir tersuai","Jumlah","Berlalu","Mushaf Tajwid","Mushaf Raja Fahd","Jenis mushaf","Pilih surah","Cari surah mengikut nama atau nombor…","Bertasbih dan berzikir dengan hati yang tenang","Tetapkan semula","Makkiyah","Madaniyah","Terkini"]};
const L=k=>{if(S.lang==="ar")return AR[k]||k;const a=TR[S.lang];const i=KEYS.indexOf(k);return(a&&a[i])||AR[k]||k};
const PRAYERS=["fajr","sunrise","dhuhr","asr","maghrib","isha"];

/* ---------- data loading (same bundled data as the Android app) ---------- */
const cache={};
async function fetchText(path){const r=await fetch(path);if(!r.ok)throw new Error(path+" "+r.status);
 if(path.endsWith(".gz")){const ds=new DecompressionStream("gzip");return await new Response(r.body.pipeThrough(ds)).text()}
 return await r.text()}
async function data(path){if(!cache[path])cache[path]=(async()=>{const t=await fetchText("data/"+path);return path.includes(".json")?JSON.parse(t):t})();return cache[path]}

/* ---------- prayer calculation (ported from the app's PrayerCalc) ---------- */
const METHODS={EG:[19.5,17.5,0,1],SA:[18.5,18.5,90,1],AE:[18.2,18.2,0,1],KW:[18,17.5,0,1],QA:[18,18,90,1],BH:[18,18,0,1],OM:[18,18,0,1],TR:[18,17,0,2],PK:[18,18,0,2],IN:[18,18,0,2],BD:[18,18,0,2],AF:[18,18,0,2],ID:[20,18,0,1],MY:[20,18,0,1],SG:[20,18,0,1],BN:[20,18,0,1],US:[15,15,0,1],CA:[15,15,0,1],FR:[12,12,0,1]};
const fixA=a=>a-360*Math.floor(a/360),fixH=a=>a-24*Math.floor(a/24),dtr=d=>d*Math.PI/180,rtd=r=>r*180/Math.PI;
function julian(y,m,d){if(m<=2){y--;m+=12}const a=Math.floor(y/100),b=2-a+Math.floor(a/4);return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+b-1524.5}
function sunPos(jd){const d=jd-2451545,g=fixA(357.529+0.98560028*d),q=fixA(280.459+0.98564736*d),l=fixA(q+1.915*Math.sin(dtr(g))+0.020*Math.sin(dtr(2*g))),e=23.439-0.00000036*d;
 const ra=fixH(rtd(Math.atan2(Math.cos(dtr(e))*Math.sin(dtr(l)),Math.cos(dtr(l))))/15);return[rtd(Math.asin(Math.sin(dtr(e))*Math.sin(dtr(l)))),q/15-ra]}
function tzOffsetHours(tz,date){try{const p=new Intl.DateTimeFormat("en-US",{timeZone:tz,hour12:false,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(date);
 const o={};for(const x of p)o[x.type]=+x.value;const asUTC=Date.UTC(o.year,o.month-1,o.day,o.hour%24,o.minute,o.second);return(asUTC-date.getTime())/3600000}catch(e){return -date.getTimezoneOffset()/60}}
function zonedNow(tz){try{const p=new Intl.DateTimeFormat("en-CA",{timeZone:tz,hour12:false,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(new Date());
 const o={};for(const x of p)o[x.type]=+x.value;return{y:o.year,m:o.month,d:o.day,mins:(o.hour%24)*60+o.minute,secs:o.second,dateStr:o.year+"-"+String(o.month).padStart(2,"0")+"-"+String(o.day).padStart(2,"0")}}catch(e){const n=new Date();return{y:n.getFullYear(),m:n.getMonth()+1,d:n.getDate(),mins:n.getHours()*60+n.getMinutes(),secs:n.getSeconds(),dateStr:n.toISOString().slice(0,10)}}}
function prayerTimes(y,m,d,loc){const[fajrA,ishaA,ishaMin,asrF]=METHODS[loc.cc]||[18,17,0,1];const jd=julian(y,m,d)-loc.lng/(15*24);
 const midDay=t=>fixH(12-sunPos(jd+t/24)[1]);
 const angleTime=(ang,t,ccw)=>{const[decl,eqt]=sunPos(jd+t/24),noon=fixH(12-eqt);
  let cosv=(-Math.sin(dtr(ang))-Math.sin(dtr(decl))*Math.sin(dtr(loc.lat)))/(Math.cos(dtr(decl))*Math.cos(dtr(loc.lat)));
  cosv=Math.max(-1,Math.min(1,cosv));const v=rtd(Math.acos(cosv))/15;return ccw?noon-v:noon+v};
 const asrTime=t=>{const decl=sunPos(jd+t/24)[0];return angleTime(-rtd(Math.atan(1/(asrF+Math.tan(dtr(Math.abs(loc.lat-decl)))))),t,false)};
 let t=[5,6,12,13,18,18];
 for(let i=0;i<2;i++)t=[angleTime(fajrA,t[0],true),angleTime(0.833,t[1],true),midDay(t[2]),asrTime(t[3]),angleTime(0.833,t[4],false),angleTime(ishaA,t[5],false)];
 const tzH=tzOffsetHours(loc.tz,new Date(Date.UTC(y,m-1,d,12)));
 const out=t.map(v=>((Math.round(fixH(v+tzH-loc.lng/15)*60)%1440)+1440)%1440);
 if(ishaMin>0)out[5]=(out[4]+ishaMin)%1440;return out}
const fmtTime=mins=>{let h=Math.floor(mins/60),m=mins%60;const suf=h<12?(S.lang==="ar"?"ص":"AM"):(S.lang==="ar"?"م":"PM");h=h%12||12;return h+":"+String(m).padStart(2,"0")+" "+suf};
function nextPrayer(){const z=zonedNow(S.loc.tz),times=prayerTimes(z.y,z.m,z.d,S.loc);
 for(let i=0;i<6;i++)if(times[i]>z.mins)return{idx:i,mins:times[i],times,z,remain:(times[i]-z.mins)*60-z.secs};
 const tm=new Date(Date.UTC(z.y,z.m-1,z.d+1)),tt=prayerTimes(tm.getUTCFullYear(),tm.getUTCMonth()+1,tm.getUTCDate(),S.loc);
 return{idx:0,mins:tt[0],times,z,remain:(1440-z.mins+tt[0])*60-z.secs}}
const fmtCountdown=s=>{s=Math.max(0,s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+":":"")+String(m).padStart(2,"0")+":"+String(x).padStart(2,"0")};
const fmtDur=s=>{if(!isFinite(s))s=0;s=Math.floor(s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+":":"")+String(m).padStart(2,"0")+":"+String(x).padStart(2,"0")};

/* ---------- themes / icons / navigation ---------- */
let THEMES=[];
async function loadThemes(){THEMES=await data("themes.json");applyTheme()}
function applyTheme(){const t=THEMES[S.theme];if(!t)return;const r=document.documentElement.style;
 for(const k of["bg1","bg2","inner","primary","deep","accent","accentLight","card","ink","muted","soft","line","heading"])r.setProperty("--"+k,t[k])}
const ICONS={
 home:'<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',
 quran:'<path d="M12 6.2C10.2 4.6 7.4 4 4.5 4v13.5c2.9 0 5.7.6 7.5 2.2 1.8-1.6 4.6-2.2 7.5-2.2V4c-2.9 0-5.7.6-7.5 2.2zm0 13.5V6.2"/><path d="M6.5 20.5 12 17l5.5 3.5M8 20.5V17M16 20.5V17"/>',
 adhkar:'<circle cx="12.0" cy="3.8" r="1.35"/><circle cx="15.6" cy="5.0" r="1.35"/><circle cx="17.9" cy="8.1" r="1.35"/><circle cx="17.9" cy="11.9" r="1.35"/><circle cx="15.6" cy="15.0" r="1.35"/><circle cx="12.0" cy="16.2" r="1.35"/><circle cx="8.4" cy="15.0" r="1.35"/><circle cx="6.1" cy="11.9" r="1.35"/><circle cx="6.1" cy="8.1" r="1.35"/><circle cx="8.4" cy="5.0" r="1.35"/><path d="M12 16.2v2.3M10.2 21l1.8-2.5L13.8 21"/>',
 prayer:'<path d="M12 2.6a2.4 2.4 0 1 0 1.7 4A1.9 1.9 0 1 1 12 2.6z"/><path d="M12 7.5c2.8 2.4 4.5 4.2 4.5 7.5H7.5c0-3.3 1.7-5.1 4.5-7.5zM7.5 15v6h9v-6M10.6 21v-2.8a1.4 1.4 0 0 1 2.8 0V21M4.8 21V10M3.6 10h2.4l-1.2-2.8zM19.2 21V10M17.9 10h2.4l-1.1-2.8zM2.8 21h18.4"/>',
 hadith:'<path d="M6 3.5h12.5v17H6zM6 3.5v17M9 3.5v17"/><path d="M14.6 8.2a2.6 2.6 0 1 0 1.8 4.4 2.1 2.1 0 1 1-1.8-4.4z"/><path d="M11.5 20.5v-3l1.8 1.4 1.7-1.4v3"/>',
 live:'<circle cx="12" cy="11" r="1.7" fill="currentColor" stroke="none"/><path d="M8.6 7.6a4.8 4.8 0 0 0 0 6.8M15.4 7.6a4.8 4.8 0 0 1 0 6.8M6.2 5.2a8.2 8.2 0 0 0 0 11.6M17.8 5.2a8.2 8.2 0 0 1 0 11.6M12 13v5M8.5 21h7M12 18l-3.5 3M12 18l3.5 3"/>',
 misbaha:'<circle cx="12.0" cy="3.5" r="1.25"/><circle cx="15.5" cy="4.4" r="1.25"/><circle cx="18.1" cy="7.0" r="1.25"/><circle cx="19.0" cy="10.5" r="1.25"/><circle cx="18.1" cy="14.0" r="1.25"/><circle cx="15.5" cy="16.6" r="1.25"/><circle cx="12.0" cy="17.5" r="1.25"/><circle cx="8.5" cy="16.6" r="1.25"/><circle cx="5.9" cy="14.0" r="1.25"/><circle cx="5.0" cy="10.5" r="1.25"/><circle cx="5.9" cy="7.0" r="1.25"/><circle cx="8.5" cy="4.4" r="1.25"/><path d="M12 17.5l1.7 2.3L12 22l-1.7-2.2z"/>',
 tafsir:'<path d="M12 6.2C10.2 4.6 7.4 4 4.5 4v15c2.9 0 5.7.6 7.5 2.2 1.8-1.6 4.6-2.2 7.5-2.2V4c-2.9 0-5.7.6-7.5 2.2zm0 15V6.2"/><path d="M7 8.2c1.2-.2 2.4 0 3.4.6M7 11.4c1.2-.2 2.4 0 3.4.6M13.6 8.8c1-.6 2.2-.8 3.4-.6M13.6 12c1-.6 2.2-.8 3.4-.6"/>',
 translation:'<circle cx="12" cy="12" r="8.6"/><path d="M3.4 12h17.2M12 3.4c2.7 2.6 4 5.5 4 8.6s-1.3 6-4 8.6c-2.7-2.6-4-5.5-4-8.6s1.3-6 4-8.6zM5 7.2c2.2 1 4.6 1.5 7 1.5s4.8-.5 7-1.5M5 16.8c2.2-1 4.6-1.5 7-1.5s4.8.5 7 1.5"/>',
 stories:'<path d="M19.5 14.5A8.2 8.2 0 1 1 9.5 4.5a6.6 6.6 0 0 0 10 10z"/><path d="M17.5 3.5l.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9z"/>',
 downloads:'<path d="M12 3.5v11m0 0 4.2-4.2M12 14.5 7.8 10.3"/><path d="M4 16.5v2.2A2.3 2.3 0 0 0 6.3 21h11.4a2.3 2.3 0 0 0 2.3-2.3v-2.2"/>',
 sources:'<path d="M12 3.5 21 8l-9 4.5L3 8z"/><path d="M3.8 12.3 12 16.4l8.2-4.1M3.8 16.3 12 20.4l8.2-4.1"/>',
 settings:'<circle cx="12" cy="12" r="4.1"/><circle cx="12" cy="12" r="1.5"/><path d="M12 3.4v2.4M12 18.2v2.4M3.4 12h2.4M18.2 12h2.4M5.9 5.9l1.7 1.7M16.4 16.4l1.7 1.7M18.1 5.9l-1.7 1.7M7.6 16.4l-1.7 1.7"/>',
 play:'<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
 pause:'<path d="M8.5 5v14M15.5 5v14" stroke-width="2.6"/>',
 prev:'<path d="M6 5v14M19 5.5 10 12l9 6.5z"/>',
 next:'<path d="M18 5v14M5 5.5 14 12l-9 6.5z"/>',
 repeat:'<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.8 3.8v4.8h-4.8"/>',
 repeatLoop:'<path d="M17 3.5 20.5 7 17 10.5"/><path d="M20.5 7H8a4 4 0 0 0-4 4v1"/><path d="M7 20.5 3.5 17 7 13.5"/><path d="M3.5 17H16a4 4 0 0 0 4-4v-1"/>',
 sequential:'<path d="M4 6h9M4 12h9M4 18h6M15 14.5 21 18l-6 3.5z"/>',
 sun:'<circle cx="12" cy="13" r="4"/><path d="M12 4v2M4.9 6.9l1.4 1.4M19.1 6.9l-1.4 1.4M3 13h2M19 13h2M5 20h14"/>',
 moon:'<path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a7 7 0 0 0 9.5 9.5z"/>',
 chevronDown:'<path d="m5 9 7 7 7-7"/>',
 chevronUp:'<path d="m5 15 7-7 7 7"/>',
 star:'<path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8z"/>',
 headphones:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="2"/><rect x="17" y="14" width="4" height="7" rx="2"/><path d="M19 21a3 3 0 0 1-3 2h-2"/>',
 check:'<path d="m4.5 12.5 5 5L19.5 7"/>',
 bell:'<path d="M18 16v-5a6 6 0 1 0-12 0v5l-1.5 3h15z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/>',
 share:'<circle cx="6" cy="12" r="2.6"/><circle cx="17.5" cy="5.5" r="2.6"/><circle cx="17.5" cy="18.5" r="2.6"/><path d="M8.3 10.8l6.9-4M8.3 13.2l6.9 4"/>',
 menu:'<path d="M4 7h16M4 12h16M4 17h10"/>',
 dots:'<circle cx="5" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/>',
 gauge:'<path d="M4 19a9 9 0 1 1 16 0"/><path d="M12 15l4-5.5"/><circle cx="12" cy="15" r="1.5"/>',
 bookmark:'<path d="M7 3.5h10V21l-5-3.6L7 21z"/>',
 heart:'<path d="M12 20.5S4 15.5 4 9.8A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.8c0 5.7-8 10.7-8 10.7z"/>',
 names:'<path d="M12.0,3.2L14.0,7.2L18.2,5.8L16.8,10.0L20.8,12.0L16.8,14.0L18.2,18.2L14.0,16.8L12.0,20.8L10.0,16.8L5.8,18.2L7.2,14.0L3.2,12.0L7.2,10.0L5.8,5.8L10.0,7.2Z"/><circle cx="12" cy="12" r="2.6"/>' };
const icon=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]||""}</svg>`;
const SECTIONS=[["quran"],["adhkar"],["prayer"],["hadith"],["names"],["live"],["misbaha"],["tafsir"],["translation"],["stories"],["downloads"],["sources"],["settings"]];
let stack=[{view:"home"}],timers=[];
function clearTimers(){timers.forEach(clearInterval);timers=[]}
function every(ms,fn){timers.push(setInterval(fn,ms))}
function go(view,params={},replace=false){if(replace)stack[stack.length-1]={view,params};else stack.push({view,params});
 history.pushState({i:stack.length},"");render()}
function back(){if(stack.length>1){stack.pop();render()}}
window.addEventListener("popstate",()=>{if(!$("#modal").hidden){closeModal();return}if(stack.length>1){stack.pop();render()}});
function toast(msg){const t=$("#toast");t.textContent=msg;t.hidden=false;clearTimeout(t._h);t._h=setTimeout(()=>t.hidden=true,2600)}
function modal(html){$("#modalCard").innerHTML=html;$("#modal").hidden=false}
function closeModal(){$("#modal").hidden=true}
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")closeModal()});
$("#backBtn").onclick=()=>history.back();
$("#themeBtn").onclick=()=>go("themes");
/* v26: #topbar removed from every screen; back + interfaces become small
   floating glass buttons at the top corners, content starts at the top. */
const floatNav=el("div");floatNav.id="floatNav";
const drawerBtn=el("button","iconbtn");drawerBtn.id="drawerBtn";
drawerBtn.setAttribute("aria-label",L("home"));drawerBtn.innerHTML=icon("menu");
const floatGroup=el("span","float-group");floatGroup.append($("#themeBtn"),drawerBtn);
floatNav.append($("#backBtn"),floatGroup);document.body.appendChild(floatNav);
/* v24 motion system (Motion + bezier easing references, vanilla):
   one calm spring-like curve everywhere; reduced-motion respected. */
const REDUCED=matchMedia("(prefers-reduced-motion: reduce)").matches;
/* NumberFlow reference, vanilla: digits roll in place like an odometer.
   Only changed digits move; text nodes keep tabular width, no layout jump. */
function flowNum(elm,text){
 if(!elm)return;text=String(text);
 if(REDUCED){elm.textContent=text;elm.dataset.flow=text;return}
 const prev=elm.dataset.flow||"";
 if(prev===text)return;
 if(prev.length!==text.length||!elm.querySelector(".nf")){
  elm.innerHTML=[...text].map(c=>/\d/.test(c)
   ?`<span class="nf"><span class="nf-col">${"0123456789".split("").map(d=>`<i>${d}</i>`).join("")}</span></span>`
   :`<span class="nf-ch">${esc(c)}</span>`).join("");
 }
 const cols=elm.querySelectorAll(".nf-col");let di=0;
 [...text].forEach(c=>{if(/\d/.test(c)){const col=cols[di++];
  col.style.transform=`translateY(-${+c}em)`}});
 elm.dataset.flow=text;elm.setAttribute("aria-label",text)}

async function confirmTwice(title){return new Promise(res=>{modal(`<h3>${esc(title)}</h3><p class="muted">${L("confirmDelete")}</p>
 <div class="chiprow"><button class="btn danger" id="c1">${L("delete")}</button><button class="btn ghost" id="c0">${L("cancel")}</button></div>`);
 $("#c0").onclick=()=>{closeModal();res(false)};
 $("#c1").onclick=()=>{modal(`<h3>${esc(title)}</h3><p class="muted">${L("confirmDelete2")}</p>
  <div class="chiprow"><button class="btn danger" id="c2">${L("yes")}</button><button class="btn ghost" id="c3">${L("cancel")}</button></div>`);
  $("#c3").onclick=()=>{closeModal();res(false)};$("#c2").onclick=()=>{closeModal();res(true)}}})}
const DOCK=[["home"],["prayer"],["quran"],["hadith"],["adhkar"]];
function renderDock(){const cur=stack[stack.length-1].view;const dock=$("#dock");
 dock.innerHTML=`<div class="bar"><div class="capsule"></div>
 <div class="items">${DOCK.map(([v])=>`<button data-v="${v}" class="${cur===v?"active":""}" aria-current="${cur===v}">${icon(v)}<span>${L(v)}</span></button>`).join("")}</div></div>`;
 const idx=Math.max(0,DOCK.findIndex(([v])=>v===cur));const cap=dock.querySelector(".capsule");
 const rtl=document.dir==="rtl";const pos=rtl?DOCK.length-1-idx:idx;
 cap.style.left=`calc(${pos*20}% + 10% - 28px)`;
 dock.querySelectorAll("button").forEach(b=>b.onclick=()=>{const v=b.dataset.v;if(v==="home"){stack=[{view:"home"}];history.pushState({},"");render()}else go(v)})}
function setTitle(t){$("#topTitle").textContent=t;$("#backBtn").hidden=stack.length<=1;
 const fn=$("#floatNav");if(fn)fn.hidden=stack[stack.length-1].view==="home"}
function loading(v){v.innerHTML=`<div class="empty">${L("loading")}</div>`}
function fail(v){v.innerHTML=`<div class="card"><h3>${L("error")}</h3><button class="btn" onclick="render()">${L("retry")}</button></div>`}

/* ---------- home: operating system inside the app ---------- */
/* v25: crescent + mosque drawn as inline SVG (no images of people) */
const MOSQUE_SVG=`<svg class="mosque-art" viewBox="0 0 180 130" fill="none" aria-hidden="true">
 <path d="M52 8a52 52 0 1 0 34 92A42 42 0 1 1 52 8z" fill="currentColor" opacity=".92"/>
 <path d="M118 18a7 7 0 1 0 5 12 5.6 5.6 0 1 1-5-12z" fill="currentColor"/>
 <g stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
  <path d="M92 108V82c0-12 8-16 14-24 6 8 14 12 14 24v26"/>
  <path d="M106 58V46M102 46h8"/>
  <path d="M78 108V72M74 72h8M78 72l4-12 4 12M134 108V72M130 72h8M134 72l4-12 4 12"/>
  <path d="M100 108v-12a6 6 0 0 1 12 0v12M66 108h84M58 116h100"/>
 </g></svg>`;
const SPARK_SVG=`<svg class="spark" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" fill="currentColor"/></svg>`;
/* Spotlight + gentle 3D tilt: pointer position drives CSS vars and a
   small rotation; never prevents the tap, eases back on leave. */
function enableSpotTilt(card){
 if(!card||REDUCED)return;
 let raf=0;
 card.addEventListener("pointermove",e=>{
  const r=card.getBoundingClientRect();
  const px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
  if(px<0||px>1||py<0||py>1)return;
  cancelAnimationFrame(raf);
  raf=requestAnimationFrame(()=>{
   card.style.setProperty("--mx",(px*100)+"%");
   card.style.setProperty("--my",(py*100)+"%");
   card.classList.add("tilting");
   card.style.transform=`perspective(900px) rotateY(${(px-.5)*7}deg) rotateX(${(.5-py)*7}deg)`;
  })});
 const reset=()=>{cancelAnimationFrame(raf);card.classList.remove("tilting");card.style.transform=""};
 card.addEventListener("pointerleave",reset);
 card.addEventListener("pointercancel",reset);
}
function viewHome(v){document.body.classList.add("home");setTitle("إسلام");
 const np=nextPrayer();
 v.innerHTML=`
 <div class="home-toprow">
  <span class="home-top-start">
   <button class="home-round" id="hBell" aria-label="${L("nextPrayer")}">${icon("bell")}<i></i></button>
   <button class="home-round" id="hMoon" aria-label="${L("evening")}">${icon("moon")}</button>
   <button class="home-round" id="hDrawer" aria-label="${L("home")}">${icon("menu")}</button>
  </span>
  <button class="home-capsule" id="hCapsule" aria-label="${L("themes")}">${icon("prayer")}<span>إسلام · ${L("home")}</span></button>
 </div>
 <div class="home-hero">
  <h1 class="home-title">${SPARK_SVG}<span>إسلام</span>${SPARK_SVG}</h1>
  <div class="clock"><div class="clock-row" dir="ltr"><span class="ampm" id="clockAmpm"></span><div class="time" id="clockTime"></div><span class="ampm ampm-ghost" aria-hidden="true"></span></div>
  <div class="date" id="clockDate"></div></div>
 </div>
 <div class="widget prayer-card" id="wPrayer" role="button" tabindex="0" aria-label="${L("nextPrayer")}">
  <div class="prayer-info">
   <h3>${L("nextPrayer")}</h3>
   <div class="big" id="wPrayerName"></div>
   <div class="prayer-time" id="wPrayerTime"></div>
   <div class="count-label">${L("after")}</div>
   <div class="count" id="wCount" dir="ltr"></div>
   <div class="count-units" dir="ltr"><span>${L("hour")}</span><span>${L("minute")}</span><span>${L("second")}</span></div>
   <button class="today-btn" id="wToday">‹ ${L("todayTimes")} ›</button>
  </div>
  <div class="prayer-art">${MOSQUE_SVG}</div>
 </div>
 <div class="radial" id="homeGrid">
  <svg class="radial-callig" viewBox="0 0 362 74" aria-hidden="true"><defs><path id="basmalaArc" d="M8 62 Q181 -22 354 62"/></defs>
   <text><textPath href="#basmalaArc" startOffset="50%" text-anchor="middle" textLength="322" lengthAdjust="spacingAndGlyphs">بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ</textPath></text></svg>
  <svg class="radial-orbits" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
   <ellipse cx="50" cy="50" rx="39" ry="36.5"/><ellipse cx="50" cy="50" rx="29.5" ry="29"/>
   <ellipse class="dash" cx="50" cy="50" rx="34.2" ry="32"/></svg>
  <span class="radial-ring" aria-hidden="true"></span>
  <button class="radial-center appicon" data-s="quran" aria-label="${L("quran")}">${icon("quran")}<b>${L("quran")}</b><small>${L("continueReading")}</small></button>
  ${orderedSections().filter(s=>s!=="quran").map((s,i)=>{const a=(-90+i*30)*Math.PI/180;const x=50+39*Math.cos(a),y=50+36.5*Math.sin(a);return `<button class="radial-item appicon" data-s="${s}" style="--i:${i};left:${x}%;top:${y}%" aria-label="${L(s)}"><span class="radial-circle">${icon(s)}</span><span class="radial-label">${L(s)}</span></button>`}).join("")}
 </div>
`;
 let lastDateStr="";
 const tick=()=>{const now=new Date();const z=zonedNow(S.loc.tz);
  const h24=Math.floor(z.mins/60),h12=h24%12||12;
  flowNum($("#clockTime"),String(h12).padStart(2,"0")+":"+String(z.mins%60).padStart(2,"0"));
  const ampm=$("#clockAmpm");if(ampm)ampm.textContent=h24<12?(S.lang==="ar"?"ص":"AM"):(S.lang==="ar"?"م":"PM");
  if(z.dateStr!==lastDateStr){lastDateStr=z.dateStr;
   try{$("#clockDate").textContent=new Intl.DateTimeFormat(S.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":S.lang+"-u-ca-islamic-umalqura",{timeZone:S.loc.tz,weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(now)
     +" · "+S.loc.state}catch(e){}}
  const n=nextPrayer();
  const pn=$("#wPrayerName"),pt=$("#wPrayerTime"),c=$("#wCount");
  if(pn)pn.textContent=S.lang==="ar"?"صلاة "+L(PRAYERS[n.idx]):L(PRAYERS[n.idx]);
  if(pt)pt.textContent=fmtTime(n.mins);
  if(c){const s=Math.max(0,n.remain);
   flowNum(c,String(Math.floor(s/3600)).padStart(2,"0")+":"+String(Math.floor(s%3600/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0"))}
  checkAdhan(n)};
 tick();every(1000,tick);
 const goPrayer=()=>go("prayer");
 $("#wPrayer").addEventListener("click",goPrayer);
 $("#wPrayer").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();goPrayer()}});
 $("#wToday").addEventListener("click",e=>{e.stopPropagation();goPrayer()});
 enableSpotTilt($("#wPrayer"));
 $("#hDrawer").onclick=openDrawer;
 $("#hCapsule").onclick=()=>go("themes");$("#hBell").onclick=()=>go("prayer");
 $("#hMoon").onclick=()=>go("adhkarPager",{kind:"evening"});
 enableHomeDrag(v)}
function orderedSections(){
 const all=SECTIONS.map(([s])=>s);
 const saved=Array.isArray(S.homeOrder)?S.homeOrder.filter(s=>all.includes(s)):[];
 return [...saved,...all.filter(s=>!saved.includes(s))]}
/* dnd-kit reference, vanilla: long-press lifts an icon, dragging swaps
   it live with the icon under the finger, order persists. A plain tap
   still opens the section; vertical scrolling is never hijacked until
   the long-press actually lifts the icon. */
function enableHomeDrag(v){
 const grid=v.querySelector("#homeGrid");if(!grid)return;
 grid.querySelectorAll(".appicon").forEach(btn=>{
  let timer=null,dragging=false,suppressClick=false,sx=0,sy=0;
  const cancel=()=>{clearTimeout(timer);timer=null};
  btn.addEventListener("pointerdown",e=>{
   sx=e.clientX;sy=e.clientY;suppressClick=false;cancel();
   timer=setTimeout(()=>{
    dragging=true;suppressClick=true;
    btn.classList.add("dragging");grid.classList.add("dragmode");
    if(navigator.vibrate)navigator.vibrate(18);
    try{btn.setPointerCapture(e.pointerId)}catch(err){}
   },380)});
  btn.addEventListener("pointermove",e=>{
   if(!dragging){if(Math.hypot(e.clientX-sx,e.clientY-sy)>12)cancel();return}
   e.preventDefault();
   btn.style.transform=`translate(calc(-50% + ${e.clientX-sx}px),calc(-50% + ${e.clientY-sy}px)) scale(1.12)`;
   const under=document.elementFromPoint(e.clientX,e.clientY)?.closest(".appicon");
   if(under&&under!==btn&&grid.contains(under)){
    const items=[...grid.children];
    const from=items.indexOf(btn),to=items.indexOf(under);
    if(from<to)grid.insertBefore(btn,under.nextSibling);else grid.insertBefore(btn,under);
    sx=e.clientX;sy=e.clientY;btn.style.transform="translate(-50%,-50%) scale(1.12)";
    if(navigator.vibrate)navigator.vibrate(6);
   }});
  const end=()=>{
   cancel();
   if(dragging){
    dragging=false;btn.classList.remove("dragging");grid.classList.remove("dragmode");
    btn.style.transform="";
    S.homeOrder=["quran",...[...grid.querySelectorAll(".radial-item")].map(b=>b.dataset.s)];save();toast(L("saved"));render();
    setTimeout(()=>suppressClick=false,60);
   }};
  btn.addEventListener("pointerup",end);
  btn.addEventListener("pointercancel",end);
  btn.addEventListener("click",e=>{
   if(suppressClick){e.preventDefault();e.stopPropagation();return}
   go(btn.dataset.s)});
  btn.addEventListener("contextmenu",e=>e.preventDefault());
 })}
function viewThemes(v){setTitle(L("themes"));
 v.innerHTML=`<div class="sect">${L("chooseTheme")}</div><div class="themegrid">
 ${THEMES.map((t,i)=>`<button class="themecard ${i===S.theme?"on":""}" data-i="${i}">
  <div class="prev" style="background:linear-gradient(150deg,${t.bg1},${t.bg2})">${i+1}${i===S.theme?" ✓":""}</div>
  <div class="dots"><i style="background:${t.primary}"></i><i style="background:${t.accent}"></i><i style="background:${t.card}"></i></div>${esc(t.name)}</button>`).join("")}</div>`;
 v.querySelectorAll(".themecard").forEach(b=>b.onclick=()=>{S.theme=+b.dataset.i;save();applyTheme();render();toast(L("saved"))})}

/* ---------- recitation player: consecutive, repeat, timer, downloads ---------- */
const audio=$("#audio");let curSurah=0,reciters=[],quranMeta=[];
const surahUrl=(r,s)=>r.server+String(s).padStart(3,"0")+".mp3";
async function loadReciters(){if(!reciters.length)reciters=await data("reciters.json");return reciters}
async function loadQuran(){if(!quranMeta.length)quranMeta=await data("quran.json");return quranMeta}
const dlKey=(ri,s)=>"dl."+ri+"."+s;
const dlList=()=>store.get("downloads",[]);
/* ---------- v28 ayah timings: real mp3quran API v4 + improved estimate ----------
   Real timings: GET /v4/recitations/{code}/surahs/{n}/ayah-timings where code is
   the part of the reciter server URL after /audio/ (e.g. abdulbasit-abdulsamad/r3).
   Entries are [ayah,start_ms,end_ms]; ayah 0 = basmala, -1 = isti'adha.
   Cached in localStorage after first fetch, so sync works offline afterwards.
   Salman al-Mutairi (archive.org) has no timings source: highlight is hidden
   for him rather than guessed. Missing surah / network failure falls back to
   the improved letter-weight estimate below. */
/*TIMING-PURE-START*/
function reciterCode(server){const m=/\/audio\/([^/]+)\/([^/]+)\//.exec(server||"");return m?m[1]+"/"+m[2]:null}
function normalizeTimings(entries,surah,ayahCount){
 if(!Array.isArray(entries))return null;
 const clean=entries.filter(e=>Array.isArray(e)&&e.length>=3&&isFinite(e[0])&&isFinite(e[1])&&isFinite(e[2]));
 if(!clean.length)return null;
 const has0=clean.some(e=>e[0]===0),maxA=Math.max(...clean.map(e=>e[0]));
 /* Warsh/Douri count al-Fatiha with the basmala unnumbered: entries 0..7 map
    to mushaf ayahs 1..7 shifted by one (0->1, k->k+1). */
 const shift=(surah===1&&has0&&maxA>=7);
 const out=[];const seen=new Set();
 for(const e of clean){
  let a=e[0];if(a<0)continue;                 /* isti'adha: no ayah yet */
  a=(a===0)?1:(shift?Math.min(ayahCount,a+1):a);
  if(a<1||a>ayahCount)continue;
  if(seen.has(a)){const prev=out.find(x=>x[0]===a);   /* merged ayah (Warsh Fatiha 6+7) */
   if(prev)prev[2]=Math.max(prev[2],e[2]);continue}
  seen.add(a);out.push([a,Math.max(0,e[1]),Math.max(e[1],e[2])]);
 }
 out.sort((x,y)=>x[1]-y[1]);
 return out.length?out:null;
}
function ayahAtTimings(list,tMs){
 if(!list||!list.length)return null;
 if(tMs<list[0][1])return{ayah:list[0][0],pre:true};
 let lo=0,hi=list.length-1,ans=0;
 while(lo<=hi){const mid=(lo+hi)>>1;if(list[mid][1]<=tMs){ans=mid;lo=mid+1}else hi=mid-1}
 return{ayah:list[ans][0],pre:false};
}
const BASMALA_LETTERS="بسماللهالرحمنالرحيم";
function spokenWeight(text){
 let w=0;
 for(const ch of text){
  const c=ch.codePointAt(0);
  if(c>=0x064B&&c<=0x0652){if(c===0x0651)w+=0.7;continue}   /* harakat; shadda lengthens */
  if(c===0x0670)continue;                                     /* dagger alif */
  if(c>=0x06D6&&c<=0x06ED){if(c<=0x06DC)w+=2.5;continue}     /* waqf marks pause */
  if(c===0x0640||c===0x0020)continue;                         /* tatweel / space */
  if(c===0x0653){w+=1.5;continue}                             /* maddah */
  w+=1;                                                       /* spoken letter */
 }
 return w;
}
function lettersOnly(text){let o="";for(const ch of text){const c=ch.codePointAt(0);
 if((c>=0x0621&&c<=0x064A)||c===0x0671)o+=ch==="ٱ"?"ا":ch}return o}
/* Cumulative start fractions per ayah, incl. an estimated isti'adha/basmala
   intro. Ayah 1 text carries the basmala prefix (except 1 and 9); it is moved
   into the intro so ayah 1 starts after it. End-of-ayah pause = +5 letters. */
function estimateBoundaries(ayahs,surah){
 const weights=ayahs.map(t=>spokenWeight(t)+5);
 let intro=(surah===1||surah===9)?16:34;
 if(surah!==1&&surah!==9&&lettersOnly(ayahs[0]||"").startsWith(BASMALA_LETTERS))
  weights[0]=Math.max(4,weights[0]-19);
 const total=intro+weights.reduce((x,t)=>x+t,0);
 const starts=[];let acc=intro;
 for(let i=0;i<ayahs.length;i++){starts.push(acc/total);acc+=weights[i]}
 return{starts,introFrac:intro/total};
}
function ayahAtEstimate(ayahs,surah,frac){
 const{starts,introFrac}=estimateBoundaries(ayahs,surah);
 if(frac<introFrac)return{ayah:1,pre:true};
 let a=1;for(let i=0;i<starts.length;i++)if(frac>=starts[i])a=i+1;
 return{ayah:a,pre:false};
}
/*TIMING-PURE-END*/
const timingMem=new Map();   /* key code|surah -> list | "none" | Promise */
function timingKey(ri,s){const code=reciterCode(reciters[ri]?.server);return code?code+"|"+s:null}
function getTimings(ri,s){
 const key=timingKey(ri,s);if(!key)return"none";        /* no source (Salman) */
 if(timingMem.has(key)){const v=timingMem.get(key);return Array.isArray(v)||v==="none"?v:undefined}
 const saved=store.get("timings."+key,null);
 if(Array.isArray(saved)&&saved.length){timingMem.set(key,saved);return saved}
 return undefined;                                      /* unknown: fetch */
}
async function ensureTimings(ri,s){
 const key=timingKey(ri,s);if(!key)return null;
 const cur=getTimings(ri,s);
 if(Array.isArray(cur))return cur;
 if(cur==="none")return null;
 if(timingMem.has(key))return timingMem.get(key);
 const code=key.split("|")[0];
 const job=(async()=>{
  try{
   const r=await fetch("https://api.mp3quran.net/v4/recitations/"+code+"/surahs/"+s+"/ayah-timings");
   if(!r.ok)throw new Error(r.status);
   const j=await r.json();
   const list=normalizeTimings(j?.data?.ayahs,s,quranMeta[s-1]?.ayahs.length||0);
   if(!list)throw new Error("empty");
   timingMem.set(key,list);
   try{store.set("timings."+key,list)}catch(e){}       /* offline after first fetch */
   if(curSurah===s&&mushafState.open)syncMushaf(true);
   return list;
  }catch(e){timingMem.set(key,"none");return null}      /* missing surah / offline: estimate */
 })();
 timingMem.set(key,job);return job;
}

async function playSurah(s,from=0){await loadReciters();await loadQuran();curSurah=s;const r=reciters[S.reciter];
 const fromAyah=(from&&typeof from==="object")?from.ayah:0;
 const fromFrac=(typeof from==="number")?from:0;
 mushafState.loading=true;mushafState.error=false;
 let list=null;
 if(fromAyah>1){try{list=await Promise.race([ensureTimings(S.reciter,s),
   new Promise(res=>setTimeout(()=>res(null),3500))])}catch(e){}}
 else ensureTimings(S.reciter,s);
 if(s<114)ensureTimings(S.reciter,s+1);               /* prefetch next surah timings */
 let src=surahUrl(r,s);
 try{const c=await caches.open("islam-audio");const hit=await c.match(dlKey(S.reciter,s));
  if(hit)src=URL.createObjectURL(await hit.blob())}catch(e){}
 audio.src=src;audio.playbackRate=playRate;
 audio.play().then(()=>{mushafState.loading=false;if(mushafState.open)renderMushafBar()})
  .catch(()=>{mushafState.loading=false;mushafState.error=true;toast(L("error"));if(mushafState.open)renderMushafBar()});
 if(fromAyah>1||fromFrac>0){const seek=()=>{if(audio.duration){
   const hit=list&&list.find(e=>e[0]===fromAyah);
   audio.currentTime=hit?hit[1]/1000:audio.duration*(fromAyah>1?ayahFrac(s,fromAyah):fromFrac);
   syncMushaf(true)}
  audio.removeEventListener("loadedmetadata",seek)};
  audio.addEventListener("loadedmetadata",seek)}
 renderPlayer()}
let playRate=1,sleepTimerId=null,sleepMins=0;
function renderPlayer(){/* v22: player inside mushaf only; hidden in every other section, audio keeps playing */
 const bar=$("#playerBar");bar.hidden=true;bar.innerHTML=""}
function updatePlayerTime(){const t=$("#pTime");if(t)t.textContent=`${L("elapsed")} ${fmtDur(audio.currentTime)} · ${L("remaining")} ${fmtDur((audio.duration||0)-audio.currentTime)} / ${fmtDur(audio.duration||0)}`;
 if(mushafState.open)syncMushaf()}
let lastTimeUi=0;audio.addEventListener("timeupdate",()=>{const n=performance.now();if(n-lastTimeUi<240&&!audio.paused)return;lastTimeUi=n;updatePlayerTime()});
audio.addEventListener("play",()=>{renderPlayer();mushafState.loading=false;mushafState.error=false;if(mushafState.open&&!mushafState.scrubbing)renderMushafBar();else syncPlayButtons()});
audio.addEventListener("pause",()=>{renderPlayer();syncPlayButtons()});
audio.addEventListener("waiting",()=>{mushafState.loading=true;syncPlayButtons()});
audio.addEventListener("canplay",()=>{mushafState.loading=false;syncPlayButtons()});
audio.addEventListener("error",()=>{mushafState.loading=false;mushafState.error=true;syncPlayButtons()});
function syncPlayButtons(){
 const playing=!audio.paused&&!audio.ended;
 document.querySelectorAll("#mPlay").forEach(b=>{
  b.innerHTML=mushafState.loading?'<span class="mp-spin" aria-hidden="true"></span>':icon(playing?"pause":"play");
  b.setAttribute("aria-label",L(playing?"pause":"play"));b.classList.toggle("is-loading",mushafState.loading)});
 const st=$("#mStatus");
 if(st){const show=mushafState.error||mushafState.loading;
  st.textContent=mushafState.error?L("error"):mushafState.loading?L("loading"):"";
  st.className="mp-status"+(show?" show":"")+(mushafState.error?" err":"")}
 document.querySelectorAll(".mp-wave").forEach(w=>w.classList.toggle("playing",playing&&!mushafState.loading));
 const card=$("#mCard");if(card)card.classList.toggle("is-playing",playing);
 if(!mushafState.scrubbing)syncWave(audio.duration?audio.currentTime/audio.duration:0)}
audio.addEventListener("ended",()=>{if(S.repeat===1){playSurah(curSurah);return}
 if(curSurah<114&&(S.seq||S.repeat===2)){playSurah(curSurah+1);return}
 if(curSurah===114&&S.repeat===2){playSurah(1);return}
 curSurah=0;renderPlayer();if(mushafState.open)renderMushafBar()});
async function downloadSurah(ri,s){await loadReciters();const r=reciters[ri];
 const resp=await fetch(surahUrl(r,s));if(!resp.ok)throw new Error(resp.status);
 const blob=await resp.blob();const c=await caches.open("islam-audio");
 await c.put(dlKey(ri,s),new Response(blob,{headers:{"Content-Type":"audio/mpeg"}}));
 const list=dlList();if(!list.find(d=>d.ri===ri&&d.s===s)){list.push({ri,s,size:blob.size});store.set("downloads",list)}}
async function deleteDownloads(items){const c=await caches.open("islam-audio");
 for(const d of items)await c.delete(dlKey(d.ri,d.s));
 store.set("downloads",dlList().filter(d=>!items.find(x=>x.ri===d.ri&&x.s===d.s)))}

/* ---------- Quran section: King Fahd Mushaf is the only Mushaf ---------- */
async function viewQuran(v){setTitle(L("quran"));loading(v);
 try{await loadQuran();await loadReciters();const r=reciters[S.reciter];
 v.innerHTML=`<button class="listitem" id="openMushaf"><span class="num">📖</span><span class="grow">
  <span class="t">مصحف المدينة — طبعة مجمع الملك فهد</span><div class="s">${L("continueReading")}: ${L("page")} ${S.page} / 604</div></span><span>‹</span></button>
 <button class="listitem" id="pickReciter"><span class="num">🎙</span><span class="grow"><span class="t">${L("reciter")}: ${esc(r.name)}</span>
  <div class="s">${esc(r.moshaf)}</div></span><span>‹</span></button>
 <input class="search" id="qSearch" placeholder="${L("search")}">
 <div id="qList"></div>`;
 $("#openMushaf").onclick=()=>go("mushaf",{page:S.page});
 $("#pickReciter").onclick=()=>go("reciters");
 const draw=q=>{$("#qList").innerHTML=quranMeta.filter(s=>!q||s.name.includes(q)||String(s.n)===q).map(s=>
  `<div class="listitem"><span class="num">${s.n}</span><span class="grow"><span class="t">${L("surah")} ${esc(s.name)}</span>
   <div class="s">${esc(s.rev)} · ${s.ayahs.length} ${S.lang==="ar"?"آية":""}</div></span>
   <button class="btn ghost" data-read="${s.n}">📖</button><button class="btn" data-play="${s.n}">▶</button></div>`).join("")||`<div class="empty">${L("noResults")}</div>`;
  $("#qList").querySelectorAll("[data-play]").forEach(b=>b.onclick=()=>playSurah(+b.dataset.play));
  $("#qList").querySelectorAll("[data-read]").forEach(b=>b.onclick=async()=>{const meta=await data("mushaf_meta.json");
   const s=+b.dataset.read;const p=meta.pages.findIndex(pg=>pg[0]===s&&pg[1]===1)+1;go("mushaf",{page:p||1})})};
 draw("");$("#qSearch").oninput=e=>draw(e.target.value.trim())}catch(e){fail(v)}}
async function viewReciters(v){setTitle(L("chooseReciter"));loading(v);
 try{await loadReciters();
 v.innerHTML=`<input class="search" id="rSearch" placeholder="${L("search")}"><div id="rList"></div>`;
 const draw=q=>{$("#rList").innerHTML=reciters.map((r,i)=>({r,i})).filter(({r})=>!q||r.name.includes(q)).map(({r,i})=>
  `<button class="listitem" data-i="${i}"><span class="num">${i+1}</span><span class="grow"><span class="t">${esc(r.name)} ${i===S.reciter?"✓":""}</span>
   <div class="s">${esc(r.moshaf)}</div></span></button>`).join("");
  $("#rList").querySelectorAll("button").forEach(b=>b.onclick=()=>{S.reciter=+b.dataset.i;save();toast(L("saved"));history.back()})};
 draw("");$("#rSearch").oninput=e=>draw(e.target.value.trim())}catch(e){fail(v)}}

/* ---------- King Fahd Mushaf fullscreen + golden ayah highlight synced ---------- */
const MUSHAF_BASE="https://raw.githubusercontent.com/SakinaDevGroup/mushaf-madani-cdn/main/light/p";
let mushafState={open:false,page:1,meta:null,boxes:null,hl:null,minimized:false,scrubbing:false,loading:false,error:false};
async function viewMushaf(v,params){setTitle(L("quran"));loading(v);
 try{await loadQuran();await loadReciters();
 mushafState.meta=await data("mushaf_meta.json");
 mushafState.boxes=await data("mushaf_ayah_boxes.json.gz");
 mushafState.open=true;mushafState.minimized=false;mushafState.page=params.page||S.page;
 document.body.classList.remove("home");
 v.innerHTML=`<div class="mushaf" id="mushafBox">
  <div class="mtop"><button class="round" id="mBack" aria-label="${L("back")}">‹</button>
   <div class="grow" id="mTitle"></div>
   <button class="round" id="mMenu" aria-label="${L("index")}">☰</button></div>
  <div class="pagewrap" id="mWrap"><div class="pagebox" id="mPageBox"><img class="page" id="mImg" alt=""></div>
   <div class="tj-page" id="tjPage" dir="rtl" hidden></div></div>
  <div class="tj-legend" id="tjLegend" dir="rtl" hidden>${TJ_LEGEND}</div>
  <div class="mbot" id="mBot"></div></div>`;
 $("#mBack").onclick=()=>{mushafState.open=false;history.back()};
 $("#mMenu").onclick=mushafMenu;
 let tx=null;const wrap=$("#mWrap");
 wrap.addEventListener("touchstart",e=>tx=e.touches[0].clientX,{passive:true});
 wrap.addEventListener("touchend",e=>{if(tx==null)return;const dx=e.changedTouches[0].clientX-tx;tx=null;
  if(dx>60)setMushafPage(mushafState.page+1);else if(dx<-60)setMushafPage(mushafState.page-1)},{passive:true});
 /* v26: tap the page to hide/show the floating tools; page stays near-full */
 let downX=0,downY=0;
 wrap.addEventListener("pointerdown",e=>{downX=e.clientX;downY=e.clientY});
 wrap.addEventListener("click",e=>{if(Math.hypot(e.clientX-downX,e.clientY-downY)>12)return;
  $("#mushafBox").classList.toggle("tools-hidden")});
 setMushafPage(mushafState.page);renderMushafBar()}catch(e){fail(v)}}
function pageInfo(p){const meta=mushafState.meta;const[s,a]=meta.pages[p-1];
 let juz=1;meta.juzs.forEach((j,i)=>{if(j[0]<s||(j[0]===s&&j[1]<=a))juz=i+1});
 return{surah:s,ayah:a,juz,name:quranMeta[s-1]?.name||s}}
/* v28 fullscreen page: crop the image's built-in blank margins (content of a
   typical page sits between ~9% and ~91.5% of its height) so the text fills
   the screen with no vertical scroll and no text cut. Opening pages and the
   short-surah pages carry different margins, hence per-class crops. */
function pageCrop(p){
 if(p<=2)return{t:.262,b:.748,l:.025,r:.975,cls:"opening"};
 if(p>=601)return{t:.028,b:.986,l:.025,r:.975,cls:"short"};
 if(p>=595)return{t:.045,b:.95,l:.025,r:.975,cls:"short"};
 return{t:.09,b:.915,l:.025,r:.975,cls:""};
}
/* Ayah boxes were measured on a slightly different page geometry than the
   CDN image (highlight landed ~a line low near the page foot); this affine
   Y correction per page class puts the pill back on the ayah's own lines. */
function pageHlY(p){
 if(p===1)return[0.8866,0.0919];
 if(p===2)return[1.053,-0.023];
 if(p>=601)return[1.201,-0.1265];
 if(p>=595)return[1.05,-0.025];
 return[0.921,0.0219];
}

/* v30 tajweed mushaf: coloured letters by tajweed rule. Data: AlQuran
   Cloud edition quran-tajweed (cpfair/quran-tajweed Hafs annotations
   over Tanzil Uthmani text), verified letter-for-letter against the
   app Uthmani text for all 6236 ayahs (tools/tajweed/verify_tajweed.py).
   King Fahd mushaf stays the primary/default; this is an option. */
const TJ_COLORS={h:"#9aa0a6",s:"#9aa0a6",l:"#9aa0a6",n:"#d32f2f",p:"#c62828",
 m:"#880e4f",o:"#ad1457",q:"#1565c0",c:"#fb8c00",f:"#ef6c00",w:"#43a047",
 i:"#f4511e",a:"#2e7d32",u:"#546e7a",d:"#78909c",b:"#78909c",g:"#2e7d32"};
const TJ_LEGEND=[["المد","#d32f2f"],["الغنة","#2e7d32"],["القلقلة","#1565c0"],
 ["الإخفاء والإقلاب","#ef6c00"],["الإدغام","#43a047"],["همزة الوصل واللام الشمسية","#9aa0a6"]]
 .map(([t,c])=>`<span class="tj-leg"><i style="background:${c}"></i>${t}</span>`).join("");
let tajweedData=null;
async function loadTajweed(){if(!tajweedData)tajweedData=await data("tajweed.json.gz");return tajweedData}
function tjHtml(markup){
 let out="",i=0;
 while(i<markup.length){
  const m=/^\[([a-z])(?::\d+)?\[/.exec(markup.slice(i));
  if(m){const end=markup.indexOf("]",i+m[0].length);
   const inner=markup.slice(i+m[0].length,end<0?markup.length:end);
   out+=`<span style="color:${TJ_COLORS[m[1]]||"inherit"}">${esc(inner)}</span>`;
   i=(end<0?markup.length:end+1);
  }else{let j=markup.indexOf("[",i);if(j<0)j=markup.length;
   out+=esc(markup.slice(i,j));i=j}
 }
 return out}
function pageAyahs(p){const meta=mushafState.meta;let[s,a]=meta.pages[p-1];
 const end=p<604?meta.pages[p]:[115,1];const out=[];
 while(s<end[0]||(s===end[0]&&a<end[1])){if(s>114)break;out.push([s,a]);a++;
  if(a>quranMeta[s-1].ayahs.length){s++;a=1}if(out.length>80)break}
 return out}
const arabicNum=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
async function renderTajweedPage(p){
 const box=$("#tjPage");if(!box)return;
 const tj=await loadTajweed();if(mushafState.page!==p||S.mushafType!=="tajweed")return;
 let html="",lastSurah=0;
 for(const[s,a]of pageAyahs(p)){
  if(a===1&&s!==lastSurah){
   html+=`<div class="tj-surah">سورة ${esc(quranMeta[s-1].name)}</div>`;
   if(s!==1&&s!==9)html+=`<div class="tj-basmala">${tjHtml(tj.basmala)}</div>`;
  }
  lastSurah=s;
  html+=`<span class="tj-ayah" data-s="${s}" data-a="${a}">${tjHtml(tj.surahs[s-1][a-1])} <span class="tj-marker">﴿${arabicNum(a)}﴾</span></span> `;
 }
 box.innerHTML=html;requestAnimationFrame(()=>{fitTajweed();syncMushaf(true)});setTimeout(fitTajweed,400)}
function fitTajweed(){const box=$("#tjPage");if(!box||box.hidden)return;
 if(box.clientHeight<100){setTimeout(fitTajweed,300);return}
 /* fill the page: largest font that fits the visible page area */
 let lo=15,hi=34,best=15;
 for(let k=0;k<9;k++){const mid=(lo+hi)/2;box.style.fontSize=mid+"px";
  if(box.scrollHeight<=box.clientHeight+2){best=mid;lo=mid}else hi=mid}
 box.style.fontSize=best+"px";box.scrollTop=0}
function applyMushafType(){
 const tj=S.mushafType==="tajweed";
 const img=$("#mPageBox"),page=$("#tjPage"),leg=$("#tjLegend");
 if(img)img.hidden=tj;if(page)page.hidden=!tj;if(leg)leg.hidden=!tj;
 const box=$("#mushafBox");if(box)box.classList.toggle("tj-mode",tj)}
function setMushafPage(p){p=Math.max(1,Math.min(604,p));mushafState.page=p;S.page=p;save();
 applyMushafType();
 if(S.mushafType==="tajweed"){const info0=pageInfo(p);
  $("#mTitle").textContent=`${L("page")} ${p} • ${info0.name} • ${L("juz")} ${info0.juz}`;
  mushafState.hl=null;renderTajweedPage(p);return}
 const img=$("#mImg");if(!img)return;img.src=MUSHAF_BASE+p+".png";
 const crop=pageCrop(p),box0=$("#mPageBox"),wrap0=$("#mWrap");
 if(box0){box0.style.setProperty("--cropT",crop.t);box0.style.setProperty("--cropB",crop.b);
  box0.style.setProperty("--cropL",crop.l);box0.style.setProperty("--cropR",crop.r);
  box0.style.setProperty("--ar",((crop.r-crop.l)*1080)/((crop.b-crop.t)*2160))}
 if(wrap0)wrap0.className="pagewrap"+(crop.cls?" "+crop.cls:"");
 const info=pageInfo(p);
 $("#mTitle").textContent=`${L("page")} ${p} • ${info.name} • ${L("juz")} ${info.juz}`;
 const box=$("#mPageBox");box.querySelectorAll(".hl").forEach(e=>e.remove());mushafState.hl=null;
 const next=new Image();next.src=MUSHAF_BASE+Math.min(604,p+1)+".png";
 const prev=new Image();prev.src=MUSHAF_BASE+Math.max(1,p-1)+".png";
 syncMushaf(true)}
function animatePlayerIn(){const c=document.querySelector(".mp-card,.mp-mini");
 if(c&&!REDUCED){c.classList.remove("mp-in");void c.offsetWidth;c.classList.add("mp-in")}}
/* v25 waveform seekbar: DOM bars, elapsed gold, drag previews the time
   and commits on release (same scrubbing contract as the old range). */
function waveBars(n,seed){
 let html="";
 for(let i=0;i<n;i++){
  const x=Math.sin(i*12.9898+seed*78.233)*43758.5453;
  const rnd=x-Math.floor(x);
  const env=Math.pow(Math.sin(Math.PI*(i+.5)/n),1.15);
  const h=Math.round(12+88*env*(.30+.70*rnd));
  html+=`<i style="--h:${h}%;--i:${i}"></i>`;
 }
 return html;
}
function syncWave(frac){
 if(!isFinite(frac))frac=0;
 frac=Math.max(0,Math.min(1,frac));
 document.querySelectorAll(".mp-wave").forEach(w=>{
  const bars=w.querySelectorAll(":scope > i");
  const on=Math.round(frac*bars.length);
  for(let i=0;i<bars.length;i++)bars[i].classList.toggle("on",i<on);
  const head=w.querySelector(".mp-wave-head");
  if(head)head.style.left=(frac*100)+"%";
  if(w.getAttribute("role")==="slider")w.setAttribute("aria-valuenow",Math.round(frac*100));
 });
 const prog=$("#mProg");
 if(prog){prog.querySelector(".mp-prog-fill").style.width=(frac*100)+"%";
  prog.querySelector(".mp-prog-knob").style.left=(frac*100)+"%";
  prog.setAttribute("aria-valuenow",Math.round(frac*100))}
}
function wavePreview(frac){
 syncWave(frac);
 if(audio.duration){
  const t=audio.duration*frac;
  const me=$("#mElapsed"),mr=$("#mRemain");
  if(me)flowNum(me,fmtDur(t));
  if(mr)flowNum(mr,"-"+fmtDur(audio.duration-t));
  const bub=$("#mMiniTime");
  if(bub){bub.textContent=fmtDur(t)+" / "+fmtDur(audio.duration);
   bub.style.left=(frac*100)+"%";bub.classList.add("show")}
 }
}
function enableWaveSeek(w){
 if(!w)return;
 const fracOf=e=>{const r=w.getBoundingClientRect();
  return Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))};
 let active=false;
 w.addEventListener("pointerdown",e=>{
  if(!audio.duration)return;
  active=true;mushafState.scrubbing=true;e.stopPropagation();
  try{w.setPointerCapture(e.pointerId)}catch(err){}
  w.classList.add("scrubbing");
  wavePreview(fracOf(e));
  e.preventDefault();
 });
 w.addEventListener("pointermove",e=>{if(active)wavePreview(fracOf(e))});
 const finish=(e,commit)=>{
  if(!active)return;
  active=false;w.classList.remove("scrubbing");
  const bub=$("#mMiniTime");if(bub)setTimeout(()=>bub.classList.remove("show"),650);
  const frac=fracOf(e);
  mushafState.scrubbing=false;
  if(commit&&audio.duration){audio.currentTime=audio.duration*frac;syncMushaf(true)}
  else syncMushaf(true);
 };
 w.addEventListener("pointerup",e=>finish(e,true));
 w.addEventListener("pointercancel",e=>finish(e,false));
 w.addEventListener("keydown",e=>{
  if(!audio.duration)return;
  let t=null;
  if(e.key==="ArrowRight"||e.key==="ArrowUp")t=audio.currentTime+5;
  else if(e.key==="ArrowLeft"||e.key==="ArrowDown")t=audio.currentTime-5;
  else if(e.key==="Home")t=0;
  else if(e.key==="End")t=audio.duration;
  if(t!=null){e.preventDefault();
   audio.currentTime=Math.max(0,Math.min(audio.duration,t));syncMushaf(true)}
 });
}

/* v29 player = design 1 "Andalusian Teal" exactly: the whole card is a
   pointed mihrab arch, double gold frame, Border Beam travelling along the
   arch outline, faint Andalusian pattern, gold star, no separate dome. */
function mpFrame(mini){
 if(mini)return `<svg class="mp-frame" viewBox="0 0 400 128" preserveAspectRatio="none" aria-hidden="true">
  <rect x="1.5" y="1.5" width="397" height="125" rx="26" fill="#fffdf8" stroke="#0b6b4f" stroke-width="2"/>
  <rect x="8" y="8" width="384" height="112" rx="21" fill="none" stroke="#c9b99b" stroke-width="1"/></svg>`;
 return `<svg class="mp-frame" viewBox="0 0 400 560" preserveAspectRatio="none" aria-hidden="true">
 <defs>
  <pattern id="mpGirih" width="22" height="22" patternUnits="userSpaceOnUse">
   <g fill="none" stroke="#0b6b4f" stroke-opacity=".16" stroke-width=".8">
   <path d="M11 1 21 11 11 21 1 11Z"/><circle cx="11" cy="11" r="1.8"/><path d="M0 0 5 5M22 0 17 5M22 22 17 17M0 22 5 17"/></g></pattern>
  <clipPath id="mpCardClip"><rect x="1.5" y="1.5" width="397" height="557" rx="30"/></clipPath>
 </defs>
 <g clip-path="url(#mpCardClip)">
  <rect width="400" height="560" fill="#fffdf8"/>
  <rect width="400" height="300" fill="url(#mpGirih)"/>
  <path d="M200 12C184 36 118 44 88 62 64 76 52 92 51 112 50 128 36 134 35 154 34 172 44 180 44 198v362H356V198c0-18 10-26 9-44-1-20-15-26-16-42-1-20-13-36-37-50C282 44 216 36 200 12Z" fill="#fffefb"/>
 </g>
 <rect x="1.5" y="1.5" width="397" height="557" rx="30" fill="none" stroke="#d8cfba" stroke-width="1.6"/>
 <path d="M200 12C184 36 118 44 88 62 64 76 52 92 51 112 50 128 36 134 35 154 34 172 44 180 44 198v96" fill="none" stroke="#0b6b4f" stroke-width="3.4" stroke-linecap="round"/>
 <path d="M200 12C216 36 282 44 312 62c24 14 36 30 37 50 1 16 15 22 16 42 1 18-9 26-9 44v96" fill="none" stroke="#0b6b4f" stroke-width="3.4" stroke-linecap="round"/>
 <path d="M200 19C186 41 124 49 96 66 74 79 63 94 62 113 61 128 48 134 47 153 46 170 55 178 55 196v92" fill="none" stroke="#c9a86a" stroke-width="1.1" stroke-linecap="round"/>
 <path d="M200 19C214 41 276 49 304 66c22 13 33 28 34 47 1 15 14 21 15 40 1 17-9 25-9 43v92" fill="none" stroke="#c9a86a" stroke-width="1.1" stroke-linecap="round"/>
</svg>`}
const MP_STAR=`<svg class="mp-star" viewBox="0 0 64 64" aria-hidden="true">
 <g fill="rgba(11,107,79,.07)" stroke="#0b6b4f" stroke-width="1.7" stroke-linejoin="round">
  <rect x="17" y="17" width="30" height="30"/>
  <rect x="17" y="17" width="30" height="30" transform="rotate(45 32 32)"/>
  <rect x="23.5" y="23.5" width="17" height="17" transform="rotate(22.5 32 32)"/>
 </g>
 <circle cx="32" cy="32" r="6.5" fill="none" stroke="#0b6b4f" stroke-width="1.5"/>
 <path d="M32 27.5 36.5 32 32 36.5 27.5 32Z" fill="#c9a227"/>
 <g stroke="#0b6b4f" stroke-width="1.3" stroke-linecap="round">
  <path d="M32 12v6M32 46v6M12 32h6M46 32h6"/></g></svg>`;
function renderMushafBar(){const bot=$("#mBot");if(!bot)return;const r=reciters[S.reciter];
 const info=pageInfo(mushafState.page);
 const surahN=curSurah||info.surah;
 const surahName=quranMeta[surahN-1]?.name||"";
 const ca=currentAyah();
 const ayahN=ca&&ca.surah===surahN?ca.ayah:info.ayah;
 const playIcon=audio.paused?"play":"pause";
 const frac=audio.duration?audio.currentTime/audio.duration:0;
 const togglePlay=()=>{if(curSurah){audio.paused?audio.play():audio.pause()}
  else playSurah(info.surah,{ayah:info.ayah});renderMushafBar()};
 if(mushafState.minimized){bot.className="mbot mini";
  bot.innerHTML=`<div class="mp-mini">${mpFrame(true)}
  <div class="mp-mini-main"><button class="mp-mini-title mp-surah-btn" id="mSurahPick" title="${L("chooseSurah")}" aria-label="${L("chooseSurah")}">${L("surah")} ${esc(surahName)} <span class="mp-chev" aria-hidden="true">▾</span></button>
  <div class="mp-mini-sub">${esc(r?.name||"")} · ${L("ayah")} <span id="mAyahNum">${ayahN}</span></div>
  <div class="mp-wave mp-wave-mini" id="mWaveMini" dir="ltr" role="slider" tabindex="0"
   aria-label="${L("elapsedShort")}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(frac*100)}">${waveBars(30,surahN)}<span class="mp-wave-head"></span><span class="mp-mini-time" id="mMiniTime"></span></div></div>
  <button class="mp-btn mp-play-sm" id="mPlay" aria-label="${L(audio.paused?"play":"pause")}">${icon(playIcon)}</button>
  <button class="mp-btn mp-ghost" id="mExpand" title="${L("expandPlayer")}" aria-label="${L("expandPlayer")}">${icon("chevronUp")}</button></div>`;
  $("#mSurahPick").onclick=()=>playerSurahPicker(surahN);
  $("#mExpand").onclick=()=>{mushafState.minimized=false;renderMushafBar();animatePlayerIn()};
  $("#mPlay").onclick=togglePlay;
  enableWaveSeek($("#mWaveMini"));
  syncWave(frac);syncPlayButtons();
  return}
 bot.className="mbot";
 const ayahText=quranMeta[surahN-1]?.ayahs?.[ayahN-1]||"";const ayahCls=ayahText.length>220?" xl":ayahText.length>130?" lg":"";
 const favKey="favSurah"+surahN;
 bot.innerHTML=`<div class="mp-card mp33" id="mCard">${mpFrame(false)}
  <div class="mp33-top">
   <button class="mp33-plain" id="mBookmark" title="${L("bookmark")}" aria-label="${L("bookmark")}">${icon("bookmark")}</button>
   <button class="mp33-plain mp33-dots" id="mPlayerMenu" title="${L("settings")}" aria-label="${L("settings")}">${icon("dots")}</button>
   <button class="mp33-surahpill" id="mSurahPick" title="${L("chooseSurah")}" aria-label="${L("chooseSurah")}"><span>${L("surah")} ${esc(surahName)}</span><span class="mp33-book">${icon("quran")}</span></button>
  </div>
  <div class="mp33-orn" aria-hidden="true"><i></i><span class="mp33-orn-swirl">~</span><b>✳</b><span class="mp33-orn-swirl">~</span><i></i></div>
  <div class="mp33-ayah${ayahCls}" id="mAyahText" dir="rtl">${esc(ayahText)} <span class="mp33-ayahnum" id="mAyahNum">${ayahN}</span></div>
  <div class="mp33-orn small" aria-hidden="true"><i></i><b>◆</b><i></i></div>
  <div class="mp33-reciterrow">
   <button class="mp33-speed" id="mSpeed" dir="ltr" aria-label="${L("settings")}">${String(playRate).replace(/\.0$/,"")}x</button>
   <div class="mp33-reciterbox">
     <div class="mp-reciter">${esc(r?.name||"")}</div>
     <div class="mp33-murattal"><span class="mp33-eq" aria-hidden="true"><i></i><i></i><i></i></span>${esc(r?.moshaf||"")}</div>
     <div class="mp-status" id="mStatus" role="status"></div>
   </div>
   <div class="mp33-avatar" aria-hidden="true">${icon("headphones")}</div>
  </div>
  <div class="mp-wave mp33-wave" id="mWave" dir="ltr" role="slider" tabindex="0"
   aria-label="${L("elapsedShort")}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(frac*100)}">${waveBars(26,surahN)}<span class="mp-wave-head"></span></div>
  <div class="mp-times mp33-times" dir="ltr">
   <span id="mElapsed">${fmtDur(audio.currentTime)}</span><span class="mp33-dash" aria-hidden="true"></span>
   <span id="mRemain">${fmtDur((audio.duration||0)-audio.currentTime)}</span>
  </div>
  <div class="mp33-controls" dir="ltr">
   <button class="mp33-seek" id="mBack10" aria-label="-10"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4.5 9a8 8 0 1 1-.6 6"/><path d="M4 4v5h5"/></svg><b>10</b></button>
   <button class="mp-btn mp-play mp33-play" id="mPlay" aria-label="${L(audio.paused?"play":"pause")}">${icon(playIcon)}</button>
   <button class="mp33-seek" id="mFwd10" aria-label="+10"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M19.5 9a8 8 0 1 0 .6 6"/><path d="M20 4v5h-5"/></svg><b>10</b></button>
  </div>
  <div class="mp33-bottombar" dir="ltr">
   <button id="mDownload" class="${dlList().find(d=>d.ri===S.reciter&&d.s===surahN)?"on":""}" title="${L(dlList().find(d=>d.ri===S.reciter&&d.s===surahN)?"downloaded":"download")}" aria-label="${L(dlList().find(d=>d.ri===S.reciter&&d.s===surahN)?"downloaded":"download")}">${dlList().find(d=>d.ri===S.reciter&&d.s===surahN)?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5 9.5 17.5 19.5 6.5"/></svg>':icon("downloads")}</button>
   <button id="mRepeat" class="${S.repeat?"on":""}" title="${L("repeat")}" aria-label="${L("repeat")}" aria-pressed="${S.repeat>0}">${icon("repeatLoop")}${S.repeat?`<i>${S.repeat===1?"1":"∞"}</i>`:""}</button>
   <button id="mSeq" class="${S.seq?"on":""}" title="${L("sequential")}" aria-label="${L("sequential")}" aria-pressed="${!!S.seq}">${icon("sequential")}</button>
   <button id="mFav" class="${store.get(favKey,false)?"on":""}" title="${L("saved")}" aria-label="${L("saved")}" aria-pressed="${!!store.get(favKey,false)}">${icon("heart")}</button>
  </div>
  <button class="mp33-min" id="mMinimize" title="${L("minimizePlayer")}" aria-label="${L("minimizePlayer")}">${icon("chevronDown")}</button>
 </div>`;
 const openPlayerMenu=()=>{
  modal(`<h3>${L("surah")} ${esc(surahName)}</h3>
  <p class="muted">${esc(r?.moshaf||"")} · ${L("juz")} ${info.juz} · ${L("page")} ${mushafState.page}</p>
  <button class="qrow" id="pmShare"><span class="grow">${L("share")}</span>${icon("share")}</button>
  <button class="qrow" id="pmSleep"><span class="grow">${L("sleep")}${sleepMins?" · "+sleepMins:""}</span>${icon("moon")}</button>
  <button class="qrow" id="pmSpeed"><span class="grow" dir="ltr">${String(playRate).replace(/\.0$/,"")}x</span>${icon("gauge")}</button>
  <button class="qrow" id="pmIndex"><span class="grow">${L("index")}</span>‹</button>`);
  $("#pmShare").onclick=async()=>{closeModal();
   const text=L("surah")+" "+surahName+" · "+(r?.name||"");
   try{if(navigator.share)await navigator.share({title:"Islam",text,url:location.href});
    else{await navigator.clipboard.writeText(text+" "+location.href);toast(L("saved"))}}catch(e){}};
  $("#pmSpeed").onclick=()=>{const rates=[0.75,1,1.25,1.5,2];
   playRate=rates[(rates.indexOf(playRate)+1)%rates.length];audio.playbackRate=playRate;openPlayerMenu()};
  $("#pmSleep").onclick=()=>{const opts=[0,15,30,60];
   sleepMins=opts[(opts.indexOf(sleepMins)+1)%opts.length];
   clearTimeout(sleepTimerId);
   if(sleepMins)sleepTimerId=setTimeout(()=>{audio.pause();sleepMins=0;
    if(mushafState.open)renderMushafBar()},sleepMins*60000);
   openPlayerMenu()};
  $("#pmIndex").onclick=mushafMenu};
 $("#mPlay").onclick=togglePlay;
 $("#mSurahPick").onclick=()=>playerSurahPicker(surahN);
 $("#mPlayerMenu").onclick=openPlayerMenu;
 $("#mMinimize").onclick=()=>{mushafState.minimized=true;renderMushafBar();animatePlayerIn()};
 $("#mBack10").onclick=()=>{if(audio.duration){audio.currentTime=Math.max(0,audio.currentTime-10);syncMushaf(true)}};
 $("#mFwd10").onclick=()=>{if(audio.duration){audio.currentTime=Math.min(audio.duration,audio.currentTime+10);syncMushaf(true)}};
 $("#mSpeed").onclick=()=>{const rates=[0.75,1,1.25,1.5,2];
  playRate=rates[(rates.indexOf(playRate)+1)%rates.length];audio.playbackRate=playRate;renderMushafBar()};
 $("#mBookmark").onclick=()=>{S.bookmark=mushafState.page;save();toast(L("saved"))};
 $("#mDownload").onclick=async()=>{try{await downloadSurah(S.reciter,surahN);toast(L("downloaded"));renderMushafBar()}catch(e){toast(L("error"))}};
 $("#mRepeat").onclick=()=>{S.repeat=(S.repeat+1)%3;save();renderMushafBar()};
 $("#mSeq").onclick=()=>{S.seq=!S.seq;save();renderMushafBar()};
 $("#mFav").onclick=()=>{const k="favSurah"+surahN;store.set(k,!store.get(k,false));renderMushafBar()};
 enableWaveSeek($("#mWave"));
 syncWave(frac);
 syncPlayButtons()}
/* v31: tapping the surah name in the player opens the 114-surah
   list (searchable, current highlighted); choosing plays it with
   the same reciter and jumps to its first mushaf page. Back
   closes the modal only (popstate handler), one step. */
function playerSurahPicker(current){
 const meta=mushafState.meta;
 const surahPage=n=>{if(!meta)return 1;let lo=1,hi=604,found=1;
  while(lo<=hi){const mid=(lo+hi)>>1;const pg=meta.pages[mid-1];
   if(pg[0]<n||(pg[0]===n&&pg[1]<=1)){found=mid;lo=mid+1}else hi=mid-1}
  return found};
 let filter="all";
 const recent=store.get("recentSurahs",[]);
 modal(`<div class="ps-sheet">
  <div class="ps-head"><h3>${L("chooseSurah")}</h3>
   <button class="ps-close" id="psClose" aria-label="${esc(L("cancel"))}">✕</button></div>
  <div class="ps-searchwrap"><span aria-hidden="true">⌕</span>
   <input id="psSearch" type="search" placeholder="${L("searchSurah")}" aria-label="${L("searchSurah")}">
   <span class="ps-sliders" aria-hidden="true">⚙</span></div>
  <div class="ps-chips" role="tablist">
   ${[["all",L("all")],["makki",L("makki")],["madani",L("madani")],["recent",L("recent")]].map(([k,t])=>
    `<button class="ps-chip${k==="all"?" on":""}" data-f="${k}" role="tab" aria-selected="${k==="all"}">${esc(t)}</button>`).join("")}
  </div>
  <div class="ps-list" id="psList" role="listbox" aria-label="${L("chooseSurah")}"></div></div>`);
 const norm=t=>t.replace(/[\u064B-\u065F\u0670\u0640\u06D6-\u06ED]/g,"")
  .replace(/[إأآٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي");
 const render=q=>{q=norm(q||"");
  let list=quranMeta.filter(sm=>(!q||norm(sm.name).includes(q)||String(sm.n)===q)
   &&(filter==="all"||(filter==="makki"&&sm.rev==="مكية")
    ||(filter==="madani"&&sm.rev==="مدنية")
    ||(filter==="recent"&&recent.includes(sm.n))));
  if(filter==="recent")list.sort((a,b)=>recent.indexOf(a.n)-recent.indexOf(b.n));
  $("#psList").innerHTML=list.map(sm=>
   `<button class="ps-row${sm.n===current?" on":""}" data-n="${sm.n}" role="option" aria-selected="${sm.n===current}">
    <span class="ps-seal">${sm.n}</span>
    <span class="ps-grow"><span class="t">${L("surah")} ${esc(sm.name)}</span>
    <span class="s"><bdi>${sm.ayahs.length} ${L("ayah")}</bdi> · <bdi>${L("page")} ${surahPage(sm.n)}</bdi></span></span>
    ${sm.n===current?'<span class="ps-check" aria-hidden="true">✓</span>':'<span class="ps-chev" aria-hidden="true">‹</span>'}
   </button>`).join("")
   ||`<p class="muted">${L("noResults")}</p>`;
  $("#psList").querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{
   const n=+b.dataset.n;
   store.set("recentSurahs",[n,...recent.filter(x=>x!==n)].slice(0,10));
   closeModal();setMushafPage(surahPage(n));playSurah(n)})};
 render("");
 const cur=$("#psList .ps-row.on");
 if(cur)cur.scrollIntoView({block:"center"});
 $("#psClose").onclick=closeModal;
 $("#psSearch").oninput=e=>render(e.target.value.trim());
 document.querySelectorAll(".ps-chip").forEach(b=>b.onclick=()=>{
  filter=b.dataset.f;
  document.querySelectorAll(".ps-chip").forEach(x=>{
   x.classList.toggle("on",x===b);x.setAttribute("aria-selected",x===b)});
  render($("#psSearch").value.trim())})}
function ayahFrac(s,a){const ayahs=quranMeta[s-1].ayahs;
 return estimateBoundaries(ayahs,s).starts[a-1]||0}
function currentAyah(){if(!curSurah||!audio.duration)return null;
 const list=getTimings(S.reciter,curSurah);
 if(list==="none"&&!reciterCode(reciters[S.reciter]?.server))return null; /* Salman: no guess */
 if(Array.isArray(list)){const hit=ayahAtTimings(list,audio.currentTime*1000);
  return hit?{surah:curSurah,ayah:hit.ayah,pre:hit.pre}:null}
 if(list===undefined)ensureTimings(S.reciter,curSurah);
 const est=ayahAtEstimate(quranMeta[curSurah-1].ayahs,curSurah,audio.currentTime/audio.duration);
 return{surah:curSurah,ayah:est.ayah,pre:est.pre}}
function syncMushaf(force){if(!mushafState.open||!mushafState.boxes)return;
 if(!mushafState.scrubbing){
  const me=$("#mElapsed");if(me)flowNum(me,fmtDur(audio.currentTime));
  const mr=$("#mRemain");if(mr)flowNum(mr,"-"+fmtDur((audio.duration||0)-audio.currentTime));
  syncWave(audio.duration?audio.currentTime/audio.duration:0)}
 const ca=currentAyah();
 if(!ca){const b0=$("#mPageBox");if(b0)b0.querySelectorAll(".hl").forEach(e=>e.remove());
  document.querySelectorAll(".tj-ayah.tj-hl").forEach(e=>e.classList.remove("tj-hl"));
  mushafState.hl=null;return}
 const an=$("#mAyahNum");if(an&&ca.surah===curSurah)an.textContent=ca.ayah;
 const at=$("#mAyahText");if(at&&ca.surah===curSurah&&at.dataset.a!=String(ca.ayah)){at.dataset.a=ca.ayah;
  at.innerHTML=esc(quranMeta[ca.surah-1]?.ayahs?.[ca.ayah-1]||"")+' <span class="mp33-ayahnum" id="mAyahNum">'+ca.ayah+"</span>"}
 let lo=1,hi=604,targetPage=1;
 while(lo<=hi){const mid=(lo+hi)>>1;const[s,a]=mushafState.meta.pages[mid-1];
  if(s<ca.surah||(s===ca.surah&&a<=ca.ayah)){targetPage=mid;lo=mid+1}else hi=mid-1}
 if(targetPage!==mushafState.page&&!audio.paused){setMushafPage(targetPage);return}
 if(S.mushafType==="tajweed"){
  const key2=ca.surah+":"+ca.ayah+":"+mushafState.page+":tj";
  if(mushafState.hl===key2&&!force)return;mushafState.hl=key2;
  document.querySelectorAll(".tj-ayah.tj-hl").forEach(e=>e.classList.remove("tj-hl"));
  if(!ca.pre){const elx=document.querySelector(`.tj-ayah[data-s="${ca.surah}"][data-a="${ca.ayah}"]`);
   if(elx){elx.classList.add("tj-hl");
    elx.scrollIntoView({block:"nearest",behavior:REDUCED?"auto":"smooth"})}}
  return}
 const box=$("#mPageBox");if(!box)return;
 const entry=ca.pre?null:(mushafState.boxes[mushafState.page-1]||[]).find(e=>e[0]===ca.surah&&e[1]===ca.ayah);
 const key=ca.surah+":"+ca.ayah+":"+mushafState.page+":"+(ca.pre?"pre":"");
 if(mushafState.hl===key&&!force)return;mushafState.hl=key;
 box.querySelectorAll(".hl:not(.hl-out)").forEach(e=>{e.classList.add("hl-out");
  setTimeout(()=>e.remove(),REDUCED?0:380)});
 if(entry){const c=entry[2],crop=pageCrop(mushafState.page),[ky,oy]=pageHlY(mushafState.page);
  const X=x=>((x-crop.l)/(crop.r-crop.l))*100, Y=y=>(((ky*y+oy)-crop.t)/(crop.b-crop.t))*100;
  for(let i=0;i<c.length;i+=4){const d=el("div","hl");
   const top=Y(c[i+1]),h=Y(c[i+3])-top;
   d.style.left=(X(c[i])-0.4)+"%";d.style.top=(top+h*0.04)+"%";
   d.style.width=(X(c[i+2])-X(c[i])+0.8)+"%";d.style.height=(h*0.92)+"%";
   box.appendChild(d)}}}
function mushafMenu(){const info=pageInfo(mushafState.page);
 modal(`<h3>${L("page")} ${mushafState.page} • ${esc(info.name)}</h3>
 <button class="qrow" id="mmIndex"><span class="grow">${L("index")} (${L("surah")} / ${L("juz")})</span>‹</button>
 <button class="qrow" id="mmGo"><span class="grow">${L("goPage")}</span>‹</button>
 <button class="qrow" id="mmBm"><span class="grow">🔖 ${L("bookmark")}${S.bookmark?" ("+L("page")+" "+S.bookmark+")":""}</span>‹</button>
 <button class="qrow" id="mmAyah"><span class="grow">📖 ${L("tafsirOf")} / ${L("meaningOf")} / ${L("listen")}</span>‹</button>
 <button class="qrow" id="mmType"><span class="grow">🎨 ${L("mushafType")}: ${S.mushafType==="tajweed"?L("tajweedMushaf"):L("kingFahdMushaf")}</span>‹</button>
 <button class="qrow" id="mmReciter"><span class="grow">🎙 ${L("chooseReciter")}</span>‹</button>`);
 $("#mmType").onclick=()=>{S.mushafType=S.mushafType==="tajweed"?"kingfahd":"tajweed";save();closeModal();setMushafPage(mushafState.page)};
 $("#mmIndex").onclick=()=>{closeModal();go("mushafIndex")};
 $("#mmGo").onclick=()=>{modal(`<h3>${L("goPage")} (1–604)</h3><input class="search" id="gp" type="number" min="1" max="604" value="${mushafState.page}">
  <button class="btn" id="gpGo">${L("goPage")}</button>`);
  $("#gpGo").onclick=()=>{closeModal();setMushafPage(+$("#gp").value||1)}};
 $("#mmBm").onclick=()=>{if(S.bookmark&&S.bookmark!==mushafState.page){const p=S.bookmark;closeModal();setMushafPage(p)}
  else{S.bookmark=mushafState.page;save();closeModal();toast(L("saved"))}};
 $("#mmAyah").onclick=()=>ayahOptions(info.surah,info.ayah);
 $("#mmReciter").onclick=()=>{closeModal();mushafState.open=false;go("reciters")}}
async function viewMushafIndex(v){setTitle(L("index"));loading(v);
 try{await loadQuran();const meta=await data("mushaf_meta.json");
 const surahPage=s=>meta.pages.findIndex(p=>p[0]===s&&p[1]===1)+1;
 const juzPage=j=>{const[s,a]=meta.juzs[j-1];return meta.pages.findIndex((p,i)=>{const n=meta.pages[i+1];return(p[0]<s||(p[0]===s&&p[1]<=a))&&(!n||n[0]>s||(n[0]===s&&n[1]>a))})+1};
 v.innerHTML=`<div class="sect">${L("surah")}</div><div class="chiprow">${quranMeta.map(s=>
  `<button class="chip" data-p="${surahPage(s.n)}">${s.n}. ${esc(s.name)}</button>`).join("")}</div>
 <div class="sect">${L("juz")}</div><div class="chiprow">${Array.from({length:30},(_,i)=>
  `<button class="chip" data-p="${juzPage(i+1)}">${L("juz")} ${i+1}</button>`).join("")}</div>`;
 v.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>go("mushaf",{page:+b.dataset.p}))}catch(e){fail(v)}}
const TRANS=[["en.sahih","English — Saheeh International"],["fr.hamidullah","Français — Muhammad Hamidullah"],["ur.jalandhry","اردو — فتح محمد جالندھری"],["id.indonesian","Indonesia — Kemenag"],["tr.diyanet","Türkçe — Diyanet"],["es.garcia","Español — Muhammad Isa García"],["de.bubenheim","Deutsch — Bubenheim & Elyas"],["bn.bengali","বাংলা — মুহিউদ্দিন খান"],["ru.kuliev","Русский — Эльмир Кулиев"],["zh.jian","中文 — 马坚"],["hi.hindi","हिन्दी — सुहैल फ़ारूक़ ख़ान"],["ms.basmeih","Melayu — Abdullah Basmeih"]];
async function ayahOptions(s,a){await loadQuran();
 modal(`<h3>${L("surah")} ${esc(quranMeta[s-1].name)} — ${a}</h3>
 <p class="arabic" dir="rtl">${esc(quranMeta[s-1].ayahs[a-1])}</p>
 <button class="qrow" id="aoTafsir"><span class="grow">📖 ${L("tafsirOf")} — التفسير الميسر (مجمع الملك فهد)</span>‹</button>
 <button class="qrow" id="aoTrans"><span class="grow">🌐 ${L("meaningOf")}</span>‹</button>
 <button class="qrow" id="aoPlay"><span class="grow">▶ ${L("listen")}</span>‹</button>`);
 $("#aoPlay").onclick=()=>{closeModal();playSurah(s,{ayah:a})};
 $("#aoTafsir").onclick=async()=>{const t=await data("tafsir_muyassar.json.gz");
  modal(`<h3>${L("tafsirOf")} — ${esc(quranMeta[s-1].name)} ${a}</h3><p class="arabic" dir="rtl">${esc(t[s-1][a-1])}</p>
  <p class="muted">${L("source")}: التفسير الميسر — مجمع الملك فهد لطباعة المصحف الشريف</p>`)};
 $("#aoTrans").onclick=()=>{modal(`<h3>${L("meaningOf")}</h3>${TRANS.map(([code,name])=>
  `<button class="qrow" data-c="${code}"><span class="grow">${esc(name)}</span>‹</button>`).join("")}`);
  $("#modalCard").querySelectorAll("[data-c]").forEach(b=>b.onclick=async()=>{
   const t=await data("trans_"+b.dataset.c+".json.gz");
   modal(`<h3>${esc(quranMeta[s-1].name)} — ${a}</h3><p style="font-size:18px;line-height:1.9">${esc(t[s-1][a-1])}</p>`)})}}

/* ---------- prayer, location, muezzin, adhan in page ---------- */
const MUEZZINS=[["adhan","أحمد النفيس"],["adhan_alafasy","مشاري راشد العفاسي"],["adhan_alafasy_dubai","مشاري راشد العفاسي — دبي One TV"],
 ["adhan_mullah","علي أحمد ملا"],["adhan_basnawi","أحمد عبد الله بصنوي"],["adhan_esam","عصام علي خان"],
 ["adhan_zahrani","منصور الزهراني"],["adhan_ozcan","حافظ مصطفى أوزجان"]];
let adhanFired="";
function checkAdhan(np){if(!S.adhanOn||np.idx===1)return;const z=np.z;
 if(np.mins===z.mins&&z.secs<3){const key=z.dateStr+":"+np.idx;
  if(adhanFired!==key){adhanFired=key;const a=$("#adhanAudio");a.src="audio/"+S.muezzin+".mp3";a.play().catch(()=>{});
   toast(L(PRAYERS[np.idx]))}}}
let preReminderFired="";
function checkPreReminder(np){if(!S.preReminder||np.idx===1)return;
 if(S.prePrayers[PRAYERS[np.idx]]===false)return;
 if(np.remain>1205||np.remain<1195)return;
 const key=np.z.dateStr+":"+np.idx+":"+np.mins;
 if(preReminderFired===key)return;preReminderFired=key;
 const msg=L("approachingPrayer")+L(PRAYERS[np.idx]);
 toast(msg);
 try{if("Notification" in window&&Notification.permission==="granted")
  new Notification(msg,{body:fmtTime(np.mins)+" · "+S.loc.state})}catch(e){}}
function askNotificationPermission(){try{if("Notification" in window&&Notification.permission==="default")
 Notification.requestPermission()}catch(e){}}
function viewPrayer(v){setTitle(L("prayer"));const np=nextPrayer();
 v.innerHTML=`<div class="card" style="background:linear-gradient(135deg,var(--deep),var(--primary));color:#fff">
  <h3 style="color:#fff">${L("nextPrayer")}: ${L(PRAYERS[np.idx])} · ${fmtTime(np.mins)}</h3>
  <div style="font-size:34px;font-weight:900" id="pCount">${fmtCountdown(np.remain)}</div>
  <div>${esc(S.loc.state)}، ${esc(S.loc.country)}</div></div>
 ${np.times.map((t,i)=>`<div class="listitem"><span class="num">${i===np.idx?"★":"◷"}</span>
  <span class="grow"><span class="t">${L(PRAYERS[i])}</span></span><b>${fmtTime(t)}</b></div>`).join("")}
 <button class="listitem" id="pLoc"><span class="num">📍</span><span class="grow"><span class="t">${L("country")} / ${L("state")}</span>
  <div class="s">${esc(S.loc.country)} — ${esc(S.loc.state)}</div></span>‹</button>
 <div class="card"><h3>🎙 ${L("muezzin")}</h3>
  <label class="listitem"><span class="grow"><span class="t">${L("adhanSound")}</span></span>
  <input type="checkbox" class="chk" id="adhanToggle" ${S.adhanOn?"checked":""}></label>
  <label class="listitem"><span class="grow"><span class="t">${L("preReminder")}</span></span>
  <input type="checkbox" class="chk" id="preToggle" ${S.preReminder?"checked":""}></label>
  ${["fajr","dhuhr","asr","maghrib","isha"].map(k=>`<label class="listitem">
   <span class="grow"><span class="t">${L("beforePrayer")}${L(k)}</span></span>
   <input type="checkbox" class="chk" data-pre="${k}" ${S.prePrayers[k]!==false?"checked":""}></label>`).join("")}
  ${MUEZZINS.map(([id,name])=>`<div class="listitem"><span class="grow"><span class="t">${esc(name)} ${S.muezzin===id?"✓":""}</span></span>
   <button class="btn ghost" data-prev="${id}">▶ ${L("preview")}</button>
   <button class="btn" data-pick="${id}">${L("saved")==="تم الحفظ"?"اختيار":"Select"}</button></div>`).join("")}
  <p class="muted">تسجيلات عامة للأذان لكل الصلوات، من مكتبة AlAdhan.com وتسجيلات الحرمين الموثقة بأسماء مؤذنيها.</p></div>`;
 every(1000,()=>{const n=nextPrayer();const c=$("#pCount");if(c)flowNum(c,fmtCountdown(n.remain));checkAdhan(n)});
 $("#pLoc").onclick=()=>go("location");
 $("#adhanToggle").onchange=e=>{S.adhanOn=e.target.checked;save()};
 $("#preToggle").onchange=e=>{S.preReminder=e.target.checked;save();
  if(e.target.checked)askNotificationPermission()};
 v.querySelectorAll("[data-pre]").forEach(c=>c.onchange=e=>{
  S.prePrayers[e.target.dataset.pre]=e.target.checked;save()});
 v.querySelectorAll("[data-prev]").forEach(b=>b.onclick=()=>{const a=$("#adhanAudio");
  if(!a.paused&&a.src.includes(b.dataset.prev)){a.pause();return}a.src="audio/"+b.dataset.prev+".mp3";a.play().catch(()=>{})});
 v.querySelectorAll("[data-pick]").forEach(b=>b.onclick=()=>{S.muezzin=b.dataset.pick;save();render();toast(L("saved"))})}
let locationsCache=null;
async function loadLocations(){if(locationsCache)return locationsCache;
 const text=await data("locations.txt.gz");const countries=[];
 for(const line of text.split("\n")){if(!line)continue;const f=line.split("\t");
  if(f[0]==="C")countries.push({cc:f[1],ar:f[2],en:f[3],capital:f[4],lat:+f[5],lng:+f[6],tz:f[7],states:[]});
  else if(f[0]==="S"){const c=countries[countries.length-1];if(c&&c.cc===f[1])
   c.states.push({ar:f[2],en:f[3],lat:+f[5],lng:+f[6],tz:f[7]})}}
 locationsCache=countries;return countries}
async function viewLocation(v){setTitle(L("country"));loading(v);
 try{const countries=await loadLocations();
 v.innerHTML=`<input class="search" id="cSearch" placeholder="${L("search")}"><div id="cList"></div>`;
 const draw=q=>{$("#cList").innerHTML=countries.filter(c=>!q||c.ar.includes(q)||c.en.toLowerCase().includes(q.toLowerCase()))
  .map(c=>`<button class="listitem" data-cc="${c.cc}"><span class="grow"><span class="t">${esc(S.lang==="ar"?c.ar:c.en)}</span>
   <div class="s">${esc(c.en)} · ${c.states.length}</div></span>‹</button>`).join("")||`<div class="empty">${L("noResults")}</div>`;
  $("#cList").querySelectorAll("button").forEach(b=>b.onclick=()=>go("locationState",{cc:b.dataset.cc}))};
 draw("");$("#cSearch").oninput=e=>draw(e.target.value.trim())}catch(e){fail(v)}}
async function viewLocationState(v,params){setTitle(L("state"));loading(v);
 try{const countries=await loadLocations();const c=countries.find(x=>x.cc===params.cc);
 const pick=st=>{S.loc={cc:c.cc,country:c.ar,state:st.ar||st.en,lat:st.lat,lng:st.lng,tz:st.tz||c.tz};save();toast(L("saved"));stack=[{view:"home"}];render()};
 if(!c.states.length){pick({ar:c.capital,en:c.capital,lat:c.lat,lng:c.lng,tz:c.tz});return}
 v.innerHTML=`<div class="sect">${esc(S.lang==="ar"?c.ar:c.en)}</div>
 <input class="search" id="sSearch" placeholder="${L("search")}"><div id="sList"></div>`;
 const draw=q=>{$("#sList").innerHTML=c.states.filter(s=>!q||s.ar.includes(q)||s.en.toLowerCase().includes(q.toLowerCase()))
  .map((s,i)=>`<button class="listitem" data-i="${c.states.indexOf(s)}"><span class="grow"><span class="t">${esc(S.lang==="ar"?s.ar:s.en)}</span>
   <div class="s">${esc(s.en)}</div></span></button>`).join("")||`<div class="empty">${L("noResults")}</div>`;
  $("#sList").querySelectorAll("button").forEach(b=>b.onclick=()=>pick(c.states[+b.dataset.i]))};
 draw("");$("#sSearch").oninput=e=>draw(e.target.value.trim())}catch(e){fail(v)}}

/* ---------- adhkar: tabbed sections, each separate, daily reset ----------
   Listening is real recorded audio only (no TTS): Hisn al-Muslim recordings
   in the voice of Sheikh Hamad al-Duraihim from hisnmuslim.com. The file
   mapping below was matched by dhikr text against rn0x/Adhkar-json, which
   lists the audio filename for every dhikr. null = no verified recording
   counterpart for that dhikr; its listening button stays unavailable. */
const todayKey=()=>zonedNow(S.loc.tz).dateStr;
function adhkarProgress(kind){const p=store.get("adhkar."+kind,{});return p.date===todayKey()?p:{date:todayKey(),done:{}}}
function saveAdhkar(kind,p){p.date=todayKey();store.set("adhkar."+kind,p)}
const ADHKAR_AUDIO_BASE="https://www.hisnmuslim.com/audio/ar/";
/* morning/evening items by their order field (1..33) */
const ADHKAR_AUDIO_ME=[null,"75","76","76","76","77","77","78","78","79","80","80","81","81","82","83","84","85","86","87","88","89","89","90","90","95","92","98","97","94","93","96","91"];
/* Hisn al-Muslim chapters by chapter index, one filename (or null) per item */
const ADHKAR_AUDIO_CH=[[null,"75","76","77","78","79","80","81","82","83","84","85","86","87","88","89","90","91","92","93","94","95","96","97","98"],["66","67","68","69","70","71","72","73"],["99","100","101","102","103","104","105","106","107","108","109","110","111"],["1","3",null,"4"],["5"],["6"],["8","7"],[null],["10"],["11"],["12"],["13","14","15"],["16","17"],["18"],["19",null,null,null],[null,null],["21"],["22","23","24","25","26"],["27","28","29","30","31","32"],["33","34","35","36","37"],["38","39","40"],["41","42","43","44","45","46","47"],["48","49"],["50","51"],["52"],["53","54"],["55","56","57","58","59","60","61","62","63","64","65"],[null,null],["112"],["113"],[null,null,null,null,"115"],["116","117","118"],[null],["120","121"],["122","123","124","125"],["126","127","128"],["129","130"],["131"],["132"],[null,null,"134","135"],["136","137"],["138"],["139"],["140"],["141","142","143"],["144",null],["145"],["146"],["147","148"],["149"],["150","151","152"],["ar_7esn_AlMoslem_by_Doors_053"],["154"],["155"],["156","157","158","159"],[null,"160","161"],["162",null],["163"],["164"],["165"],["166","167"],["168"],["169","170","171"],["172"],["173"],["174"],["175"],["176","177"],["178","179"],["180","181"],["182"],["183"],["184"],["185"],["186"],["187"],["188"],["189"],["190"],["191"],["192"],["193"],["194"],["195"],["196"],["197"],["198"],["199"],["200"],["201"],["202"],["203"],["204"],["205"],["206"],["207"],["208"],["209"],["210"],["211"],["212","213"],["214"],["215"],["216"],["217"],["218"],["219","220","221","222","223"],["224","225","226"],["227"],["228"],["229"],["230"],["231"],["232"],["233"],["234"],["235"],["236"],["237"],["238"],["239"],["240","241"],["242"],["243"],["244"],["245"],["246"],["247"],["248","249","250","251","252","253"],["254","255","256","257","258","259","260","261","262","263","245","265"],["266"],["267"]];
let adhkarAudioStop=null,adhkarGen=0;
function stopAdhkarAudio(){if(adhkarAudioStop)adhkarAudioStop()}
async function adhkarItems(kind,prayer){
 if(kind==="morning"||kind==="evening"){const all=await data("adhkar_morning_evening.json");
  return all.filter(x=>x.type===0||x.type===(kind==="morning"?1:2))
   .map(x=>({t:x.t,r:x.r||1,fadl:x.fadl||"",s:x.s||"",a:ADHKAR_AUDIO_ME[x.order-1]||null}))}
 const chapters=await data("adhkar.json");
 if(kind==="sleep")return chapters[2].items.map((x,i)=>({t:x.t,r:x.r||1,fadl:x.fadl||"",s:x.s||"",a:ADHKAR_AUDIO_CH[2][i]||null}));
 const after=chapters[1].items;
 if(kind==="prayer"){const ten=(prayer==="fajr"||prayer==="maghrib");
  return after.map((x,i)=>({t:x.t,r:(i===after.length-1&&prayer!=="fajr")?0:(x.r>=10&&!ten?1:x.r),s:x.s||"",a:ADHKAR_AUDIO_CH[1][i]||null})).filter(x=>x.r>0)}
 return chapters[prayer].items.map((x,i)=>({t:x.t,r:x.r||1,s:x.s||"",a:(ADHKAR_AUDIO_CH[prayer]||[])[i]||null}))}
const ADHKAR_TABS=[["morning","tabMorning","sun"],["evening","tabEvening","moon"],["sleep","tabSleep","star"],["prayers","tabPrayers","prayer"]];
function viewAdhkar(v,params={}){setTitle(L("adhkar"));renderAdhkarScreen(v,params.tab||"morning",params.prayer||"fajr")}
function renderAdhkarScreen(v,tab,prayer){
 v.innerHTML=`<div class="adh-tabs" role="tablist">${ADHKAR_TABS.map(([k,label,ic])=>
  `<button role="tab" aria-selected="${tab===k}" data-tab="${k}" class="${tab===k?"on":""}">${icon(ic)}<span>${L(label)}</span></button>`).join("")}</div>
 <div id="adhHost"></div>
 <button class="listitem adh-allch" id="aAll"><span class="num">${icon("quran")}</span>
  <span class="grow"><span class="t">${L("allChapters")}</span>
  <div class="s" dir="rtl">حصن المسلم — سعيد بن علي بن وهف القحطاني</div></span>‹</button>`;
 v.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{if(b.dataset.tab===tab)return;
  stopAdhkarAudio();window.scrollTo(0,0);renderAdhkarScreen(v,b.dataset.tab,prayer)});
 $("#aAll").onclick=()=>go("adhkarChapters");
 const host=$("#adhHost");
 if(tab==="prayers")renderPrayerTabs(host,prayer);
 else adhkarSection(host,tab)}
async function renderPrayerTabs(host,selected){
 host.innerHTML=`<div class="empty">${L("loading")}</div>`;
 const prayers=["fajr","dhuhr","asr","maghrib","isha"];
 let totals={};
 try{for(const p of prayers)totals[p]=(await adhkarItems("prayer",p)).length}catch(e){fail(host);return}
 const drawChips=()=>{
  host.innerHTML=`<div class="adh-ptabs">${prayers.map(p=>{
   const done=Object.keys(adhkarProgress("prayer."+p).done).length,total=totals[p]||1;
   return`<button data-p="${p}" class="${p===selected?"on":""}" aria-pressed="${p===selected}">
    <span>${L(p)}</span><span class="adh-pbar"><i style="width:${Math.min(100,done/total*100)}%"></i></span>
    <small>${done}/${total}</small></button>`}).join("")}</div><div id="adhSec"></div>`;
  host.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{if(b.dataset.p===selected)return;
   stopAdhkarAudio();selected=b.dataset.p;drawChips()});
  adhkarSection(host.querySelector("#adhSec"),"prayer",selected,()=>drawChipsSoft())};
 /* refresh chip bars after counting without rebuilding the section */
 const drawChipsSoft=()=>{host.querySelectorAll("[data-p]").forEach(b=>{const p=b.dataset.p;
  const done=Object.keys(adhkarProgress("prayer."+p).done).length,total=totals[p]||1;
  const bar=b.querySelector(".adh-pbar i"),sm=b.querySelector("small");
  if(bar)bar.style.width=Math.min(100,done/total*100)+"%";if(sm)sm.textContent=done+"/"+total})};
 drawChips()}
async function viewAdhkarPager(v,params){
 if(params.kind==="chapter"){setTitle(params.title||L("adhkar"));
  v.innerHTML=`<div id="adhHost"></div>`;
  adhkarSection($("#adhHost"),"chapter",params.prayer,params.title);return}
 setTitle(L("adhkar"));
 renderAdhkarScreen(v,params.kind==="prayer"?"prayers":params.kind,params.prayer||"fajr")}
const WAVE_H=Array.from({length:42},(_,i)=>Math.round(22+58*Math.abs(Math.sin(i*1.7)*0.62+Math.sin(i*0.53)*0.38)));
async function adhkarSection(host,kind,prayer,title,onProgress){
 const gen=++adhkarGen;
 host.innerHTML=`<div class="empty">${L("loading")}</div>`;
 let items;
 try{items=await adhkarItems(kind,prayer)}catch(e){if(gen===adhkarGen)fail(host);return}
 if(gen!==adhkarGen||!host.isConnected)return;
 const pkey=kind==="prayer"?"prayer."+prayer:kind==="chapter"?"chapter."+prayer:kind==="sleep"?"chapter.2":kind==="evening"?"evening_v21":kind;
 const prog=adhkarProgress(pkey);
 let idx=items.findIndex((it,i)=>(prog.done[i]||0)<it.r);
 if(idx<0)idx=items.length;
 let mode=0,paused=false,rate=1,showAll=false,lastShown=null,prevPct=null,enteredIdx=-1,advanceTimer=0;
 const au=new Audio();au.preload="metadata";
 const myStop=()=>{clearTimeout(advanceTimer);try{au.pause();au.removeAttribute("src");au.load()}catch(e){}
  if(adhkarAudioStop===myStop)adhkarAudioStop=null;mode=0;paused=false};
 adhkarAudioStop=myStop;
 const secTitle=kind==="morning"?L("morning"):kind==="evening"?L("evening"):kind==="sleep"?L("sleepAdhkar")
  :kind==="prayer"?L("adhkar")+" "+L(prayer):(title||L("adhkar"));
 const secIcon=kind==="morning"?"sun":kind==="evening"?"moon":kind==="sleep"?"star":kind==="prayer"?"prayer":"quran";
 const secDesc=kind==="morning"?L("morningDesc"):kind==="evening"?L("eveningDesc"):"";
 const doneCount=()=>items.filter((it,i)=>(prog.done[i]||0)>=it.r).length;
 const hasAudio=i=>!!(items[i]&&items[i].a);
 const anyAudio=items.some(it=>it.a);
 const snippet=(s,n)=>{s=String(s||"").replace(/[﴿﴾(){}\[\]]/g,"").trim();return s.length>n?s.slice(0,n)+"…":s};
 function playFile(i){
  if(!hasAudio(i))return false;
  au.src=ADHKAR_AUDIO_BASE+items[i].a+".mp3";au.playbackRate=rate;
  au.play().catch(()=>{if(mode){mode=0;paused=false;toast(L("error"));draw()}});
  return true}
 function stopListening(){mode=0;paused=false;try{au.pause();au.currentTime=0}catch(e){}draw()}
 function nextAudible(from,dir){for(let i=from;i>=0&&i<items.length;i+=dir)if(hasAudio(i))return i;return -1}
 au.onended=()=>{
  if(mode===1){mode=0;paused=false;draw();return}
  if(mode!==2)return;
  prog.done[idx]=items[idx].r;
  let n=idx+1;
  /* one combined recording can cover consecutive adhkar (e.g. the three
     mu'awwidhat, morning/evening variants): mark them done, don't replay */
  while(n<items.length&&items[n].a&&items[n].a===items[idx].a){prog.done[n]=items[n].r;n++}
  saveAdhkar(pkey,prog);if(onProgress)onProgress();
  const found=nextAudible(n,1);
  if(found<0){mode=0;paused=false;idx=items.length;draw();return}
  idx=found;draw();playFile(idx)};
 let lastWaveUi=0;
 const waveUi=()=>{const now=performance.now();if(now-lastWaveUi<200)return;lastWaveUi=now;
  const wave=host.querySelector(".adh-wave");if(!wave)return;
  const frac=au.duration?Math.min(1,au.currentTime/au.duration):0;
  wave.querySelectorAll("i").forEach((b,i)=>b.classList.toggle("on",i/WAVE_H.length<=frac));
  const e=host.querySelector("#adhElapsed"),r=host.querySelector("#adhRemain");
  if(e)e.textContent=fmtDur(au.currentTime||0);
  if(r)r.textContent=au.duration?"-"+fmtDur(Math.max(0,au.duration-au.currentTime)):"--:--"};
 au.ontimeupdate=waveUi;au.onloadedmetadata=waveUi;
 function headerHTML(){
  const done=doneCount(),total=items.length,pct=total?Math.round(done/total*100):0;
  const C=2*Math.PI*40,off=C*(1-(total?done/total:0));
  const from=prevPct==null?off:C*(1-prevPct/100);prevPct=total?done/total*100:0;
  return`<div class="adh-head">
   <div class="adh-ring" role="img" aria-label="${done}/${total} ${L("todayDone")}">
    <svg viewBox="0 0 96 96"><defs><linearGradient id="adhRingG" x1="0" y1="0" x2="1" y2="1">
     <stop offset="0" stop-color="var(--primary)"/><stop offset="1" stop-color="var(--accent)"/></linearGradient></defs>
     <circle class="adh-ring-bg" cx="48" cy="48" r="40"/>
     <circle class="adh-ring-fg" cx="48" cy="48" r="40" stroke-dasharray="${C.toFixed(1)}"
      stroke-dashoffset="${from.toFixed(1)}" data-off="${off.toFixed(1)}"/></svg>
    <div class="adh-ring-txt"><b>${done}<small>/${total}</small></b><span>${pct}%</span></div>
    <div class="adh-ring-cap">${L("completedWord")}</div></div>
   <div class="adh-head-txt">
    <h2 class="adh-title"><span class="adh-title-ic">${icon(secIcon)}</span><span class="adh-shine" dir="auto">${esc(secTitle)}</span></h2>
    <p class="adh-sub">${secDesc?esc(secDesc)+" · ":""}${total} ${L("dhikrCount")}</p>
   </div></div>`}
 function listenHTML(){
  const playing=mode>0&&!paused;
  const frac=mode&&au.duration?Math.min(1,(au.currentTime||0)/au.duration)
   :(items.length?doneCount()/items.length:0);
  return`<div class="adh-listen ${playing?"playing":""}">
   <div class="adh-listen-head">
    <span class="adh-listen-ic">${icon("headphones")}</span>
    <span class="adh-listen-titles"><b>${L("listen")}</b>
     <small>${anyAudio?esc(L("sheikhVoice")+" حمد الدريهم"):esc(L("calmWave"))}</small></span>
    <span class="adh-times"><span id="adhElapsed">${fmtDur(mode?au.currentTime||0:0)}</span>
     <small id="adhRemain">${mode&&au.duration?"-"+fmtDur(Math.max(0,au.duration-au.currentTime)):"--:--"}</small></span>
   </div>
   <div class="adh-wave" aria-hidden="true">${WAVE_H.map((h,i)=>
    `<i class="${i/WAVE_H.length<=frac?"on":""}" style="--h:${h}%;--i:${i}"></i>`).join("")}</div>
   <div class="adh-listen-ctrl">
    <button class="adh-rate" id="adhRate" aria-label="${L("quality")}">${rate}×</button>
    <button class="adh-nav" id="adhPrev" aria-label="${L("prev")}">${icon("prev")}</button>
    <button class="adh-play" id="adhPlay" ${anyAudio?"":"disabled"} aria-label="${playing?L("pause"):L("play")}">${icon(playing?"pause":"play")}</button>
    <button class="adh-nav" id="adhNext" aria-label="${L("next")}">${icon("next")}</button>
    <span class="adh-rate ghost" aria-hidden="true"></span>
   </div>
   <div class="adh-listen-btns">
    <button id="adhOne" class="${mode===1?"on":""}" ${hasAudio(idx)?"":"disabled"}>${icon("play")}<span>${mode===1?L("stopListening"):L("listenOne")}</span></button>
    <button id="adhAll" class="${mode===2?"on":""}" ${anyAudio?"":"disabled"}>${icon("sequential")}<span>${mode===2?L("stopAll"):L("listenAll")}</span></button>
   </div>
   ${!anyAudio?`<p class="adh-noaudio">${L("noRecording")}</p>`
    :!hasAudio(idx)&&idx<items.length?`<p class="adh-noaudio">${L("noRecording")}</p>`:""}
  </div>`}
 function upcomingHTML(animate){
  const rows=showAll?items.map((it,i)=>i):items.map((it,i)=>i).filter(i=>i>idx).slice(0,3);
  if(!rows.length&&!showAll)return"";
  const icons=["moon","star","adhkar"];
  return`<div class="adh-up-head"><h3>${L("upcoming")}</h3>
   <button id="adhShowAll">${showAll?L("upcoming"):L("all")}</button></div>
  <div class="adh-up">${rows.map((i,n)=>{const it=items[i],done=prog.done[i]||0,fin=done>=it.r;
   return`<button class="adh-up-item ${i===idx?"cur":""} ${fin?"fin":""}" data-i="${i}" style="--i:${n}">
    <span class="adh-up-ic">${icon(fin?"check":icons[i%3])}</span>
    <span class="grow"><span class="t" dir="rtl">${esc(snippet(it.t,44))}</span>
     <span class="s" dir="rtl">${esc(it.fadl?snippet(it.fadl,52):it.r+" "+L("timesWord"))}</span></span>
    <span class="adh-up-count">${fin?"✓":done+" / "+it.r}</span><span class="adh-up-chev">‹</span></button>`}).join("")}</div>`}
 function draw(){
  const animate=idx!==enteredIdx;enteredIdx=idx;
  if(idx>=items.length){
   host.innerHTML=`<div class="adh-sec ${kind==="sleep"?"adh-night":""}">${headerHTML()}
    <div class="adh-card adh-done-card"><div class="adh-done-check">✓</div>
     <h3>${L("todayDone")}</h3><p class="muted">${doneCount()} / ${items.length} ${L("dhikrCount")}</p>
     <div class="chiprow" style="justify-content:center">
      <button class="btn ghost" id="adhRestart">${L("reset")}</button>
      <button class="btn" onclick="history.back()">${L("back")}</button></div></div>
    ${listenHTML()}${upcomingHTML(true)}</div>`;
   lastShown=null;bindCommon();afterDraw();
   const rs=host.querySelector("#adhRestart");
   if(rs)rs.onclick=()=>{idx=0;draw()};
   return}
  const it=items[idx],done=Math.min(prog.done[idx]||0,it.r);
  host.innerHTML=`<div class="adh-sec ${kind==="sleep"?"adh-night":""}">${headerHTML()}
   <div class="adh-card ${animate?"adh-enter":""}">
    <div class="adh-card-top">
     <span class="adh-cur-badge"><i></i>${L("currentDhikr")}</span>
     <span class="adh-pos">${idx+1} / ${items.length}</span></div>
    <div class="adh-txt" dir="rtl">${esc(it.t)}</div>
    <div class="adh-repeat"><i></i><span>${L("repeatLabel")} ${it.r} ${L("timesWord")}</span><i></i></div>
    <div class="adh-counter-row">
     <button class="adh-step" id="adhMinus" aria-label="${L("count")} −" ${done<=0?"disabled":""}>−</button>
     <button class="adh-counter ${done>=it.r?"fin":""}" id="adhCount" aria-label="${L("tapToCount")}">
      <span class="adh-count-num" id="adhCountNum"></span>
      <small>${L("ofWord")} ${it.r}</small></button>
     <button class="adh-step" id="adhPlus" aria-label="${L("count")} +">+</button>
    </div>
    <div class="adh-tap-row">
     <span class="adh-tap-hint">${L("tapToCount")}</span>
     <button class="adh-reset" id="adhReset" aria-label="${L("reset")}" ${done<=0?"disabled":""}>${icon("repeat")}</button>
    </div>
    ${(it.fadl||it.s)?`<div class="adh-meta">
     ${it.fadl?`<div class="adh-meta-cell"><span class="adh-meta-ic gold">${icon("star")}</span>
      <span><b>${L("virtue")}</b><span dir="rtl">${esc(it.fadl)}</span></span></div>`:""}
     ${it.s?`<div class="adh-meta-cell"><span class="adh-meta-ic">${icon("quran")}</span>
      <span><b>${L("source")}</b><span dir="rtl">${esc(it.s)}</span></span></div>`:""}
    </div>`:""}
   </div>
   <div class="adh-navrow">
    <button class="btn ghost" id="adhPrevDhikr" ${idx===0?"disabled":""}>${L("prev")}</button>
    <button class="btn ghost" id="adhNextDhikr">${L("next")}</button></div>
   ${listenHTML()}
   ${upcomingHTML(animate)}
  </div>`;
  bindCommon();afterDraw();
  const numEl=host.querySelector("#adhCountNum");
  if(numEl){flowNum(numEl,String(lastShown==null?done:lastShown));
   if(lastShown!==done)requestAnimationFrame(()=>flowNum(numEl,String(done)))}
  lastShown=done;
  const inc=()=>{if(navigator.vibrate)navigator.vibrate(15);
   if((prog.done[idx]||0)>=it.r){if(idx<items.length-1){idx++;draw()}return}
   prog.done[idx]=(prog.done[idx]||0)+1;saveAdhkar(pkey,prog);if(onProgress)onProgress();
   if(prog.done[idx]>=it.r&&mode!==2){draw();clearTimeout(advanceTimer);
    advanceTimer=setTimeout(()=>{if(idx<items.length){idx++;draw()}},420)}
   else draw()};
  host.querySelector("#adhCount").onclick=inc;
  host.querySelector("#adhPlus").onclick=inc;
  const minus=host.querySelector("#adhMinus");
  if(minus)minus.onclick=()=>{prog.done[idx]=Math.max(0,(prog.done[idx]||0)-1);
   saveAdhkar(pkey,prog);if(onProgress)onProgress();draw()};
  const reset=host.querySelector("#adhReset");
  if(reset)reset.onclick=()=>{prog.done[idx]=0;saveAdhkar(pkey,prog);if(onProgress)onProgress();draw()};
  const pv=host.querySelector("#adhPrevDhikr"),nx=host.querySelector("#adhNextDhikr");
  if(pv)pv.onclick=()=>{if(idx>0){idx--;if(mode===2){if(hasAudio(idx))playFile(idx);else stopListening()}draw()}};
  if(nx)nx.onclick=()=>{idx++;if(mode===2&&idx<items.length){if(hasAudio(idx))playFile(idx);else stopListening()}draw()}}
 function afterDraw(){
  const ring=host.querySelector(".adh-ring-fg");
  if(ring)requestAnimationFrame(()=>{ring.style.strokeDashoffset=ring.dataset.off});
  host.querySelectorAll(".adh-up-item").forEach(b=>b.onclick=()=>{
   idx=+b.dataset.i;showAll=false;
   if(mode===2){if(hasAudio(idx)){paused=false;playFile(idx)}else stopListening()}
   draw()});
  const sa=host.querySelector("#adhShowAll");
  if(sa)sa.onclick=()=>{showAll=!showAll;draw()}}
 function bindCommon(){
  const one=host.querySelector("#adhOne"),all=host.querySelector("#adhAll"),
   play=host.querySelector("#adhPlay"),prev=host.querySelector("#adhPrev"),
   next=host.querySelector("#adhNext"),rateBtn=host.querySelector("#adhRate");
  if(one)one.onclick=()=>{if(mode===1){stopListening();return}
   if(!hasAudio(idx)){toast(L("noRecording"));return}
   mode=1;paused=false;draw();playFile(idx)};
  if(all)all.onclick=()=>{if(mode===2){stopListening();return}
   const first=nextAudible(0,1);if(first<0){toast(L("noRecording"));return}
   mode=2;paused=false;idx=first;draw();playFile(idx)};
  if(play)play.onclick=()=>{
   if(mode&&!paused){paused=true;au.pause();draw();return}
   if(mode&&paused){paused=false;au.play().catch(()=>{});draw();return}
   const start=hasAudio(idx)?idx:nextAudible(Math.min(idx,items.length-1),1);
   if(start<0){toast(L("noRecording"));return}
   mode=2;paused=false;idx=start;draw();playFile(idx)};
  const skip=dir=>{const target=nextAudible(idx+dir,dir);
   if(mode===2){if(target<0){stopListening();return}idx=target;paused=false;draw();playFile(idx)}
   else{idx=Math.max(0,Math.min(items.length-1,idx+dir));draw()}};
  if(prev)prev.onclick=()=>skip(-1);
  if(next)next.onclick=()=>skip(1);
  if(rateBtn)rateBtn.onclick=()=>{const rates=[1,1.25,1.5,0.75];
   rate=rates[(rates.indexOf(rate)+1)%rates.length];au.playbackRate=rate;rateBtn.textContent=rate+"×"}}
 draw()}
async function viewAdhkarChapters(v){setTitle(L("allChapters"));loading(v);
 try{const chapters=await data("adhkar.json");
 v.innerHTML=`<input class="search" id="chSearch" placeholder="${L("search")}"><div id="chList"></div>`;
 const draw=q=>{$("#chList").innerHTML=chapters.map((c,i)=>({c,i})).filter(({c})=>!q||c.title.includes(q))
  .map(({c,i})=>`<button class="listitem" data-i="${i}"><span class="num">${i+1}</span>
   <span class="grow"><span class="t" dir="rtl">${esc(c.title)}</span><div class="s">${c.items.length} ${L("dhikrCount")}</div></span>‹</button>`).join("");
  $("#chList").querySelectorAll("button").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;
   go("adhkarPager",{kind:"chapter",prayer:i,title:chapters[i].title})})};
 draw("");$("#chSearch").oninput=e=>draw(e.target.value.trim())}catch(e){fail(v)}}

/* ---------- Names of Allah: explanation from al-Qahtani's book ----------
   Data: rn0x/Names_Of_Allah_Json, from "Sharh Asma Allah al-Husna fi Daw'
   al-Kitab wa'l-Sunnah" by Dr Sa'id ibn Ali ibn Wahf al-Qahtani. */
const stripDiacritics=s=>String(s||"").replace(/[ً-ٰٟـ]/g,"").replace(/[إأآٱ]/g,"ا").replace(/ى/g,"ي").trim();
async function viewNames(v){setTitle(L("names"));loading(v);
 try{const names=await data("asma_allah.json.gz");
 const read=new Set(store.get("namesRead",[]));
 v.innerHTML=`<div class="names-head">
   <div class="names-head-txt"><h2 class="adh-shine">${L("names")}</h2>
    <p class="muted" dir="rtl">شرح أسماء الله الحسنى في ضوء الكتاب والسنة — د. سعيد بن علي بن وهف القحطاني</p></div>
   <div class="names-progress"><b id="namesReadCount">${read.size}</b><span>/ 99</span>
    <small>${L("namesRead")}</small>
    <span class="adh-pbar"><i id="namesReadBar" style="width:${read.size/99*100}%"></i></span></div></div>
  <input class="search" id="namesSearch" placeholder="${L("search")}">
  <div class="names-grid" id="namesGrid"></div>`;
 const draw=q=>{const nq=stripDiacritics(q);
  const list=names.filter(r=>!nq||stripDiacritics(r.name).includes(nq)
   ||stripDiacritics(r.name_arabic).includes(nq)||stripDiacritics(r.meaning).includes(nq));
  $("#namesGrid").innerHTML=list.map((r,i)=>`<button class="name-card ${read.has(r.id)?"read":""}" data-id="${r.id}" style="--i:${Math.min(i,24)}">
   <span class="name-num">${r.id}</span>${read.has(r.id)?`<span class="name-check">✓</span>`:""}
   <span class="name-ar" dir="rtl">${esc(r.name_arabic)}</span>
   <span class="name-meaning" dir="rtl">${esc(r.meaning.length>64?r.meaning.slice(0,64)+"…":r.meaning)}</span>
  </button>`).join("")||`<div class="empty">${L("noResults")}</div>`;
  $("#namesGrid").querySelectorAll("[data-id]").forEach(b=>b.onclick=()=>go("nameDetail",{id:+b.dataset.id}))};
 draw("");$("#namesSearch").oninput=e=>draw(e.target.value.trim())}catch(e){fail(v)}}
async function viewNameDetail(v,params){loading(v);
 try{const names=await data("asma_allah.json.gz");
 const rec=names.find(r=>r.id===params.id)||names[0];
 setTitle(rec.name_arabic);
 const read=new Set(store.get("namesRead",[]));
 const wasRead=read.has(rec.id);
 if(!wasRead){read.add(rec.id);store.set("namesRead",[...read])}
 const evList=arr=>(arr||[]).map(e=>typeof e==="string"
  ?`<li dir="rtl">${esc(e)}</li>`
  :`<li dir="rtl">${esc(e.text||"")}${e.source?`<span class="ev-src">${esc(e.source)}</span>`:""}</li>`).join("");
 const section=(title,body)=>body?`<div class="card name-sec"><h3>${title}</h3>${body}</div>`:"";
 const draw=()=>{
  const isRead=read.has(rec.id);
  v.innerHTML=`<div class="name-hero">
    <span class="name-hero-num">${rec.id} / 99</span>
    <h2 class="name-hero-ar" dir="rtl">${esc(rec.name_arabic)}</h2>
    <p class="name-hero-meaning" dir="rtl">${esc(rec.meaning)}</p>
    <button class="btn gold" id="nameMark">${isRead?"✓ "+L("namesRead"):L("markRead")}</button>
    ${isRead?`<button class="btn ghost name-unmark" id="nameUnmark">${L("unmarkRead")}</button>`:""}
   </div>
   ${section(L("nameExplanation"),rec.explanation.split(/\n+/).filter(Boolean)
     .map(p=>`<p class="arabic" dir="rtl">${esc(p)}</p>`).join(""))}
   ${section(L("quranEvidence"),rec.quran_evidence&&rec.quran_evidence.length?`<ul class="ev-list">${evList(rec.quran_evidence)}</ul>`:"")}
   ${section(L("hadithEvidence"),rec.hadith_evidence&&rec.hadith_evidence.length?`<ul class="ev-list">${evList(rec.hadith_evidence)}</ul>`:"")}
   ${section(L("scholarlyStatements"),rec.scholarly_statements&&rec.scholarly_statements.length?`<ul class="ev-list">${evList(rec.scholarly_statements)}</ul>`:"")}
   ${section(L("relatedNames"),rec.related_names&&rec.related_names.length
     ?`<div class="chiprow">${rec.related_names.map(n=>`<button class="chip" data-rel="${esc(n)}" dir="rtl">${esc(n)}</button>`).join("")}</div>`:"")}
   <div class="card name-sec"><h3>${L("source")}</h3>
    <p class="arabic" dir="rtl">شرح أسماء الله الحسنى في ضوء الكتاب والسنة — د. سعيد بن علي بن وهف القحطاني${rec.book_reference?`، ${esc(rec.book_reference.chapter||"")}، ص ${rec.book_reference.page}`:""}</p>
    ${rec.sources&&rec.sources.length?`<ul class="ev-list">${evList(rec.sources)}</ul>`:""}
    ${rec.book_reference&&rec.book_reference.url?`<p><a class="name-book-link" href="${esc(rec.book_reference.url)}" target="_blank" rel="noopener noreferrer" dir="rtl">المكتبة الشاملة — صفحة الشرح</a></p>`:""}
   </div>`;
  const mark=$("#nameMark");
  if(mark)mark.onclick=()=>{read.add(rec.id);store.set("namesRead",[...read]);draw()};
  const un=$("#nameUnmark");
  if(un)un.onclick=()=>{read.delete(rec.id);store.set("namesRead",[...read]);draw()};
  v.querySelectorAll("[data-rel]").forEach(b=>b.onclick=()=>{
   const target=names.find(r=>stripDiacritics(r.name)===stripDiacritics(b.dataset.rel)
    ||stripDiacritics(r.name_arabic)===stripDiacritics(b.dataset.rel));
   if(target)go("nameDetail",{id:target.id},true);else toast(L("noResults"))})};
 draw()}catch(e){fail(v)}}

/* ---------- hadith: six books + Muwatta, source and grade on every hadith ---------- */
const GRADE_FILES={abudawud:"abudawud",tirmidhi:"tirmidhi",nasai:"nasai",ibnmajah:"ibnmajah",malik:"malik"};
async function viewHadith(v){setTitle(L("hadith"));loading(v);
 try{const idx=await data("hadith_index.json");
 v.innerHTML=idx.map((b,i)=>`<button class="listitem" data-i="${i}"><span class="num">📚</span>
  <span class="grow"><span class="t" dir="rtl">${esc(b.title)}</span>
  <div class="s" dir="rtl">${esc(b.author)} · ${b.count} حديثًا · ${b.chapters} كتابًا</div></span>‹</button>`).join("")+
 `<p class="muted">البخاري ومسلم صحيحان متفق على صحتهما عند أهل السنة والجماعة، وكتب السنن فيها الصحيح والحسن والضعيف، ودرجة كل حديث مكتوبة معه بمصدرها.</p>`;
 v.querySelectorAll("button[data-i]").forEach(b=>b.onclick=()=>go("hadithBook",{book:+b.dataset.i}))}catch(e){fail(v)}}
async function loadBook(slug){const text=await data("hadith_"+slug+".txt.gz");
 const rows=text.split("\n").filter(Boolean).map(line=>{const p=line.split("\t");
  return{chapter:+p[0],num:+p[1],text:p.slice(2).join("\t").replace(/\\n/g,"\n")}});
 let grades={};const gf=GRADE_FILES[slug.replace("bukhari-ahmed","")];
 if(gf){const g=await data("hadith_grades_"+gf+".txt.gz");
  for(const line of g.split("\n")){if(!line)continue;const p=line.split("\t");grades[+p[0]]={grade:p[1],by:p[2]}}}
 return{rows,grades}}
function gradeOf(book,row,grades){if(book.slug.startsWith("bukhari")||book.slug==="muslim")
  return{grade:"صحيح",by:"متفق على صحته عند أهل السنة والجماعة"};
 return grades[row.num]||{grade:"درجته غير مذكورة في المصدر",by:""}}
const gradeClass=g=>g.startsWith("صحيح")?"gold":(g.includes("ضعيف")?"red":"");
async function viewHadithBook(v,params){loading(v);
 try{const idx=await data("hadith_index.json");const book=idx[params.book];setTitle(book.title);
 v.innerHTML=`<input class="search" id="hSearch" placeholder="${L("search")}">
 <div class="chiprow"><button class="chip on" data-f="all">${L("all")}</button>
 <button class="chip" data-f="sahih">${L("sahihOnly")}</button>
 <button class="chip" data-f="hasan">${L("hasanUp")}</button></div><div id="hList"></div>`;
 const{rows,grades}=await loadBook(book.slug);let filter="all";
 const draw=q=>{let list=rows.filter(r=>!q||r.text.includes(q)||String(r.num)===q);
  if(filter!=="all")list=list.filter(r=>{const g=gradeOf(book,r,grades).grade;
   return filter==="sahih"?g.startsWith("صحيح"):(g.startsWith("صحيح")||g.startsWith("حسن"))});
  const shown=list.slice(0,200);
  $("#hList").innerHTML=(shown.map(r=>{const g=gradeOf(book,r,grades);
   return`<button class="listitem" data-num="${r.num}"><span class="num">${r.num}</span>
   <span class="grow"><span class="s arabic" dir="rtl" style="font-size:16px;line-height:1.9">${esc(r.text.slice(0,180))}…</span>
   <div><span class="badge ${gradeClass(g.grade)}">${esc(g.grade)}</span>
   <span class="badge">${esc(book.title)} — ${r.num}</span></div></span></button>`}).join("")
   ||`<div class="empty">${L("noResults")}</div>`)
   +(list.length>200?`<p class="muted" style="text-align:center">${list.length} — ${L("search")}</p>`:"");
  $("#hList").querySelectorAll("button[data-num]").forEach(b=>b.onclick=()=>{
   const r=rows.find(x=>x.num===+b.dataset.num),g=gradeOf(book,r,grades);
   const ch=book.chaptersList.find(c=>c.id===r.chapter);
   modal(`<h3 dir="rtl">${esc(book.title)} — حديث ${r.num}</h3>
   <p class="muted" dir="rtl">${esc(ch?ch.name:"")}</p>
   <p class="arabic" dir="rtl">${esc(r.text)}</p>
   <p><span class="badge ${gradeClass(g.grade)}">${L("grade")}: ${esc(g.grade)}${g.by?" — "+esc(g.by):""}</span></p>
   <p class="muted" dir="rtl">${L("source")}: ${esc(book.title)}، ${esc(book.author)}، رقم ${r.num}</p>`)})};
 draw("");$("#hSearch").oninput=e=>draw(e.target.value.trim());
 v.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{filter=b.dataset.f;
  v.querySelectorAll("[data-f]").forEach(x=>x.classList.toggle("on",x===b));draw($("#hSearch").value.trim())})}catch(e){fail(v)}}

/* ---------- tafsir (al-Muyassar only), translation, stories ---------- */
async function viewTafsir(v){setTitle(L("tafsir"));loading(v);
 try{await loadQuran();
 v.innerHTML=`<p class="muted">التفسير الميسر — مجمع الملك فهد لطباعة المصحف الشريف</p>
 <input class="search" id="tSearch" placeholder="${L("search")}"><div id="tList"></div>`;
 const draw=q=>{$("#tList").innerHTML=quranMeta.filter(s=>!q||s.name.includes(q)).map(s=>
  `<button class="listitem" data-s="${s.n}"><span class="num">${s.n}</span>
   <span class="grow"><span class="t">${L("surah")} ${esc(s.name)}</span></span>‹</button>`).join("");
  $("#tList").querySelectorAll("button").forEach(b=>b.onclick=()=>go("tafsirSurah",{surah:+b.dataset.s}))};
 draw("");$("#tSearch").oninput=e=>draw(e.target.value.trim())}catch(e){fail(v)}}
async function viewTafsirSurah(v,params){loading(v);
 try{await loadQuran();const t=await data("tafsir_muyassar.json.gz");const s=params.surah;
 setTitle(L("tafsir")+" — "+quranMeta[s-1].name);
 v.innerHTML=quranMeta[s-1].ayahs.map((a,i)=>`<div class="card">
  <p class="arabic" dir="rtl">${esc(a)} <span class="badge gold">${i+1}</span></p>
  <p class="arabic" dir="rtl" style="font-size:18px">${esc(t[s-1][i])}</p>
  <p class="muted">${L("source")}: التفسير الميسر — مجمع الملك فهد</p></div>`).join("")}catch(e){fail(v)}}
async function viewTranslation(v){setTitle(L("translation"));loading(v);
 try{await loadQuran();
 v.innerHTML=`<select class="search" id="trLang">${TRANS.map(([c,n])=>
  `<option value="${c}" ${c===S.transLang?"selected":""}>${esc(n)}</option>`).join("")}</select>
 <input class="search" id="trSearch" placeholder="${L("search")}"><div id="trList"></div>`;
 const draw=q=>{$("#trList").innerHTML=quranMeta.filter(s=>!q||s.name.includes(q)).map(s=>
  `<button class="listitem" data-s="${s.n}"><span class="num">${s.n}</span>
   <span class="grow"><span class="t">${L("surah")} ${esc(s.name)}</span></span>‹</button>`).join("");
  $("#trList").querySelectorAll("button").forEach(b=>b.onclick=()=>go("translationSurah",{surah:+b.dataset.s}))};
 draw("");$("#trSearch").oninput=e=>draw(e.target.value.trim());
 $("#trLang").onchange=e=>{S.transLang=e.target.value;save()}}catch(e){fail(v)}}
async function viewTranslationSurah(v,params){loading(v);
 try{await loadQuran();const t=await data("trans_"+S.transLang+".json.gz");const s=params.surah;
 const name=(TRANS.find(x=>x[0]===S.transLang)||[])[1]||"";
 setTitle(L("translation")+" — "+quranMeta[s-1].name);
 v.innerHTML=`<p class="muted">${esc(name)}</p>`+quranMeta[s-1].ayahs.map((a,i)=>`<div class="card">
  <p class="arabic" dir="rtl">${esc(a)} <span class="badge gold">${i+1}</span></p>
  <p style="font-size:17px;line-height:1.9">${esc(t[s-1][i])}</p></div>`).join("")}catch(e){fail(v)}}
async function viewStories(v){setTitle(L("stories"));loading(v);
 try{const stories=await data("qisas.json.gz");
 v.innerHTML=`<p class="muted">قصص الأنبياء من القرآن الكريم والسنة الصحيحة فقط، بدون إسرائيليات.</p>`+
 stories.map((s,i)=>`<button class="listitem" data-i="${i}"><span class="num">${i+1}</span>
  <span class="grow"><span class="t" dir="rtl">${esc(s.title)}</span></span>‹</button>`).join("");
 v.querySelectorAll("button[data-i]").forEach(b=>b.onclick=()=>{const s=stories[+b.dataset.i];
  modal(`<h3 dir="rtl">${esc(s.title)}</h3>${s.text.split(/\n\n+/).map(p=>
   `<p class="arabic" dir="rtl" style="font-size:18px">${esc(p)}</p>`).join("")}
   ${s.refs?`<p class="muted" dir="rtl">${L("source")}: ${esc(Array.isArray(s.refs)?s.refs.join("، "):s.refs)}</p>`:""}`)})}catch(e){fail(v)}}

/* ---------- misbaha: design 31 (Calligraphy Circular Text) ---------- */
function viewMisbaha(v){setTitle(L("misbaha"));
 const phrases=["سبحان الله","الحمد لله","الله أكبر","لا إله إلا الله","أستغفر الله","اللهم صلِّ على محمد ﷺ"];
 let phrase=store.get("misbaha.phrase",phrases[0]),count=store.get("misbaha.count",0),
  target=store.get("misbaha.target",33),total=store.get("misbaha.total",0),
  vib=store.get("misbaha.vibration",true);
 const persist=()=>{store.set("misbaha.phrase",phrase);store.set("misbaha.count",count);
  store.set("misbaha.target",target);store.set("misbaha.total",total);store.set("misbaha.vibration",vib)};
 const flourish=pos=>`<svg class="msb31-flourish ${pos}" viewBox="0 0 120 120" fill="none" stroke="#a67c52" stroke-linecap="round" aria-hidden="true">
  <path d="M8 112C34 78 52 52 88 34c16-8 24-20 20-28-3-6-12-6-14 1-2 7 6 11 10 6" stroke-width="2.2"/>
  <path d="M20 112C44 84 66 62 104 48" stroke-width="1.4" opacity=".65"/>
  <path d="M34 104c18-16 24-34 20-50-3-12-14-14-18-6-4 8 4 14 10 9" stroke-width="1.8"/>
  <path d="M62 82c14-9 32-10 46-3-11 7-27 9-40 6" stroke-width="1.5" opacity=".8"/>
  <circle cx="98" cy="64" r="2.2" fill="#a67c52" stroke="none"/></svg>`;
 const circText=()=>{const len=[...phrase].length;
  // v33: repetitions sized to fit their arc segment (long adhkar
  // get fewer, smaller repetitions) and pulled inside the progress
  // ring so they never overlap it; lower-half text is flipped
  // upright so it stays readable.
  const R=133,circ=2*Math.PI*R;
  let reps=Math.max(3,Math.min(12,Math.round(circ/((len+2)*9))));
  let fs=Math.min(27,(circ/reps-12)/(len*0.50));
  fs=Math.max(11,Math.min(27,fs));
  const items=Array.from({length:reps},(_,i)=>{
   const a=i*360/reps,rad=a*Math.PI/180;
   const x=180+R*Math.sin(rad),y=188-R*Math.cos(rad);
   const rot=(a>90&&a<270)?a-180:a;
   const b=(i+0.5)*360/reps,brad=b*Math.PI/180;
   const bx=180+R*Math.sin(brad),by=188-R*Math.cos(brad);
   return `<text class="msb31-circ" font-size="${fs.toFixed(1)}" text-anchor="middle" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)})"><tspan x="0" y="${(fs*0.36).toFixed(1)}">${esc(phrase)}</tspan></text>`
    +`<text class="msb32-star" font-size="11" text-anchor="middle" transform="translate(${bx.toFixed(1)} ${by.toFixed(1)})"><tspan x="0" y="4">✦</tspan></text>`}).join("");
  return{items}};
 const sync=pop=>{const num=v.querySelector("#mNum"),arc=v.querySelector("#mArc");
  if(!num||!arc){draw();return}
  const C=2*Math.PI*158,frac=target>0?Math.min(1,count/target):0;
  num.textContent=count;num.dataset.len=Math.min(6,String(count).length);
  arc.setAttribute("stroke-dasharray",(frac*C).toFixed(1)+" "+C.toFixed(1));
  if(pop){num.classList.remove("count-pop");void num.offsetWidth;num.classList.add("count-pop");
   const t=v.querySelector(".msb31-tassel");
   if(t){t.classList.remove("sway");void t.offsetWidth;t.classList.add("sway")}}};
 const countUp=()=>{count++;total++;
  if(vib&&navigator.vibrate)navigator.vibrate(count>=target?[60,40,60]:10);
  persist();sync(true)};
 const openSettings=()=>{modal(`<div class="msb31-sheet">
   <button class="msb31-close" id="mClose" aria-label="${esc(L("cancel"))}">✕</button>
   <h3>${esc(L("settings"))}</h3>
   <div class="msb31-sheet-label">${esc(L("currentDhikr"))}</div>
   <div class="chiprow">${phrases.map(p=>`<button class="chip ${p===phrase?"on":""}" data-p="${esc(p)}" dir="rtl">${esc(p)}</button>`).join("")}</div>
   <input class="search" id="mCustom" placeholder="${esc(L("customDhikr"))}…" dir="rtl" value="${phrases.includes(phrase)?"":esc(phrase)}">
   <div class="msb31-sheet-label">${esc(L("target"))}</div>
   <div class="chiprow">${[33,100,500,1000].map(t=>`<button class="chip ${t===target?"on":""}" data-t="${t}">${t}</button>`).join("")}</div>
   <div class="msb31-total"><span>${esc(L("totalCount"))}</span><b>${total}</b></div></div>`);
  const mc=$("#modalCard");
  mc.querySelector("#mClose").onclick=closeModal;
  mc.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{phrase=b.dataset.p;count=0;persist();draw();openSettings()});
  mc.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{target=+b.dataset.t;persist();draw();openSettings()});
  mc.querySelector("#mCustom").onchange=e=>{const val=e.target.value.trim();
   if(val){phrase=val;count=0;persist();draw();openSettings()}}};
 const draw=()=>{const{items}=circText();const C=2*Math.PI*158;
  const frac=target>0?Math.min(1,count/target):0,idx=phrases.indexOf(phrase);
  // v35: beads hang below the disc in two converging V strands
  // (like the reference), each a shaded wooden sphere with a
  // highlight, on a visible cord, meeting at a gold ring.
  const beadAt=(x,y,r)=>`<circle cx="${x.toFixed(1)}" cy="${(y+1.6).toFixed(1)}" r="${r}" fill="rgba(71,39,18,.28)"/>`
   +`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="url(#msbBead)"/>`
   +`<ellipse cx="${(x-r*.36).toFixed(1)}" cy="${(y-r*.42).toFixed(1)}" rx="${(r*.34).toFixed(1)}" ry="${(r*.22).toFixed(1)}" fill="rgba(255,244,220,.85)" transform="rotate(-32 ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  let beads="";
  for(const side of[-1,1])for(let i=0;i<5;i++){const t=i/4;
   const x=180+side*(47-39*t),y=354+24*t*t+5*t;
   beads+=beadAt(x,y,7.1-t*0.8)}
  beads+=beadAt(180,384,6.2);
  const threads=Array.from({length:45},(_,i)=>{const t=i/44;
   const xTop=169+t*22,xBot=161+t*38;
   const yBot=498-Math.abs(t-.5)*10;
   const col=i%3===0?"rgba(240,210,160,.5)":i%3===1?"rgba(24,12,3,.85)":"rgba(122,74,33,.8)";
   return `<path d="M${xTop.toFixed(1)} 424 Q ${((xTop+xBot)/2).toFixed(1)} 462 ${xBot.toFixed(1)} ${yBot.toFixed(1)}" stroke="${col}"/>`}).join("");
  v.innerHTML=`<div class="msb31 msb32">
   <button class="msb31-settings" id="mSettings" aria-label="${esc(L("settings"))}">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true">
     <path d="M3 8h9M16 8h5M3 16h5M12 16h9"/><circle cx="14" cy="8" r="2.2" fill="#fff"/><circle cx="10" cy="16" r="2.2" fill="#fff"/></svg></button>
   <div class="msb32-head">
    <h2 class="msb31-title" dir="rtl" style="font-size:${phrase.length<=14?52:phrase.length<=24?36:28}px">${esc(phrase)}</h2>
    <div class="msb32-divider" aria-hidden="true"><i></i><b>◆</b><i></i></div>
    <div class="msb32-sub" dir="rtl">✦ ${esc(L("tasbihSub"))} ✦</div>
   </div>
   <div class="msb31-stage msb32-stage">
    <button class="msb31-circle msb32-disc" id="mCount" aria-label="${esc(L("tapToCount"))}">
     <svg class="msb31-svg" viewBox="0 0 360 512" aria-hidden="true">
      <defs>
       <radialGradient id="msbDisc" cx="42%" cy="34%" r="78%">
        <stop offset="0" stop-color="#fffef9"/><stop offset=".55" stop-color="#faf2df"/>
        <stop offset=".86" stop-color="#f1e2c6"/><stop offset="1" stop-color="#e7d3ae"/>
       </radialGradient>
       <radialGradient id="msbCore" cx="44%" cy="36%" r="75%">
        <stop offset="0" stop-color="#fffefb"/><stop offset=".7" stop-color="#fbf4e4"/>
        <stop offset="1" stop-color="#f0dfc0"/>
       </radialGradient>
       <linearGradient id="msbRing" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#9a6535"/><stop offset=".5" stop-color="#6e4423"/>
        <stop offset="1" stop-color="#8a5a2b"/>
       </linearGradient>
       <radialGradient id="msbBead" cx="35%" cy="30%" r="80%">
        <stop offset="0" stop-color="#e8c493"/><stop offset=".55" stop-color="#a9743f"/>
        <stop offset="1" stop-color="#5d3a1a"/>
       </radialGradient>
       <linearGradient id="msbTasselG" x1="0" x2="1">
        <stop offset="0" stop-color="#2e1a0a"/><stop offset=".34" stop-color="#6e4423"/>
        <stop offset=".55" stop-color="#9a6535"/><stop offset=".72" stop-color="#5d3a1a"/><stop offset="1" stop-color="#2a1708"/>
       </linearGradient>
       <filter id="msbSoft" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#6e4423" flood-opacity="0.28"/>
       </filter>
       <path id="msbRingPath" d="M180,50 A138,138 0 1 1 180,326 A138,138 0 1 1 180,50"/>
      </defs>
      <circle cx="180" cy="188" r="166" fill="url(#msbDisc)" filter="url(#msbSoft)"/>
      <circle cx="180" cy="188" r="166" fill="none" stroke="#fffdf6" stroke-width="7"/>
      <circle cx="180" cy="188" r="158" fill="none" stroke="#ead9ba" stroke-width="9"/>
      <circle class="msb31-arc" id="mArc" cx="180" cy="188" r="158" stroke="url(#msbRing)"
       stroke-dasharray="${(frac*C).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 180 188)"/>
      <circle cx="180" cy="30" r="6.5" fill="#8a5a2b" stroke="#fff8ec" stroke-width="2"/>
      <circle cx="180" cy="188" r="146" fill="none" stroke="rgba(176,137,104,.35)" stroke-width="1"/>
      ${items}
      <circle cx="180" cy="188" r="97" fill="url(#msbCore)" stroke="rgba(201,171,125,.4)"/>
      <ellipse cx="186" cy="503" rx="34" ry="7" fill="rgba(110,68,35,.20)"/>
      <path d="M133 352 Q154 381 178 387 M227 352 Q206 381 182 387" fill="none" stroke="#6e4423" stroke-width="1.8"/>
      <g class="msb32-beads">${beads}</g>
      <circle cx="180" cy="394" r="6" fill="none" stroke="#b8862f" stroke-width="3"/>
      <circle cx="180" cy="394" r="6" fill="none" stroke="rgba(255,232,180,.8)" stroke-width="1" stroke-dasharray="10 28" stroke-dashoffset="6"/>
      <path d="M171 400h18l3 9h-24Z" fill="url(#msbTasselG)"/>
      <path d="M168 409h24l1.5 6h-27Z" fill="#8a5a2b"/>
      <path d="M166.5 415h27l1 6h-29Z" fill="url(#msbTasselG)"/>
      <path d="M168 421h24l8.5 72q-20.5 9-41 0Z" fill="url(#msbTasselG)"/>
      <g class="msb32-threads" stroke-width="1.1" fill="none">${threads}</g>
     </svg>
     <span class="msb31-center msb32-center">
      <span class="msb31-countlabel">${esc(L("count"))}</span>
      <span class="msb31-num count-pop" id="mNum" data-len="${Math.min(6,String(count).length)}">${count}</span>
      <span class="msb32-orn" aria-hidden="true"><i></i><b>◆</b><i></i></span>
      <span class="msb31-of">${esc(L("ofWord"))} ${target}</span>
     </span>
    </button>
   </div>
   <div class="msb31-actions msb32-actions" dir="ltr">
    <div class="msb31-side">
     <button class="msb31-round" id="mReset" aria-label="${esc(L("resetLabel"))}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
       <path d="M19.5 9.5A8 8 0 1 0 20 14"/><path d="M3.2 12.8 5.4 16.6 9.4 14.4"/></svg></button>
     <span>${esc(L("resetLabel"))}</span>
    </div>
    <div class="msb31-side">
     <button class="msb31-round ${vib?"":"off"}" id="mVib" aria-label="${esc(L("vibration"))}" aria-pressed="${vib}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true">
       <rect x="11" y="5" width="6.5" height="14" rx="2.4"/>
       <path d="M6.2 9.4a4.2 4.2 0 0 0 0 5.2M3.8 7.6a7 7 0 0 0 0 8.8"/></svg></button>
     <span>${esc(L("vibration"))}</span>
    </div>
   </div>
   <button class="msb31-tasbih msb32-tasbih" id="mTasbih"><span>${esc(L("tasbih"))}</span><span class="msb33-beads" aria-hidden="true">${icon("misbaha")}</span></button>
   <div class="msb31-dots msb32-dots" dir="ltr">${phrases.map((p,i)=>
    `<button class="msb31-dot ${i===idx?"on":""}" data-i="${i}" aria-label="${esc(p)}"><i></i></button>`).join("")}</div>
  </div>`;
  v.querySelector("#mCount").onclick=countUp;
  v.querySelector("#mTasbih").onclick=countUp;
  v.querySelector("#mReset").onclick=()=>{count=0;persist();sync(false)};
  v.querySelector("#mSettings").onclick=openSettings;
  const vb=v.querySelector("#mVib");
  vb.onclick=()=>{vib=!vib;persist();vb.classList.toggle("off",!vib);
   vb.setAttribute("aria-pressed",vib);if(vib&&navigator.vibrate)navigator.vibrate(15)};
  v.querySelectorAll(".msb31-dot").forEach(b=>b.onclick=()=>{
   const p=phrases[+b.dataset.i];if(p!==phrase){phrase=p;count=0;persist();draw()}})};
 draw()}


/* ---------- downloads: select all, double-confirm every deletion ---------- */
async function viewDownloads(v){setTitle(L("downloads"));loading(v);
 try{await loadQuran();await loadReciters();const r=reciters[S.reciter];
 const draw=()=>{const list=[...dlList()].sort((a,b)=>a.ri-b.ri||a.s-b.s);/* v25: mushaf order inside each reciter */
  v.innerHTML=`<div class="card"><h3>${esc(r.name)}</h3>
   <div class="chiprow"><button class="btn" id="dlAll">⬇ ${L("downloadAll")} (114)</button>
   <button class="btn danger" id="dlDelReciter">${L("deleteAll")}</button></div>
   <div class="progress" id="dlProgWrap" hidden><i id="dlProg" style="width:0%"></i></div>
   <p class="muted" id="dlStatus"></p></div>
  <div class="sect">${L("downloads")} (${list.length})</div>
  ${list.length?`<div class="chiprow"><button class="chip" id="selAll">${L("selectAll")}</button>
   <button class="btn danger" id="delSel">${L("delete")}</button>
   <button class="btn danger" id="delAll">${L("deleteAll")}</button></div>`+
   list.map((d,i)=>`<div class="listitem"><input type="checkbox" class="chk dlchk" data-i="${i}"><span class="num">${d.s}</span>
    <span class="grow"><span class="t">${L("surah")} ${esc(quranMeta[d.s-1]?.name||d.s)}</span>
    <div class="s">${esc(reciters[d.ri]?.name||"")} · ${(d.size/1048576).toFixed(1)} MB</div></span>
    <button class="btn ghost" data-play="${i}">▶</button>
    <button class="btn danger" data-del="${i}">${L("delete")}</button></div>`).join("")
   :`<div class="empty">${L("downloads")}: 0</div>`}`;
  $("#dlAll").onclick=async()=>{const wrap=$("#dlProgWrap"),bar=$("#dlProg"),st=$("#dlStatus");
   wrap.hidden=false;let ok=0;
   for(let s=1;s<=114;s++){st.textContent=s+" / 114";
    try{if(!dlList().find(d=>d.ri===S.reciter&&d.s===s))await downloadSurah(S.reciter,s);ok++}catch(e){}
    bar.style.width=s/114*100+"%"}
   st.textContent=L("downloaded")+": "+ok+"/114";setTimeout(draw,1200)};
  $("#dlDelReciter").onclick=async()=>{const items=dlList().filter(d=>d.ri===S.reciter);
   if(items.length&&await confirmTwice(L("deleteAll"))){await deleteDownloads(items);draw()}};
  if(list.length){
   $("#selAll").onclick=()=>{const boxes=v.querySelectorAll(".dlchk");
    const all=[...boxes].every(b=>b.checked);boxes.forEach(b=>b.checked=!all)};
   $("#delSel").onclick=async()=>{const items=[...v.querySelectorAll(".dlchk:checked")].map(b=>list[+b.dataset.i]);
    if(items.length&&await confirmTwice(L("delete")+" ("+items.length+")")){await deleteDownloads(items);draw()}};
   $("#delAll").onclick=async()=>{if(await confirmTwice(L("deleteAll"))){await deleteDownloads(list);draw()}};
   v.querySelectorAll("[data-del]").forEach(b=>b.onclick=async()=>{
    if(await confirmTwice(L("delete"))){await deleteDownloads([list[+b.dataset.del]]);draw()}});
   v.querySelectorAll("[data-play]").forEach(b=>b.onclick=()=>{const d=list[+b.dataset.play];
    S.reciter=d.ri;save();playSurah(d.s)})}};
 draw()}catch(e){fail(v)}}

/* ---------- sources & settings ---------- */
function viewSources(v){setTitle(L("sources"));
 v.innerHTML=`<div class="card arabic" dir="rtl" style="font-size:17px">
 <h3>مصادر البرنامج</h3>
 <p>كل المصادر موثوقة وتابعة لأهل السنة والجماعة، وتم حذف أي إسرائيليات.</p>
 <p>• <b>المصحف:</b> مصحف المدينة طبعة مجمع الملك فهد لطباعة المصحف الشريف (604 صفحات، خطوط KFGQPC)، وهو المصحف الأساسي، ومواضع تظليل الآيات من بيانات quran-svg لمصحف المجمع. ويوجد خيار مصحف التجويد الملوّن: حروف ملوّنة حسب أحكام التجويد من بيانات AlQuran Cloud (إصدار quran-tajweed المبني على بيانات cpfair/quran-tajweed برواية حفص فوق نص تنزيل العثماني)، وقد فُحصت آياته الـ6236 كلها حرفًا حرفًا مقابل النص العثماني في البرنامج فكانت مطابقة بلا أي اختلاف في الحروف.</p>
 <p>• <b>النص القرآني:</b> الرسم العثماني (تنزيل) عبر AlQuran Cloud.</p>
 <p>• <b>التفسير:</b> التفسير الميسر — مجمع الملك فهد فقط.</p>
 <p>• <b>الحديث:</b> الكتب الستة وموطأ مالك، وكل حديث مصدره مكتوب ودرجته (الألباني غالبًا في السنن، وسليم الهلالي في الموطأ) نقلًا عن طبعات المكتبة الشاملة المحققة.</p>
 <p>• <b>الأذكار:</b> حصن المسلم لسعيد بن علي بن وهف القحطاني، وأذكار الصباح والمساء منفصلة بفضلها ومصدرها. واستماع الأذكار تسجيلات حصن المسلم بصوت الشيخ حمد الدريهم من موقع hisnmuslim.com، وربط كل ذكر بملفه الصوتي بمطابقة النصوص مع بيانات rn0x/Adhkar-json.</p>
 <p>• <b>أسماء الله الحسنى:</b> شرح أسماء الله الحسنى في ضوء الكتاب والسنة للدكتور سعيد بن علي بن وهف القحطاني (المبحث الخامس عشر)، نقلًا عن قاعدة بيانات rn0x/Names_Of_Allah_Json المفتوحة، مع أدلة القرآن والسنة ومصدر كل اسم وصفحته.</p>
 <p>• <b>القصص:</b> من القرآن الكريم والسنة الصحيحة فقط.</p>
 <p>• <b>القراء:</b> 67 قارئًا من mp3quran.net، وسلمان عبيد المطيري من archive.org.</p>
 <p>• <b>مزامنة الآيات:</b> توقيتات بداية كل آية من واجهة mp3quran.net البرمجية (API v4 — ayah-timings) لكل قارئ وسورة، وتُحفظ على الجهاز بعد أول جلب لتعمل دون اتصال. عند غياب التوقيت يُستخدم تقدير بحروف الآية المنطوقة، ولا يُعرض تظليل تخميني لسلمان المطيري لعدم وجود توقيتات موثقة له.</p>
 <p>• <b>المؤذنون:</b> أحمد النفيس، ومشاري راشد العفاسي، ومنصور الزهراني، وحافظ مصطفى أوزجان من مكتبة AlAdhan.com، وعلي أحمد ملا، وأحمد عبد الله بصنوي، وعصام علي خان من تسجيلات الحرمين.</p>
 <p>• <b>البث المباشر:</b> قناتا القرآن والسنة الرسميتان من هيئة الإذاعة والتلفزيون السعودية.</p>
 <p>• <b>البلاد والمحافظات:</b> قاعدة countries-states-cities (250 بلدًا و5323 محافظة/ولاية) مع المنطقة الزمنية لكل منها.</p>
 <p>• <b>ترجمات المعاني:</b> 12 ترجمة موثقة بأسماء مترجميها داخل قسم الترجمة.</p></div>`}
function viewSettings(v){setTitle(L("settings"));
 v.innerHTML=`
 <div class="sect">${L("interface")}</div>
 <button class="listitem" id="sTheme"><span class="num">◐</span><span class="grow">
  <span class="t">${L("chooseTheme")}</span><div class="s">${esc(THEMES[S.theme]?.name||"")}</div></span>‹</button>
 <div class="card"><h3>${L("language")}</h3><select class="search" id="sLang">
  ${LANGS.map(([c,n])=>`<option value="${c}" ${c===S.lang?"selected":""}>${esc(n)}</option>`).join("")}</select></div>
 <div class="sect">${L("prayer")}</div>
 <button class="listitem" id="sLoc"><span class="num">📍</span><span class="grow">
  <span class="t">${L("country")} / ${L("state")}</span><div class="s">${esc(S.loc.country)} — ${esc(S.loc.state)}</div></span>‹</button>
 <button class="listitem" id="sPrayer"><span class="num">🕌</span><span class="grow">
  <span class="t">${L("muezzin")} / ${L("adhanSound")}</span></span>‹</button>
 <label class="listitem"><span class="num">⏰</span><span class="grow">
  <span class="t">${L("preReminder")}</span></span>
  <input type="checkbox" class="chk" id="sPreToggle" ${S.preReminder?"checked":""}></label>
 <div class="sect">${L("quran")}</div>
 <button class="listitem" id="sReciter"><span class="num">🎙</span><span class="grow">
  <span class="t">${L("chooseReciter")}</span></span>‹</button>
 <button class="listitem" id="sDownloads"><span class="num">⬇</span><span class="grow">
  <span class="t">${L("downloads")}</span></span>‹</button>
 <button class="listitem" id="sSources"><span class="num">📚</span><span class="grow">
  <span class="t">${L("sources")}</span></span>‹</button>
 <div class="card"><h3>${L("about")}</h3><p class="muted">Islam — نسخة الويب. مصحف الملك فهد، تلاوة 67 قارئًا، أذكار، مواقيت صلاة، حديث بمصدره ودرجته، تفسير الميسر، بث مباشر لمكة والمدينة. كل المصادر من أهل السنة والجماعة وبدون إسرائيليات.</p></div>`;
 $("#sTheme").onclick=()=>go("themes");$("#sLoc").onclick=()=>go("location");
 $("#sPrayer").onclick=()=>go("prayer");$("#sPreToggle").onchange=e=>{S.preReminder=e.target.checked;save();
  if(e.target.checked)askNotificationPermission()};$("#sReciter").onclick=()=>go("reciters");
 $("#sDownloads").onclick=()=>go("downloads");$("#sSources").onclick=()=>go("sources");
 $("#sLang").onchange=e=>{S.lang=e.target.value;save();applyLang();render()}}
function applyLang(){const l=LANGS.find(x=>x[0]===S.lang)||LANGS[0];
 document.documentElement.lang=S.lang;document.dir=l[2]}

/* ---------- live v25: merge of references 3 + 9 + 10 ----------
   (3) live home: Makkah/Madinah cards, shine titles, staggered entrance.
   (9) split view: both streams play together (two video/HLS elements),
       central liquid-glass swap button swaps their places, a focus button
       enlarges one; sound comes from ONE selected channel only (the other
       is muted) so the two audios never mix, with a visible sound chip
       per pane and one-tap audio switching.
   (10) audio-only: waveform card + listen controls; the non-audio stream
       is stopped and the audio channel drops to its lowest (or true
       audio-only, when the stream offers one) track while video is hidden.
       Honest limit: if the official stream has no separate audio track,
       the browser may still download low-quality video — stated in the UI. */
const LIVE={makkah:{url:"https://cdn-globecast.akamaized.net/live/eds/saudi_quran/hls_roku/index.m3u8",yt:"https://www.youtube.com/watch?v=IsJTAdC3-Jw",ytChan:"UCos52azQNBgW63_9uDJoPDA",sub:"haramMakkah"},
 madinah:{url:"https://cdn-globecast.akamaized.net/live/eds/saudi_sunnah/hls_roku/index.m3u8",yt:"https://www.youtube.com/watch?v=lsOqkXH9reI",ytChan:"UCROKYPep-UuODNwyipe6JMw",sub:"haramMadinah"}};
/* official YouTube embed: live_stream?channel= stays valid across restarts;
   verified 2027-01-02 both channels live with 144..1080p renditions. */
const ytEmbed=chan=>"https://www.youtube.com/embed/live_stream?channel="+LIVE[chan].ytChan+
 "&enablejsapi=1&autoplay=1&playsinline=1&rel=0";
const YT_QUALITY={1080:"hd1080",720:"hd720",480:"large",360:"medium",240:"small",144:"tiny"};
let liveState={chan:"makkah",audioChan:"makkah",order:["makkah","madinah"],focus:null,
 hls:{},quality:store.get("liveQuality",-1),source:store.get("liveSource","hls"),
 ytChan:store.get("liveYtChan","makkah"),ytPlayer:null,
 sleep:0,sleepTimer:null,audioOnly:false,started:false,mutedAll:false};
const liveSvg=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const LIVE_I={
 play:'<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
 pause:'<path d="M8.5 5v14M15.5 5v14" stroke-width="2.6"/>',
 vol:'<path d="M4 10v4h3.5L12 18V6l-4.5 4H4z"/><path d="M15.5 9.5a4 4 0 0 1 0 5M18 7a7.5 7.5 0 0 1 0 10"/>',
 volOff:'<path d="M4 10v4h3.5L12 18V6l-4.5 4H4z"/><path d="m16 9.5 5 5m0-5-5 5"/>',
 swap:'<path d="M8 4v13m0 0-3.5-3.5M8 17l3.5-3.5M16 20V7m0 0 3.5 3.5M16 7l-3.5 3.5"/>',
 focus:'<path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4"/>',
 gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M19.4 4.6l-2.1 2.1M6.7 17.3l-2.1 2.1"/>',
 moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
 full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
 phones:'<path d="M4 15v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4.5" height="7" rx="2"/><rect x="16.5" y="14" width="4.5" height="7" rx="2"/>'};
function stopLiveChan(chan,clearVideo=true){
 const h=liveState.hls[chan];
 if(h){try{h.destroy()}catch(e){}delete liveState.hls[chan]}
 if(clearVideo){const video=document.getElementById("liveVideo-"+chan);
  if(video){try{video.pause()}catch(e){}video.removeAttribute("src");try{video.load()}catch(e){}}}}
function stopLive(clearVideo=true){
 clearTimeout(liveState.sleepTimer);liveState.sleepTimer=null;liveState.sleep=0;
 const ytf=document.getElementById("liveYtFrame");
 if(ytf)ytf.removeAttribute("src");
 if(liveState.ytPlayer){try{liveState.ytPlayer.destroy()}catch(e){}liveState.ytPlayer=null}
 for(const chan of["makkah","madinah"])stopLiveChan(chan,clearVideo);
 liveState.started=false;liveState.focus=null;
 try{if("mediaSession" in navigator)navigator.mediaSession.playbackState="none"}catch(e){}}
function viewLive(v){stopLive();setTitle(L("live"));const np=nextPrayer();
 const cd=s=>{s=Math.max(0,s);const p=n=>String(n).padStart(2,"0");
  return p(Math.floor(s/3600))+":"+p(Math.floor(s%3600/60))+":"+p(s%60)};
 const wave=Array.from({length:36},(_,i)=>
  `<i style="--i:${i};--h:${18+Math.round(62*Math.abs(Math.sin(i*1.7))*Math.abs(Math.cos(i*.6)))}%"></i>`).join("");
 const pane=chan=>`
  <section class="live-pane live-pane-${chan}" data-pane="${chan}">
   <video id="liveVideo-${chan}" playsinline></video><div class="live-shade"></div>
   <div class="livebadge"><span class="live-dot"></span>LIVE · ${L("liveNow")}</div>
   <button class="live-chip live-audio-chip" data-audio="${chan}" aria-label="${L("switchAudio")}: ${L(chan)}"></button>
   <button class="live-chip live-focus-btn" data-focus="${chan}" aria-label="${L("focusChan")}: ${L(chan)}">${liveSvg(LIVE_I.focus)}</button>
   <div class="live-pane-name"><h3 class="live-shine">${L(chan)}</h3>
    <p>${L(LIVE[chan].sub)} · ${L("liveNow")}</p></div>
  </section>`;
 const card=chan=>`
  <button class="live-card live-card-${chan}" data-card="${chan}" style="--i:${chan==="makkah"?0:1}">
   <span class="live-card-art">${MOSQUE_SVG}</span>
   <span class="live-card-txt"><b class="live-shine-light">${L(chan)}</b>
    <small>${L(LIVE[chan].sub)}</small></span>
   <span class="live-card-live">● ${L("liveNow")}</span>
   <span class="live-card-sound" data-card-sound="${chan}"></span>
  </button>`;
 v.innerHTML=`
 <div class="live-head" style="--i:0"><h2 class="live-shine">${L("live")}</h2>
  <div class="live-orn"><i></i><b>◆</b><i></i></div><p>${L("liveSub")}</p></div>
 <div class="live-countbar" style="--i:1">
  <div class="live-count-txt"><small>${L("nextPrayer")}</small>
   <b id="livePrayerName">${L(PRAYERS[np.idx])} · ${fmtTime(np.mins)}</b></div>
  <div class="live-count-num" dir="ltr"><div id="liveCount">${cd(np.remain)}</div>
   <div class="live-count-lbl"><span>${L("hour")}</span><span>${L("minute")}</span><span>${L("second")}</span></div></div>
  <span class="live-count-moon">${liveSvg(LIVE_I.moon)}</span></div>
 <div class="live-src" role="tablist" aria-label="${L("live")}">
  <button role="tab" data-src="youtube" id="srcYt">${L("srcYoutube")}</button>
  <button role="tab" data-src="hls" id="srcHls">${L("srcHls")}</button>
 </div>
 <p class="live-src-note">${L("srcNote")}</p>
 <div class="live-yt" id="liveYt" hidden>
  <div class="live-yt-frame"><iframe id="liveYtFrame" title="${L("live")}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
  <div class="live-yt-chans">
   <button data-ytchan="makkah">${L("makkah")}</button>
   <button data-ytchan="madinah">${L("madinah")}</button>
  </div>
  <p class="live-yt-note">${L("ytQualityNote")}</p>
 </div>
 <div class="live-split" id="liveSplit" style="--i:2">
  ${pane("makkah")}${pane("madinah")}
  <button class="live-swap" id="liveSwap" aria-label="${L("swapView")}" title="${L("swapView")}">${liveSvg(LIVE_I.swap)}</button>
  <button class="live-bigplay" id="liveBigPlay" aria-label="${L("play")} · ${L("splitBoth")}"><span>${liveSvg(LIVE_I.play)}</span></button>
 </div>
 <p class="live-split-note" id="liveAudioNote"></p>
 <div class="live-audio-card" id="liveAudioCard" style="--i:3">
  <div class="live-audio-top"><span class="live-audio-ic">${liveSvg(LIVE_I.phones)}</span>
   <div class="grow"><h3>${L("audioOnly")}</h3><p>${L("audioOnlyDesc")}</p></div>
   <span class="live-saver-pill">${L("dataSaver")}</span></div>
  <div class="live-wave" id="liveWave" aria-hidden="true">${wave}</div>
  <div class="live-audio-chan" id="liveAudioChan"></div>
  <div class="live-audio-ctrl">
   <button class="live-glass-btn" id="lcSwitchAudio" aria-label="${L("switchAudio")}">${liveSvg(LIVE_I.swap)}<small>${L("switchAudio")}</small></button>
   <button class="live-audio-play" id="lcAudioPlay" aria-label="${L("play")}">${liveSvg(LIVE_I.play)}</button>
   <button class="live-glass-btn" id="lcMute2" aria-label="${L("mute")}">${liveSvg(LIVE_I.vol)}<small>${L("mute")}</small></button>
  </div>
  <button class="live-screenoff" id="lcAudioToggle" role="switch" aria-checked="false">
   <span class="live-switch"><i></i></span>
   <span class="grow"><b>${L("screenOffListen")}</b><small>${L("audioOnlyNote")}</small></span>
   <span class="live-screenoff-moon">${liveSvg(LIVE_I.moon)}</span></button>
 </div>
 <div class="live-cards" style="--i:4">${card("makkah")}${card("madinah")}</div>
 <div class="ctrlrow live-ctrls" style="--i:5">
  <button class="ctrl" id="lcPlay">${liveSvg(LIVE_I.play)}<small>${L("play")}</small></button>
  <button class="ctrl" id="lcMute">${liveSvg(LIVE_I.vol)}<small>${L("mute")}</small></button>
  <button class="ctrl" id="lcAudio">${liveSvg(LIVE_I.phones)}<small>${L("audioOnly")}</small></button>
  <button class="ctrl" id="lcQuality">${liveSvg(LIVE_I.gear)}<small>${L("quality")}</small></button>
  <button class="ctrl" id="lcSleep">${liveSvg(LIVE_I.moon)}<small>${L("sleep")}</small></button>
  <button class="ctrl" id="lcFull">${liveSvg(LIVE_I.full)}<small>${L("fullscreen")}</small></button>
 </div>
 <div class="card live-qcard" style="--i:6"><h3>${L("quality")}</h3><p class="muted" id="liveQNote"></p>
  <div class="chiprow"><button class="btn ghost" id="lcRetry">${L("retry")}</button>
  <a class="btn gold" id="lcYt" target="_blank" rel="noopener" style="text-decoration:none">${L("watchYoutube")}</a></div></div>`;
 const videos={makkah:$("#liveVideo-makkah"),madinah:$("#liveVideo-madinah")};
 const other=c=>c==="makkah"?"madinah":"makkah";
 const applyQualityFor=chan=>{const h=liveState.hls[chan];
  if(!h||!h.levels||!h.levels.length)return;const lv=h.levels;
  if(liveState.audioOnly&&chan===liveState.audioChan){
   /* true audio-only rendition when the stream offers one, else lowest */
   let idx=lv.findIndex(l=>!l.height);
   if(idx<0){idx=0;lv.forEach((l,i)=>{if((l.height||1e9)<(lv[idx].height||1e9))idx=i})}
   h.currentLevel=idx;return}
  if(liveState.quality!==360&&liveState.quality!==240){h.currentLevel=-1;return}
  let best=-1;lv.forEach((l,i)=>{const p=l.height>=360?360:240;
   if(p===liveState.quality)best=i});
  if(best>=0)h.currentLevel=best};
 const applyQuality=()=>{applyQualityFor("makkah");applyQualityFor("madinah")};
 liveState.applyQuality=applyQuality;
 const playing=()=>liveState.started&&!videos[liveState.audioChan].paused;
 const syncUI=()=>{if(!v.isConnected)return;
  for(const chan of["makkah","madinah"]){
   const on=chan===liveState.audioChan&&!liveState.mutedAll;
   const chip=v.querySelector(`[data-audio="${chan}"]`);
   chip.classList.toggle("on",on);
   chip.innerHTML=liveSvg(on?LIVE_I.vol:LIVE_I.volOff)+
    `<span>${on?L("soundOn"):L("mute")}</span>`;
   const cs=v.querySelector(`[data-card-sound="${chan}"]`);
   cs.classList.toggle("on",on);cs.innerHTML=liveSvg(on?LIVE_I.vol:LIVE_I.volOff);
   v.querySelector(`[data-pane="${chan}"]`).style.order=liveState.order.indexOf(chan);
   v.querySelector(`[data-pane="${chan}"]`).classList.toggle("focused",liveState.focus===chan);
   v.querySelector(`[data-pane="${chan}"]`).classList.toggle("dimmed",!!liveState.focus&&liveState.focus!==chan)}
  $("#liveSplit").classList.toggle("has-focus",!!liveState.focus);
  $("#liveSplit").classList.toggle("audio-only",liveState.audioOnly);
  $("#liveAudioNote").textContent=L("splitBoth")+" — "+L("audioFrom")+" "+L(liveState.audioChan);
  $("#liveAudioChan").textContent=L("audioFrom")+" "+L(liveState.audioChan)+
   " · "+L(LIVE[liveState.audioChan].sub);
  $("#lcYt").href=LIVE[liveState.audioChan].yt;
  $("#liveQNote").textContent=L("quality")+": "+
   (liveState.quality<0?L("auto"):liveState.quality+"p")+" — "+
   (liveState.source==="youtube"?L("srcYoutube")+" · "+L("ytQualityNote")
    :"360p / 240p · "+L("highestQuality"));
  const isPlaying=playing();
  $("#lcPlay").innerHTML=liveSvg(isPlaying?LIVE_I.pause:LIVE_I.play)+
   `<small>${isPlaying?L("pause"):L("play")}</small>`;
  $("#lcAudioPlay").innerHTML=liveSvg(isPlaying?LIVE_I.pause:LIVE_I.play);
  $("#lcAudioPlay").setAttribute("aria-label",isPlaying?L("pause"):L("play"));
  $("#liveWave").classList.toggle("playing",isPlaying);
  $("#liveAudioCard").classList.toggle("on",liveState.audioOnly);
  $("#lcAudioToggle").setAttribute("aria-checked",String(liveState.audioOnly));
  $("#lcAudio").classList.toggle("on",liveState.audioOnly);
  $("#lcMute").classList.toggle("on",liveState.mutedAll);
  $("#lcMute").innerHTML=liveSvg(liveState.mutedAll?LIVE_I.volOff:LIVE_I.vol)+
   `<small>${L("mute")}</small>`;
  $("#lcMute2").classList.toggle("on",liveState.mutedAll);
  $("#lcMute2").innerHTML=liveSvg(liveState.mutedAll?LIVE_I.volOff:LIVE_I.vol)+
   `<small>${L("mute")}</small>`};
 const applyAudio=()=>{liveState.chan=liveState.audioChan;
  for(const chan of["makkah","madinah"])
   videos[chan].muted=liveState.mutedAll||chan!==liveState.audioChan;
  try{if("mediaSession" in navigator){
   navigator.mediaSession.metadata=new MediaMetadata(
    {title:L(liveState.audioChan),artist:L("live")+" · "+L(LIVE[liveState.audioChan].sub)});
   navigator.mediaSession.playbackState=playing()?"playing":"paused"}}catch(e){}
  syncUI()};
 const startChan=chan=>{stopLiveChan(chan);const video=videos[chan],url=LIVE[chan].url;
  video.muted=liveState.mutedAll||chan!==liveState.audioChan;
  if(window.Hls&&Hls.isSupported()){
   const h=new Hls({capLevelToPlayerSize:false});liveState.hls[chan]=h;
   h.loadSource(url);h.attachMedia(video);
   h.on(Hls.Events.MANIFEST_PARSED,()=>{applyQualityFor(chan);
    if(liveState.started)video.play().catch(()=>{})});
   h.on(Hls.Events.ERROR,(e,d)=>{if(d.fatal)toast(L("error"))})}
  else if(video.canPlayType("application/vnd.apple.mpegurl")){
   video.src=url;if(liveState.started)video.play().catch(()=>{})}
  else toast(L("error"))};
 const startAll=()=>{liveState.started=true;
  $("#liveBigPlay").hidden=true;
  startChan(liveState.audioChan);
  if(!liveState.audioOnly)startChan(other(liveState.audioChan));
  applyAudio()};
 const togglePlay=()=>{if(!liveState.started){startAll();return}
  if(playing()){videos.makkah.pause();videos.madinah.pause()}
  else{videos[liveState.audioChan].play().catch(()=>{});
   if(!liveState.audioOnly)videos[other(liveState.audioChan)].play().catch(()=>{})}
  setTimeout(syncUI,60)};
 const setAudioChan=chan=>{if(chan===liveState.audioChan){applyAudio();return}
  const prev=liveState.audioChan;liveState.audioChan=chan;
  if(liveState.started&&liveState.audioOnly){stopLiveChan(prev);startChan(chan)}
  applyAudio();applyQuality()};
 const setAudioOnly=on=>{liveState.audioOnly=on;
  if(liveState.started){
   if(on)stopLiveChan(other(liveState.audioChan));
   else startChan(other(liveState.audioChan))}
  applyQuality();applyAudio()};
 /* ---- source switch: official YouTube (one channel, up to 1080p) vs
    HLS split view (both channels, up to 360p) ---- */
 const applyYtQuality=()=>{const pl=liveState.ytPlayer;
  if(!pl||!pl.setPlaybackQuality)return;
  try{pl.setPlaybackQuality(liveState.quality<0?"default":
   (YT_QUALITY[liveState.quality]||"default"))}catch(e){}};
 const initYtPlayer=()=>{const frame=$("#liveYtFrame");
  if(!frame||!frame.getAttribute("src"))return;
  const create=()=>{if(!frame.isConnected||liveState.source!=="youtube")return;
   if(liveState.ytPlayer){try{liveState.ytPlayer.destroy()}catch(e){}liveState.ytPlayer=null}
   try{liveState.ytPlayer=new YT.Player(frame,{events:{
    onReady:()=>{applyYtQuality();setTimeout(applyYtQuality,1500);setTimeout(applyYtQuality,3500)},
    onStateChange:e=>{if(e.data===1)applyYtQuality()}}})}catch(e){}};
  if(window.YT&&YT.Player)create();
  else{const prev=window.onYouTubeIframeAPIReady;
   window.onYouTubeIframeAPIReady=()=>{if(prev)prev();create()};
   if(!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')){
    const sc=document.createElement("script");
    sc.src="https://www.youtube.com/iframe_api";document.head.appendChild(sc)}}};
 const loadYt=()=>{const frame=$("#liveYtFrame");if(!frame)return;
  frame.src=ytEmbed(liveState.ytChan);initYtPlayer()};
 const setSource=(src,announce=true)=>{liveState.source=src;
  store.set("liveSource",src);
  const yt=src==="youtube";
  v.classList.toggle("live-yt-mode",yt);
  $("#liveYt").hidden=!yt;
  $("#liveSplit").hidden=yt;$("#liveAudioNote").hidden=yt;
  $("#liveAudioCard").hidden=yt;
  v.querySelector(".live-cards").hidden=yt;
  $("#srcYt").classList.toggle("on",yt);$("#srcHls").classList.toggle("on",!yt);
  $("#srcYt").setAttribute("aria-selected",String(yt));
  $("#srcHls").setAttribute("aria-selected",String(!yt));
  v.querySelectorAll("[data-ytchan]").forEach(b=>
   b.classList.toggle("on",b.dataset.ytchan===liveState.ytChan));
  if(yt){for(const chan of["makkah","madinah"])stopLiveChan(chan);
   liveState.started=false;$("#liveBigPlay").hidden=false;loadYt()}
  else{const frame=$("#liveYtFrame");if(frame)frame.removeAttribute("src");
   if(liveState.ytPlayer){try{liveState.ytPlayer.destroy()}catch(e){}
    liveState.ytPlayer=null}}
  if(announce)toast(yt?L("srcYoutube"):L("srcHls"));
  syncUI()};
 v.querySelectorAll("[data-src]").forEach(b=>b.onclick=()=>setSource(b.dataset.src));
 v.querySelectorAll("[data-ytchan]").forEach(b=>b.onclick=()=>{
  liveState.ytChan=b.dataset.ytchan;store.set("liveYtChan",liveState.ytChan);
  v.querySelectorAll("[data-ytchan]").forEach(x=>
   x.classList.toggle("on",x.dataset.ytchan===liveState.ytChan));
  loadYt();toast(L(liveState.ytChan))});
 $("#liveBigPlay").onclick=startAll;
 $("#lcPlay").onclick=togglePlay;$("#lcAudioPlay").onclick=togglePlay;
 $("#lcRetry").onclick=startAll;
 $("#liveSwap").onclick=e=>{liveState.order=[...liveState.order].reverse();
  e.currentTarget.classList.toggle("flipped");syncUI();toast(L("swapView"))};
 v.querySelectorAll("[data-audio]").forEach(b=>b.onclick=()=>setAudioChan(b.dataset.audio));
 $("#lcSwitchAudio").onclick=()=>setAudioChan(other(liveState.audioChan));
 v.querySelectorAll("[data-focus]").forEach(b=>b.onclick=()=>{
  const chan=b.dataset.focus;
  liveState.focus=liveState.focus===chan?null:chan;
  if(liveState.focus)setAudioChan(chan);else syncUI();
  toast(liveState.focus?L("focusChan")+": "+L(chan):L("showBoth"))});
 v.querySelectorAll("[data-card]").forEach(b=>b.onclick=()=>{
  const chan=b.dataset.card;liveState.focus=chan;setAudioChan(chan);
  if(!liveState.started)startAll();else syncUI();
  $("#liveSplit").scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"center"})});
 const toggleMute=()=>{liveState.mutedAll=!liveState.mutedAll;applyAudio()};
 $("#lcMute").onclick=toggleMute;$("#lcMute2").onclick=toggleMute;
 $("#lcAudio").onclick=()=>setAudioOnly(!liveState.audioOnly);
 $("#lcAudioToggle").onclick=()=>setAudioOnly(!liveState.audioOnly);
 $("#lcFull").onclick=()=>{const target=liveState.source==="youtube"
   ?$("#liveYtFrame"):liveState.focus
   ?v.querySelector(`[data-pane="${liveState.focus}"]`):$("#liveSplit");
  if(target.requestFullscreen)target.requestFullscreen().catch(()=>{});
  else if(videos[liveState.audioChan].webkitEnterFullscreen)
   videos[liveState.audioChan].webkitEnterFullscreen()};
 $("#lcSleep").onclick=()=>{modal(`<h3>${L("sleep")}</h3>
  ${[0,15,30,60].map(m=>`<button class="qrow" data-m="${m}"><span class="grow">${m?m+" "+L("minute"):L("stop")}</span>${liveState.sleep===m?"✓":""}</button>`).join("")}`);
  $("#modalCard").querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{closeModal();
   liveState.sleep=+b.dataset.m;clearTimeout(liveState.sleepTimer);
   if(liveState.sleep)liveState.sleepTimer=setTimeout(()=>{
    videos.makkah.pause();videos.madinah.pause();toast(L("sleep"));syncUI()},
    liveState.sleep*60000);
   toast(liveState.sleep?liveState.sleep+" "+L("minute"):L("stop"))})};
 $("#lcQuality").onclick=()=>{const yt=liveState.source==="youtube";
  const rows=[[-1,L("auto")+" ("+L("recommended")+")"],[1080,"1080p"],[720,"720p"],
   [480,"480p"],[360,"360p"],[240,"240p"],[144,"144p"]];
  const ok=q=>yt||q<0||q===360||q===240;
  modal(`<h3>${L("quality")}</h3>
   <p class="muted">${yt?L("srcYoutube")+" · "+L("ytQualityNote")
    :L("srcHls")+" · "+L("highestQuality")}</p>
   ${rows.map(([q,label])=>`<button class="qrow" data-q="${q}" ${ok(q)?"":"disabled"}>
    <span class="grow">${label}${ok(q)?"":
     `<div class="muted" style="font-size:12px">${L("notInHls")}</div>`}</span>
    ${liveState.quality===q?"✓":""}</button>`).join("")}
   ${yt?"":`<button class="btn gold" id="qSwitchYt" style="width:100%;margin-top:10px">${L("switchToYt")}</button>`}`);
  $("#modalCard").querySelectorAll("[data-q]:not(:disabled)").forEach(b=>b.onclick=()=>{
   liveState.quality=+b.dataset.q;store.set("liveQuality",liveState.quality);
   closeModal();
   if(liveState.source==="youtube")applyYtQuality();else applyQuality();
   syncUI();
   toast(L("quality")+": "+(liveState.quality<0?L("auto"):liveState.quality+"p"))});
  const sw=$("#qSwitchYt");
  if(sw)sw.onclick=()=>{closeModal();setSource("youtube")}};
 for(const chan of["makkah","madinah"])
  for(const ev of["play","pause","playing"])videos[chan].addEventListener(ev,syncUI);
 try{if("mediaSession" in navigator){
  navigator.mediaSession.setActionHandler("play",()=>{if(!playing())togglePlay()});
  navigator.mediaSession.setActionHandler("pause",()=>{if(playing())togglePlay()})}}catch(e){}
 setSource(liveState.source,false);
 every(1000,()=>{const n=nextPrayer();const c=$("#liveCount");
  if(c){flowNum(c,cd(n.remain));
   const pn=$("#livePrayerName");
   if(pn)pn.textContent=L(PRAYERS[n.idx])+" · "+fmtTime(n.mins)}
  checkAdhan(n)})}


/* ---------- v28 sidebar drawer: reference 1 Sand Bronze Elegant ----------
   Drawer from the right (inline-start), mihrab arch header with geometric
   star medallion, calligraphy title, bronze icons, sand active capsule,
   dua footer; bezier slide cubic-bezier(.22,1,.36,1). */
const DRAWER_DUAS=[
 ["﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾","طه ١١٤"],
 ["﴿رَبِّ اشْرَحْ لِي صَدْرِي﴾","طه ٢٥"],
 ["﴿رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً﴾","البقرة ٢٠١"]];
let drawerDua=0;
const drawerWrap=el("div");drawerWrap.id="drawerWrap";drawerWrap.hidden=true;
drawerWrap.innerHTML=`<div class="drawer-dim" id="drawerDim"></div>
 <aside class="drawer" id="drawer" aria-label="${L("home")}">
  <div class="drawer-head">
   <svg class="drawer-star" viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.4">
    <rect x="14" y="14" width="36" height="36"/><rect x="14" y="14" width="36" height="36" transform="rotate(45 32 32)"/>
    <circle cx="32" cy="32" r="10"/><circle cx="32" cy="32" r="3.2"/></g></svg>
   <div class="drawer-title">إسلام</div>
   <div class="drawer-sub" id="drawerSub"></div>
   <div class="drawer-orn" aria-hidden="true"><i></i><b>◆</b><i></i></div>
  </div>
  <nav class="drawer-nav" id="drawerNav"></nav>
  <div class="drawer-foot">
   <button class="drawer-arrow" id="duaPrev" aria-label="${L("prev")}">›</button>
   <div class="drawer-dua">${icon("moon")}<span id="drawerDua"></span></div>
   <button class="drawer-arrow" id="duaNext" aria-label="${L("next")}">‹</button>
  </div>
 </aside>`;
document.body.appendChild(drawerWrap);
function renderDrawer(){
 const cur=stack[stack.length-1].view;
 $("#drawerSub").textContent=L("drawerSub");
 $("#drawerNav").innerHTML=[["home"],...SECTIONS].map(([v])=>
  `<button class="drawer-item ${cur===v?"on":""}" data-v="${v}">${icon(v)}<span>${L(v)}</span>${v==="live"?'<i class="drawer-live"></i>':""}</button>`).join("");
 $("#drawerNav").querySelectorAll("button").forEach(b=>b.onclick=()=>{
  closeDrawer();const v=b.dataset.v;
  if(v==="home"){stack=[{view:"home"}];history.pushState({},"");render()}else go(v)});
 const d=DRAWER_DUAS[drawerDua];
 $("#drawerDua").innerHTML=esc(d[0])+" <small>"+esc(d[1])+"</small>";
}
function openDrawer(){renderDrawer();drawerWrap.hidden=false;
 requestAnimationFrame(()=>requestAnimationFrame(()=>drawerWrap.classList.add("open")))}
function closeDrawer(){drawerWrap.classList.remove("open");
 setTimeout(()=>{if(!drawerWrap.classList.contains("open"))drawerWrap.hidden=true},380)}
$("#drawerDim").onclick=closeDrawer;
$("#duaPrev").onclick=()=>{drawerDua=(drawerDua+DRAWER_DUAS.length-1)%DRAWER_DUAS.length;renderDrawer()};
$("#duaNext").onclick=()=>{drawerDua=(drawerDua+1)%DRAWER_DUAS.length;renderDrawer()};
drawerBtn.onclick=openDrawer;
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!drawerWrap.hidden)closeDrawer()});

/* ---------- router / init ---------- */
const VIEWS={home:viewHome,themes:viewThemes,quran:viewQuran,reciters:viewReciters,mushaf:viewMushaf,
 mushafIndex:viewMushafIndex,prayer:viewPrayer,location:viewLocation,locationState:viewLocationState,
 adhkar:viewAdhkar,adhkarPager:viewAdhkarPager,adhkarChapters:viewAdhkarChapters,hadith:viewHadith,names:viewNames,nameDetail:viewNameDetail,
 hadithBook:viewHadithBook,tafsir:viewTafsir,tafsirSurah:viewTafsirSurah,translation:viewTranslation,
 translationSurah:viewTranslationSurah,stories:viewStories,misbaha:viewMisbaha,downloads:viewDownloads,
 sources:viewSources,settings:viewSettings,live:viewLive};
function render(){clearTimers();stopAdhkarAudio();const cur=stack[stack.length-1];
 if(cur.view!=="live")stopLive();
 if(cur.view!=="mushaf")mushafState.open=false;
 document.body.classList.toggle("home",cur.view==="home");
 const fn=$("#floatNav");if(fn)fn.hidden=cur.view==="home"||cur.view==="mushaf";
 const v=$("#view");v.innerHTML="";window.scrollTo(0,0);
 v.classList.remove("view-in");void v.offsetWidth;v.classList.add("view-in");
 (VIEWS[cur.view]||viewHome)(v,cur.params||{});
 renderDock();renderPlayer()}
(async()=>{applyLang();try{await loadThemes()}catch(e){}
 history.replaceState({i:1},"");render();
 setInterval(()=>{const n=nextPrayer();checkAdhan(n);checkPreReminder(n)},1000)})();
