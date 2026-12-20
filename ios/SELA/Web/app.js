import {requestJSON,copyText} from './api-client.js';
// BEGIN SELA RELEASE
const SELA_RELEASE={"version":"1.10.0","release":"sela-1.10.0-daily-study-card"};
// END SELA RELEASE
const BOOK_NAMES_RO={"Genesis": "Geneza", "Exodus": "Exodul", "Leviticus": "Leviticul", "Numbers": "Numeri", "Deuteronomy": "Deuteronomul", "Joshua": "Iosua", "Judges": "Judecători", "Ruth": "Rut", "1 Samuel": "1 Samuel", "2 Samuel": "2 Samuel", "1 Kings": "1 Împărați", "2 Kings": "2 Împărați", "1 Chronicles": "1 Cronici", "2 Chronicles": "2 Cronici", "Ezra": "Ezra", "Nehemiah": "Neemia", "Esther": "Estera", "Job": "Iov", "Psalms": "Psalmii", "Proverbs": "Proverbe", "Ecclesiastes": "Eclesiastul", "Song of Solomon": "Cântarea Cântărilor", "Isaiah": "Isaia", "Jeremiah": "Ieremia", "Lamentations": "Plângerile lui Ieremia", "Ezekiel": "Ezechiel", "Daniel": "Daniel", "Hosea": "Osea", "Joel": "Ioel", "Amos": "Amos", "Obadiah": "Obadia", "Jonah": "Iona", "Micah": "Mica", "Nahum": "Naum", "Habakkuk": "Habacuc", "Zephaniah": "Țefania", "Haggai": "Hagai", "Zechariah": "Zaharia", "Malachi": "Maleahi", "Matthew": "Matei", "Mark": "Marcu", "Luke": "Luca", "John": "Ioan", "Acts": "Faptele Apostolilor", "Romans": "Romani", "1 Corinthians": "1 Corinteni", "2 Corinthians": "2 Corinteni", "Galatians": "Galateni", "Ephesians": "Efeseni", "Philippians": "Filipeni", "Colossians": "Coloseni", "1 Thessalonians": "1 Tesaloniceni", "2 Thessalonians": "2 Tesaloniceni", "1 Timothy": "1 Timotei", "2 Timothy": "2 Timotei", "Titus": "Tit", "Philemon": "Filimon", "Hebrews": "Evrei", "James": "Iacov", "1 Peter": "1 Petru", "2 Peter": "2 Petru", "1 John": "1 Ioan", "2 John": "2 Ioan", "3 John": "3 Ioan", "Jude": "Iuda", "Revelation": "Apocalipsa"};
const ROMANIAN={"SELA — Scripture, deeply understood": "SELA — Scriptura, înțeleasă în profunzime", "SCRIPTURE & STUDY": "SCRIPTURĂ ȘI STUDIU", "YOUR SPACE": "SPAȚIUL TĂU", "Read Scripture": "Citește Scriptura", "Highlights & notes": "Evidențieri și notițe", "Search the Bible": "Caută în Biblie", "THE BIBLE": "BIBLIA", "A deeper kind of reading": "O lectură mai profundă", "Original words. Timeless context.": "Cuvinte originale. Context pentru toate timpurile.", "A QUIET MOMENT WITH THE WORD": "UN MOMENT DE LINIȘTE CU SCRIPTURA", "SCRIPTURE READING": "LECTURA SCRIPTURII", "The promise of His coming": "Promisiunea venirii Sale", "CH.": "CAP.", "Go beyond the translation": "Descoperă dincolo de traducere", "Tap any verse to uncover its original language, historical setting, and deeper meaning.": "Atinge un verset pentru a descoperi textul original, cadrul istoric și sensul său profund.", "THE WORD": "CUVÂNTUL", "Opening Scripture…": "Se deschide Scriptura…", "Read slowly. Discover deeply. Let the words dwell.": "Citește încet. Descoperă în profunzime. Lasă cuvintele să prindă rădăcini.", "YOUR COLLECTION": "COLECȚIA TA", "Saved": "Salvate", "Scripture": "Scriptura", "The verses that have spoken to you, gathered in one place.": "Versetele care ți-au vorbit, adunate într-un singur loc.", "EXPLORE THE WORD": "EXPLOREAZĂ SCRIPTURA", "Find a": "Găsește un", "passage": "pasaj", "Keyword searches use WEB. References like “2 Peter 3:10” open your selected reading translation.": "Căutarea folosește versiunea selectată. Poți introduce o trimitere precum „Ioan 3:16”.", "Search": "Caută", "Try: John 3:16 · Psalm 23 · covenant · peace": "Încearcă: Ioan 3:16 · Psalmii 23 · legământ · pace", "DIG DEEPER": "APROFUNDEAZĂ", "Verse": "Studiul", "study": "versetului", "Every word has a story.": "Fiecare cuvânt are o poveste.", "Select a verse in the reading pane to see the original Greek, Hebrew or Aramaic, word meanings, and historical context.": "Selectează un verset pentru a vedea textul original grecesc, ebraic sau aramaic, sensurile cuvintelor și contextul istoric.", "01   Read": "01   Citește", "02   Select": "02   Selectează", "03   Discover": "03   Descoperă", "MARK THIS VERSE": "EVIDENȚIAZĂ VERSETUL", "Copy": "Copiază", "Original text": "Textul original", "Meaning & context": "Sens și context", "My notes": "Notițele mele", "Greek original": "Originalul grecesc", "Hebrew original": "Originalul ebraic", "Aramaic original": "Originalul aramaic", "Hebrew / Aramaic original": "Originalul ebraic / aramaic", "Loading original text…": "Se încarcă textul original…", "Personal reflection": "Reflecție personală", "Your thoughts are saved privately in this browser.": "Gândurile tale sunt salvate doar pe acest dispozitiv.", "Notes save automatically.": "Notițele se salvează automat.", "Word study uses Greek/Hebrew/Aramaic sources. AI commentary uses WEB and those sources, independently of your reading translation.": "Analiza folosește textul original grecesc, ebraic sau aramaic. Glosările și studiul sunt generate direct în română; textul NTR nu este trimis serviciului AI.", "Read": "Citește", "Study": "Studiu", "Find a book…": "Găsește o carte…", "Filter Bible books": "Filtrează cărțile Bibliei", "Bible books": "Cărțile Bibliei", "Main navigation": "Navigare principală", "Mobile navigation": "Navigare mobilă", "Open menu": "Deschide meniul", "Search Bible": "Caută în Biblie", "Change text size": "Schimbă mărimea textului", "Previous chapter": "Capitolul anterior", "Next chapter": "Capitolul următor", "Book": "Cartea", "Chapter": "Capitolul", "Bible translation": "Traducerea Bibliei", "Search Scripture": "Caută în Scriptură", "Search for a word or reference…": "Caută un cuvânt sau o trimitere…", "What is God teaching you through this verse? Write a reflection, question, or prayer…": "Ce te învață Dumnezeu prin acest verset? Scrie o reflecție, o întrebare sau o rugăciune…", "No books found.": "Nu s-au găsit cărți.", "OLD TESTAMENT": "VECHIUL TESTAMENT", "NEW TESTAMENT": "NOUL TESTAMENT", "Read • reflect • understand": "Citește • reflectează • înțelege", "No verses available for this chapter.": "Nu sunt disponibile versete pentru acest capitol.", "Study this verse": "Studiază acest verset", "Your collection begins with a single verse.": "Colecția ta începe cu un singur verset.", "Highlight or write a note while you read.": "Evidențiază un verset sau scrie o notiță în timp ce citești.", "Tap to open this passage.": "Atinge pentru a deschide pasajul.", "Verse not available in this passage preview": "Versetul nu este disponibil în acest pasaj.", "Loading original text and word definitions…": "Se încarcă textul original și sensurile cuvintelor…", "Original-language data is currently unavailable.": "Datele textului original nu sunt disponibile acum.", "Please check your connection and retry by reselecting the verse.": "Verifică conexiunea și selectează din nou versetul.", "Lexical gloss unavailable": "Glosare lexicală indisponibilă", "parts:": "componente:", "Tap any word for its lexicon details.": "Atinge un cuvânt pentru detalii lexicale.", "No morphological tags were returned for this verse.": "Sursa nu a furnizat analiza morfologică pentru acest verset.", "Text and lexical data:": "Text și date lexicale:", "Different manuscript editions may have variant readings.": "Edițiile manuscriselor pot avea variante textuale.", "A full lexicon definition is unavailable for this token.": "Definiția lexicală completă nu este disponibilă pentru acest cuvânt.", "Not available": "Indisponibil", "Explore the original meaning": "Explorează sensul original", "Add AI-powered historical context": "Adaugă context istoric cu AI", "Generate a careful explanation of this verse, including literal translation, literary and first-century context, different interpretations, and cross-references.": "Generează în română explicația versetului, traducerea literală din original, contextul literar și istoric, interpretări și trimiteri biblice.", "The word-by-word original text is available from the Scripture source. To generate in-depth context for any passage, add your OpenAI API key to the server environment.": "Textul original este disponibil din sursa biblică. Glosările românești și explicațiile necesită activarea serviciului AI pe server.", "Generate verse study": "Generează studiul versetului", "See README.md for optional AI setup.": "Activează serviciul de studiu pe server.", "Included example commentary · not an AI-generated manuscript analysis": "Comentariu exemplificativ inclus", "AI-generated study · verify interpretive claims with trusted commentaries.": "Studiu generat cu AI · verifică interpretările în comentarii de încredere.", "A direct translation": "O traducere literală din original", "What the author is saying": "Ce spune autorul", "Key expressions": "Expresii-cheie", "Historical setting": "Cadrul istoric", "Literary context": "Contextul literar", "Interpretations & nuances": "Interpretări și nuanțe", "Connected Scripture": "Trimiteri biblice", "Reflect & apply": "Reflectează și aplică", "Textual / translation notes": "Observații textuale și de traducere", "Regenerate explanation": "Regenerează explicația", "Generate fuller explanation": "Generează o explicație detaliată", "Lexicon glosses are not automatically a complete contextual translation. AI commentary may contain mistakes and should be checked against the text and reputable biblical scholarship.": "Glosările lexicale nu reprezintă automat o traducere contextuală completă. Comentariul AI poate conține erori; verifică-l în text și în lucrări biblice de încredere.", "Add an API key on the server to enable AI studies": "Activează serviciul AI pe server pentru studii.", "Creating study…": "Se generează studiul…", "Study ready": "Studiul este gata", "Try again": "Reîncearcă", "Enter a reference or a word": "Introdu o trimitere sau un cuvânt", "Searching Scripture…": "Se caută în Scriptură…", "matching verses in": "versete găsite în", "(showing first results)": "(primele rezultate)", "No verses found. Try another phrase.": "Nu s-au găsit versete. Încearcă altă expresie.", "Unknown": "Necunoscut", "Open verse": "Deschide versetul", "Highlight removed": "Evidențiere eliminată", "Verse highlighted": "Verset evidențiat", "Verse copied": "Verset copiat", "Clipboard requires a secure connection": "Copierea necesită o conexiune securizată", "Saved on this device ✓": "Salvat pe acest dispozitiv ✓", "Select a verse to begin studying": "Selectează un verset pentru a începe studiul", "Browser storage is unavailable": "Stocarea locală nu este disponibilă", "Study unavailable": "Studiul nu este disponibil", "Unable to load": "Nu se poate încărca", "Please try again or choose another translation.": "Reîncearcă sau alege altă traducere.", "Verse text:": "Mărimea textului:", "unavailable": "indisponibil", "An error occurred. Check your connection and try again.": "Serviciul nu este disponibil momentan. Verifică conexiunea și reîncearcă.", "The study server took too long to respond. Please try again.": "Serverul de studiu nu a răspuns la timp. Reîncearcă.", "Highlight color": "Culoarea evidențierii", "Remove highlight": "Elimină evidențierea", "Honey": "Auriu", "Sage": "Verde", "Lavender": "Lavandă", "Rose": "Roz", "Close study": "Închide studiul", "Dismiss": "Închide", "Search by reference or keyword": "Caută după trimitere sau cuvânt", "Search uses the selected translation. References such as “John 3:16” open that passage.": "Căutarea folosește versiunea selectată. O trimitere precum „Ioan 3:16” deschide pasajul.", "Dismiss tip": "Închide sugestia", "Verse, reference, or phrase…": "Verset, trimitere sau expresie…", "Verse study panel": "Panoul de studiu al versetului", "Highlight colors": "Culorile evidențierii", "Highlight gold": "Evidențiază cu auriu", "Gold": "Auriu", "Highlight green": "Evidențiază cu verde", "Green": "Verde", "Highlight lavender": "Evidențiază cu lavandă", "Highlight pink": "Evidențiază cu roz", "Pink": "Roz", "Copy verse": "Copiază versetul", "Study sections": "Secțiunile studiului", "Source": "Sursa"};
Object.assign(ROMANIAN,{"Select up to 20 consecutive verses.": "Selectează cel mult 20 de versete consecutive.", "Select consecutive verses to study this passage.": "Selectează versete consecutive pentru a studia pasajul.", "MARK SELECTED VERSES": "EVIDENȚIAZĂ VERSETELE SELECTATE", "Study the full selected passage, including its original wording and surrounding context.": "Studiază întregul pasaj selectat, inclusiv formularea originală și contextul învecinat.", "Update the study server to generate passage studies.": "Actualizează serverul de studiu pentru a genera studii de pasaje."});
function localize(text,language){return language==='ro'?(ROMANIAN[text]||text):text;}

const ICONS = {
  'book-open':'<path d="M12 7v14M3 18V4.5C6 3.8 9 4.4 12 6c3-1.6 6-2.2 9-1.5V18c-3-.7-6-.1-9 1.5C9 17.9 6 17.3 3 18Z"/>',
  'bookmark':'<path d="M5 4h14v17l-7-5-7 5z"/>',
  'search':'<circle cx="10.9" cy="10.9" r="6.9"/><path d="m16 16 5 5"/>',
  'type':'<path d="M4 6V4h16v2M12 4v16m-4 0h8"/>',
  'menu':'<path d="M4 6h16M4 12h16M4 18h16"/>',
  'chevron-down':'<path d="m6 9 6 6 6-6"/>',
  'chevron-left':'<path d="m14.5 5-7 7 7 7"/>',
  'chevron-right':'<path d="m9.5 5 7 7-7 7"/>',
  'layers':'<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 5 9 5 9-5"/>',
  'x':'<path d="M6 6 18 18M18 6 6 18"/>',
  'copy':'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  'languages':'<path d="m5 8 7 0m-3-4v4c0 5-2 8-6 10m3-8c1 3 3 5 6 6M15 6h6m-3-3v3m-5 15 4-10 4 10m-7-3h6"/>',
  'sparkles':'<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Zm7 13 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/>',
  'notebook-pen':'<path d="M5 4h11a2 2 0 0 1 2 2v4M5 4v16h11M8 8h6M8 12h5M9 20v-3M17 19l4-4-3-3-4 4-1 4 4-1Z"/>',
  'shield-check':'<path d="M12 2 20 5v6c0 5-3 8-8 11-5-3-8-6-8-11V5l8-3Zm-4 10 3 3 5-5"/>',
  'arrow-right':'<path d="M4 12h16m-6-6 6 6-6 6"/>'
};
for (const element of document.querySelectorAll('[data-icon]')) {
  element.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[element.dataset.icon] || ''}</svg>`;
}
const $ = id => document.getElementById(id);
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function savedJSON(key, otherwise) { try { return JSON.parse(localStorage.getItem(key)) ?? otherwise; } catch { return otherwise; } }
function saveJSON(key, value) { try { localStorage.setItem(key,JSON.stringify(value)); } catch { toast(t('Browser storage is unavailable')); } }
const fallbackBooks = [
  ['Genesis',50],['Exodus',40],['Leviticus',27],['Numbers',36],['Deuteronomy',34],
  ['Joshua',24],['Judges',21],['Ruth',4],['1 Samuel',31],['2 Samuel',24],['1 Kings',22],['2 Kings',25],
  ['1 Chronicles',29],['2 Chronicles',36],['Ezra',10],['Nehemiah',13],['Esther',10],['Job',42],['Psalms',150],
  ['Proverbs',31],['Ecclesiastes',12],['Song of Solomon',8],['Isaiah',66],['Jeremiah',52],['Lamentations',5],
  ['Ezekiel',48],['Daniel',12],['Hosea',14],['Joel',3],['Amos',9],['Obadiah',1],['Jonah',4],['Micah',7],
  ['Nahum',3],['Habakkuk',3],['Zephaniah',3],['Haggai',2],['Zechariah',14],['Malachi',4],
  ['Matthew',28],['Mark',16],['Luke',24],['John',21],['Acts',28],['Romans',16],['1 Corinthians',16],
  ['2 Corinthians',13],['Galatians',6],['Ephesians',6],['Philippians',4],['Colossians',4],
  ['1 Thessalonians',5],['2 Thessalonians',3],['1 Timothy',6],['2 Timothy',4],['Titus',3],
  ['Philemon',1],['Hebrews',13],['James',5],['1 Peter',5],['2 Peter',3],['1 John',5],
  ['2 John',1],['3 John',1],['Jude',1],['Revelation',22]
].map(([name,chapters],i) => ({name,chapters,testament:i<39?'OT':'NT'}));
const DEMO_VERSES = {
  '2 Peter:3': [
    {verse:8,text:"But don’t forget this one thing, beloved, that one day is with the Lord as a thousand years, and a thousand years as one day."},
    {verse:9,text:"The Lord is not slow concerning his promise, as some count slowness; but is patient with us, not wishing that any should perish, but that all should come to repentance."},
    {verse:10,text:"But the day of the Lord will come as a thief in the night; in which the heavens will pass away with a great noise, and the elements will be dissolved with fervent heat, and the earth and the works that are in it will be burned up."},
    {verse:13,text:"But, according to his promise, we look for new heavens and a new earth, in which righteousness dwells."}
  ],
  'Psalms:23':[
    {verse:1,text:'Yahweh is my shepherd: I shall lack nothing.'},
    {verse:2,text:'He makes me lie down in green pastures. He leads me beside still waters.'}
  ]
};
const PREVIEW_COMMENTARY = {
  '2 Peter 3:8': {
    literalTranslation:'But let this one thing not escape your notice, beloved: one day with the Lord is as a thousand years, and a thousand years as one day.',
    overview:'Peter responds to those who consider the delayed return of Christ evidence against God’s promise. His comparison emphasizes God’s different perspective on time, not a literal prophetic conversion formula.',
    historicalContext:'The early Christian community faced critics who questioned why the promised coming of Christ had not yet happened. Peter responds using language reminiscent of Psalm 90:4.',
    literaryContext:'Verses 3–7 introduce the scoffers. Verse 8 reframes their expectation of timing, and verse 9 explains apparent delay in terms of divine patience.',
    keyPhrases:[{original:'ὡς χίλια ἔτη',transliteration:'hōs chilia etē',meaning:'like a thousand years',significance:'“Like” communicates comparison rather than an exact numerical equivalence.'}],
    interpretations:['This passage does not itself establish a rule that one prophetic day equals one thousand calendar years.','The broader theological claim that God is outside time goes beyond what this particular verse independently proves.'],
    crossReferences:[{reference:'Psalm 90:4',connection:'The foundational comparison of a thousand years to yesterday in God’s sight.'},{reference:'2 Peter 3:9',connection:'Explains apparent delay as divine patience rather than broken promise.'}],
    application:'Practice patience with God’s promises without treating your preferred timeline as a measure of His faithfulness.',textualNotes:'Sample interpretive commentary, not a manuscript-critical edition.'
  },
  '2 Peter 3:10': {
    literalTranslation:'The day of the Lord will come like a thief; the heavens will pass away with a rushing sound, and the elements, burning, will be dissolved.',
    overview:'Peter describes divine judgment using vivid cosmic imagery. The Greek word stoicheia can refer to the elements or components of the created order; many interpreters understand heavenly bodies in this context.',
    historicalContext:'Peter uses Jewish apocalyptic language similar to Isaiah 34:4, where the heavens and their host are depicted as passing away in judgment.',
    literaryContext:'Verses 8–9 speak of God’s patience; verses 10–13 turn to the day of the Lord and the promise of new heavens and a new earth.',
    keyPhrases:[{original:'στοιχεῖα',transliteration:'stoicheia',meaning:'elements, fundamental components',significance:'“Heavenly bodies” is a contextual interpretation, not the word’s only possible meaning.'},{original:'καυσούμενα',transliteration:'kausoumena',meaning:'being burned with great heat',significance:'Describes intense cosmic dissolution, not a defined scientific mechanism.'}],
    interpretations:['Some understand cosmic dissolution as complete destruction followed by new creation. Others understand judgment leading to radical renewal.','Manuscripts differ on the closing clause about the earth and its works (for example, “found/exposed” versus “burned up”).'],
    crossReferences:[{reference:'Isaiah 34:4',connection:'Prophetic imagery of the heavens dissolved and rolled up.'},{reference:'2 Peter 3:13',connection:'Promises new heavens and a new earth characterized by righteousness.'}],
    application:'Live with integrity in light of God’s judgment and the hope of a renewed creation.',textualNotes:'The Greek forms and final wording vary between textual traditions. Consult the specific manuscript edition for precise word-by-word parsing.'
  }
};
const state = {
  book:'2 Peter', chapter:3, translation:savedJSON('sela.translation','web'), selected:null, selectedVerses:[], originalLoadingKey:null, passageSupported:false, verses:[],
  translations:initialTranslations(), loaded:null, catalogPending:null,
  books:fallbackBooks, view:'read', aiEnabled:false, original:null, tab:'words',
  selectedToken:null, highlight:savedJSON('sela.highlights',{}), notes:savedJSON('sela.notes',{}),
  studies:savedJSON('sela.studies',{}), passageAbort:null, studySerial:0,
  fontSize:Number(localStorage.getItem('sela.fontsize')) || 19, toastTimer:null
};

const READING_LOCATION_KEY='sela.readingLocation.v1';
function validReadingLocation(value){
  if(!value||value.schema!==1||typeof value.book!=='string'||!Number.isInteger(value.chapter))return null;
  const book=fallbackBooks.find(b=>b.name===value.book);
  return book&&value.chapter>=1&&value.chapter<=book.chapters?{book:book.name,chapter:value.chapter}:null;
}
function initialReadingLocation(){
  const saved=validReadingLocation(savedJSON(READING_LOCATION_KEY,null));
  if(saved)return saved;
  const ref=dailyReference(dailyState?currentDailyLesson().entry.reference:DAILY_PLAN[0].reference);
  return {book:ref.book,chapter:ref.chapter};
}
function rememberReadingLocation(target){
  const location=validReadingLocation({schema:1,book:target.book,chapter:target.chapter});
  if(!location)return;
  // Only the displayed chapter is stored, never verse text, notes or failed
  // navigation attempts. Optional storage failure must not interrupt reading.
  try{localStorage.setItem(READING_LOCATION_KEY,JSON.stringify({schema:1,...location}));}catch{}
}

const editionNames = {web:'World English Bible', kjv:'King James Version', esv:'English Standard Version', niv:'New International Version', ntr:'Noua Traducere Românească',nasb2020:'New American Standard Bible 2020',amp:'Amplified Bible',asv:'American Standard Version',nirv:'New International Reader’s Version 2014'};
const readerMessages={
  'Opening':'Se deschide','Having trouble connecting. Retrying…':'Conectare dificilă. Se reîncearcă…',
  'Couldn’t load this chapter.':'Capitolul nu a putut fi încărcat.',
  'This edition isn’t currently accessible.':'Această ediție nu este accesibilă momentan.',
  'Choose another translation':'Alege altă traducere','Try again':'Reîncearcă',
  'Your current chapter is still here.':'Capitolul încărcat rămâne aici.',
  'The server needs its YouVersion access checked.':'Accesul YouVersion al serverului trebuie verificat.',
  'Access required':'Necesită acces','Checking access':'Se verifică accesul','Setup required':'Necesită configurare',
  'Server access issue':'Problemă de acces a serverului','Reading':'Citești'
};
const rt=text=>uiLanguage()==='ro'?(readerMessages[text]||text):text;
function translationOptionLabel(entry){
  const labels={web:'WEB — World English Bible',kjv:'KJV — King James Version',
    niv:'NIV — New International Version',ntr:'NTR — Noua Traducere Românească',
    nasb2020:'NASB 2020 — New American Standard Bible',amp:'AMP — Amplified Bible',
    asv:'ASV — American Standard Version',nirv:'NIrV — New International Reader’s Version'};
  if(entry.id==='ntr')return labels.ntr+(uiLanguage()==='ro'?' (Română)':' (Romanian)');
  if(entry.id==='niv'&&(entry.bibleId===113||/^NIVUK/iu.test(entry.abbreviation||'')))return 'NIVUK — New International Version (Anglicised)';
  if(entry.id==='esv')return `${entry.abbreviation||'ESV'} — ${entry.name||editionNames.esv}`;
  return labels[entry.id]||entry.name||entry.id;
}
function initialTranslations(){
  const defaults=['web','kjv','niv','ntr','nasb2020','amp','asv','nirv'].map(id=>({id,available:['web','kjv'].includes(id),youversionAccess:'unverified'}));
  const stored=savedJSON('sela.translationCatalog.v1',null);
  if(!stored||!Number.isFinite(stored.time)||Date.now()-stored.time>24*60*60_000||!Array.isArray(stored.entries))return defaults;
  const ids=new Set(defaults.map(e=>e.id));ids.add('esv');
  const previous=new Map(stored.entries.filter(e=>ids.has(e.id)&&typeof e.available==='boolean'&&(!e.available||Date.now()-(e.verifiedAt||stored.time)<24*60*60_000)).map(e=>[e.id,{...e,cached:true,verifiedAt:e.verifiedAt||stored.time}]));
  return defaults.map(e=>previous.get(e.id)||e).concat(previous.has('esv')?[previous.get('esv')]:[]);
}
function acceptTranslationStatus(entries){
  const prior=new Map(state.translations.map(e=>[e.id,e]));
  state.translations=entries.filter(e=>Object.hasOwn(editionNames,e.id)).map(entry=>{
    const old=prior.get(entry.id);
    return entry.youversionAccess==='unverified'&&old?.available&&Date.now()-(old.verifiedAt||0)<24*60*60_000?{...entry,available:true,cached:true,verifiedAt:old.verifiedAt}:{...entry,verifiedAt:entry.available&&!entry.stale?Date.now():old?.verifiedAt||0};
  });
  // Optional editions verified previously remain visible during a catalog outage.
  for(const entry of prior.values())if(entry.available&&Date.now()-(entry.verifiedAt||0)<24*60*60_000&&!state.translations.some(e=>e.id===entry.id)&&entries.some(e=>e.youversionAccess==='unverified'))state.translations.push({...entry,cached:true});
  saveJSON('sela.translationCatalog.v1',{time:Date.now(),entries:state.translations.map(({id,available,abbreviation,youversionAccess,name,verifiedAt})=>({id,available,abbreviation,youversionAccess,name,verifiedAt}))});
  renderTranslationOptions();
}
async function refreshTranslationStatus(){
  if(state.catalogPending)return state.catalogPending;
  state.catalogPending=(async()=>{
    try{const status=await api('/api/status');state.aiEnabled=!!status.aiEnabled;acceptRelease(status);state.passageSupported=status.studyCapabilities?.passageSelection===true;if(Array.isArray(status.translations))acceptTranslationStatus(status.translations);}
    catch{ guidedCapability(null);releaseLive=false;renderRelease(); /* Keep verified UI metadata. The server still enforces actual access. */ }
    finally{state.catalogPending=null;}
  })();
  return state.catalogPending;
}
function renderTranslationOptions(){
  $('translationSelect').innerHTML=state.translations.map(entry=>{
    const reason=entry.available?'':entry.youversionAccess==='not-configured'?'Setup required':entry.youversionAccess==='authentication'?'Server access issue':['not-licensed','access-denied'].includes(entry.youversionAccess)?'Access required':'Checking access';
    return `<option value="${escapeHTML(entry.id)}" ${entry.available?'':'disabled'}>${escapeHTML(translationOptionLabel(entry))}${reason?' ('+rt(reason)+')':''}</option>`;
  }).join('');
  $('translationSelect').value=state.translation;
}
const chapterRequests=new Map();
function requestChapter(params,signal){
  if(signal?.aborted)return Promise.reject(Object.assign(new Error('Aborted'),{name:'AbortError'}));
  const path='/api/chapter?'+params.toString();
  let pending=chapterRequests.get(path);
  if(!pending){pending=api(path).finally(()=>{if(chapterRequests.get(path)===pending)chapterRequests.delete(path);});chapterRequests.set(path,pending);}
  if(!signal)return pending;
  if(signal.aborted)return Promise.reject(Object.assign(new Error('Aborted'),{name:'AbortError'}));
  return new Promise((resolve,reject)=>{
    const abort=()=>reject(Object.assign(new Error('Aborted'),{name:'AbortError'}));
    signal.addEventListener('abort',abort,{once:true});
    pending.then(value=>{signal.removeEventListener('abort',abort);if(!signal.aborted)resolve(value);},error=>{signal.removeEventListener('abort',abort);reject(error);});
  });
}
function translationCredits(data,target='translationCredit') {
  let el=$(target);
  if (!el && !data) return;
  if (!el) {
    el=document.createElement('div');el.id=target;el.className='source-credit';
    el.setAttribute('aria-live','polite');$(target==='searchCredit'?'searchResults':'verseList').after(el);
  }
  const links=(data?.attribution||[]).filter(a=>{
    try{return new URL(a.url).protocol==='https:';}catch{return false;}
  }).map(a=>`<a href="${escapeHTML(a.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(a.name||t('Source'))}</a>`).join(' · ');
  el.innerHTML=`${escapeHTML(data?.copyright||'')}${data?.copyright&&links?'<br>':''}${links}`;
}

// Selection is transient; existing notes/study keys remain unchanged for one verse.
const MAX_SELECTED_VERSES=20;
const originalRequests=new Map(),originalCache=new Map();
function selectionNumbers(){return state.selectedVerses.length?[...state.selectedVerses]:(state.selected?[state.selected]:[]);}
function isPassage(){return selectionNumbers().length>1;}
function completeSelection(numbers=selectionNumbers()){
  return numbers.length>0&&numbers.length<=MAX_SELECTED_VERSES&&numbers.every((n,i)=>Number.isInteger(n)&&n>0&&(!i||n===numbers[i-1]+1));
}
function hasStudySelection(){return state.selected!==null&&completeSelection();}
function compactStudy(){return window.matchMedia?.('(max-width: 1040px)').matches??false;}
function refKey(...args){
  const [book=state.book,chapter=state.chapter,verse=state.selected]=args;
  const end=args.length?verse:selectionNumbers().at(-1);
  return `${book} ${chapter}:${verse}${end>verse?'-'+end:''}`;
}
function updateSelectionLabel(){
  const numbers=selectionNumbers(),button=$('mobileStudy'),label=button?.querySelector?.('[data-i18n="Study"]');
  if(label)label.textContent=t('Study')+(numbers.length>1?` (${numbers.length})`:'');
  button?.setAttribute('aria-disabled',String(!hasStudySelection()));
  const mark=document.querySelector?.('[data-i18n="MARK THIS VERSE"]');
  if(mark)mark.textContent=t(isPassage()?'MARK SELECTED VERSES':'MARK THIS VERSE');
}
async function toggleVerse(number){
  if(!displayedMatches()||!state.verses.some(v=>Number(v.verse)===Number(number)))return;
  const selected=new Set(selectionNumbers());number=Number(number);
  if(selected.has(number))selected.delete(number);
  else {
    if(selected.size>=MAX_SELECTED_VERSES)return toast(t('Select up to 20 consecutive verses.'));
    selected.add(number);
  }
  return updateSelection([...selected].sort((a,b)=>a-b),{open:false,keepTab:true});
}
async function selectionOriginal(numbers,serial){
  // Reuse the existing single-verse source and Romanian annotation endpoint.
  // Bound concurrency and stop starting work for a superseded selection.
  const book=state.book,chapter=state.chapter,translation=state.translation,results=new Array(numbers.length);
  let cursor=0,failed=false;
  async function worker(){
    while(!failed&&cursor<numbers.length&&serial===state.studySerial){
      const index=cursor++,verse=numbers[index];
      const path='/api/original?'+new URLSearchParams({book,chapter,verse,translation});
      const cached=originalCache.get(path);
      if(cached&&Date.now()-cached.time<5*60_000){results[index]=cached.value;continue;}
      let pending=originalRequests.get(path);
      if(!pending){
        pending=api(path).then(value=>{
          if(typeof value.language!=='string'||typeof value.text!=='string'||!Array.isArray(value.words))throw new Error('Original-language data is currently unavailable.');
          if(value.reference&&value.reference!==`${book} ${chapter}:${verse}`)throw new Error('The original-language service returned a different verse.');
          if(originalCache.size>=80)originalCache.delete(originalCache.keys().next().value);
          originalCache.set(path,{value,time:Date.now()});return value;
        }).finally(()=>originalRequests.delete(path));
        originalRequests.set(path,pending);
      }
      try{results[index]=await pending;}catch(error){failed=true;throw error;}
    }
  }
  await Promise.all(Array.from({length:Math.min(2,numbers.length)},()=>worker()));
  if(serial!==state.studySerial)return null;
  if(results.length===1)return results[0];
  const languages=[...new Set(results.flatMap(o=>o.languages||String(o.language).split(' / ')))];
  return {...results[0],isPassage:true,reference:refKey(),
    language:languages.length===1?languages[0]:'Hebrew / Aramaic',languages,
    text:results.map((o,i)=>`${numbers[i]}. ${o.text}`).join('\n'),
    words:results.flatMap((o,i)=>(o.words||[]).map(w=>({...w,verse:numbers[i]}))),
    lexicon:Object.assign({},...results.map(o=>o.lexicon||{})),
    attribution:[...new Map(results.flatMap(o=>o.attribution||[]).map(a=>[JSON.stringify(a),a])).values()],
    annotationNotice:[...new Set(results.map(o=>o.annotationNotice).filter(Boolean))].join(' ')
  };
}
async function loadSelectedOriginal(){
  if(!hasStudySelection())return;
  const serial=state.studySerial,numbers=selectionNumbers(),key=studyKey();
  if(state.original||state.originalLoadingKey===key)return;
  state.originalLoadingKey=key;
  try {
    const original=await selectionOriginal(numbers,serial);
    if(serial!==state.studySerial||!original)return;
    state.original=original;renderOriginal();
  } catch(error){
    if(serial!==state.studySerial)return;
    $('originalContent').innerHTML=`<div class="status-note">${t('Original-language data is currently unavailable.')} ${escapeHTML(errorText(error))} ${t('Please check your connection and retry by reselecting the verse.')}</div>`;
  } finally {if(serial===state.studySerial)state.originalLoadingKey=null;}
}
async function openSelectedStudy(){
  if(!hasStudySelection()){toast(t(selectionNumbers().length?'Select consecutive verses to study this passage.':'Select a verse to begin studying'));showView('read');return;}
  openPanel();await loadSelectedOriginal();
}

const keyForChapter = () => `${state.book}:${state.chapter}`;
function toast(message) {
  const el = $('toast'); el.textContent = message; el.classList.remove('hidden');
  clearTimeout(state.toastTimer); state.toastTimer = setTimeout(()=>el.classList.add('hidden'),2900);
}
async function api(path,options={}){return requestJSON(path,options);}
function editionAbbreviation(){return (state.translations.find(e=>e.id===state.translation)?.abbreviation||state.translation).toUpperCase();}
function uiLanguage(){return state.translation==='ntr'?'ro':'en';}
const t=text=>localize(text,uiLanguage());
const bookName=name=>uiLanguage()==='ro'?(BOOK_NAMES_RO[name]||name):name;
const fold=text=>String(text).normalize('NFD').replace(/[\u0300-\u036f]/gu,'').toLowerCase();
function displayReference(...args){
  const [book=state.book,chapter=state.chapter,verse=state.selected,end=args.length?verse:selectionNumbers().at(-1)]=args;
  return `${bookName(book)} ${chapter}${verse?':'+verse:''}${end>verse?'–'+end:''}`;
}
function displayRef(text){const ref=parseReference(text);return ref?displayReference(ref.book,ref.chapter,ref.verse,ref.endVerse):text;}
function studyKey(ref=refKey()){return `${state.translation}:${ref}`;}
function errorText(error){return uiLanguage()==='ro'?(/[ăâîșțĂÂÎȘȚ]/u.test(error.message||'')?error.message:t('An error occurred. Check your connection and try again.')):error.message;}
function applyLocale(){
  renderRelease();document.documentElement.lang=uiLanguage();document.title=t('SELA — Scripture, deeply understood');
  document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.getAttribute('data-i18n'));});
  for(const attr of ['placeholder','title','aria-label'])document.querySelectorAll(`[data-i18n-${attr}]`).forEach(el=>el.setAttribute(attr,t(el.getAttribute(`data-i18n-${attr}`))));
  $('bookSelect').innerHTML=state.books.map(b=>`<option value="${escapeHTML(b.name)}">${escapeHTML(bookName(b.name))}</option>`).join('');
  const bridge=globalThis.webkit?.messageHandlers?.sela;
  if(bridge)Promise.resolve(bridge.postMessage({action:'language',language:uiLanguage()})).catch(()=>{});
}

function updateNavigation() {
  applyLocale();void refreshDaily();renderBooks($('bookFilter').value);
  $('bookSelect').value = state.book;
  $('chapterSelect').innerHTML = Array.from({length:state.books.find(b=>b.name===state.book)?.chapters || 1},(_,i)=>`<option value="${i+1}">${i+1}</option>`).join('');
  $('chapterSelect').value = state.chapter;
  $('translationSelect').value = state.translation;
  $('verseList').lang = (state.loaded?.translation||state.translation)==='ntr'?'ro':'en';
  $('chapterTitle').innerHTML = `${escapeHTML(bookName(state.book))} <em>${state.chapter}</em>`;
  $('topReference').textContent = displayReference(state.book,state.chapter,null);
  $('languageLabel').textContent = (editionNames[state.translation]||state.translation).toUpperCase();
  $('chapterSubtitle').textContent = state.book === '2 Peter' && state.chapter === 3 ? t('The promise of His coming') : t('Read • reflect • understand');
  $('prevChapter').disabled = state.chapter === 1 && state.books[0].name === state.book;
  $('nextChapter').disabled = state.book === 'Revelation' && state.chapter === 22;
  document.querySelectorAll('.book-button').forEach(el=>el.classList.toggle('active',el.dataset.book===state.book));
  restoreReadingHeader();
}
function renderBooks(filter = '') {
  const term=fold(filter.trim()); let last = '';
  $('bookList').innerHTML = state.books.filter(b=>fold(b.name).includes(term)||fold(bookName(b.name)).includes(term)).map(book=>{
    const section = book.testament !== last ? `<div class="book-testament">${t(book.testament === 'OT'?'OLD TESTAMENT':'NEW TESTAMENT')}</div>` : '';
    last=book.testament;
    return section+`<button class="book-button ${book.name===state.book?'active':''}" data-book="${escapeHTML(book.name)}">${escapeHTML(bookName(book.name))}</button>`;
  }).join('') || `<p class="search-hint">${t('No books found.')}</p>`;
}
function verseExcerpt(book,chapter,verse) {
  if (book===(state.loaded?.book||state.book) && chapter===(state.loaded?.chapter||state.chapter) && (state.loaded?.translation||state.translation)===state.translation) return state.verses.find(v=>Number(v.verse)===Number(verse))?.text || '';
  return (state.translation === 'web' ? DEMO_VERSES[`${book}:${chapter}`] || [] : []).find(v=>Number(v.verse)===Number(verse))?.text || '';
}
function displayedMatches(){return !state.loaded||(state.loaded.book===state.book&&state.loaded.chapter===state.chapter&&state.loaded.translation===state.translation);}
function restoreReadingHeader(){
  if(!state.loaded)return;
  const d=state.loaded;
  $('chapterTitle').innerHTML=`${escapeHTML(bookName(d.book))} <em>${d.chapter}</em>`;
  $('topReference').textContent=displayReference(d.book,d.chapter,null);
  $('chapterSubtitle').textContent=d.book==='2 Peter'&&d.chapter===3?t('The promise of His coming'):t('Read • reflect • understand');
  $('languageLabel').textContent=(d.editionName||editionNames[d.translation]||d.translation).toUpperCase();
  $('verseList').lang=d.translation==='ntr'?'ro':'en';
}
function readerNotice(message,action='',detail=''){
  const notice=$('readerNotice');notice.classList.remove('hidden');notice.setAttribute('role','status');notice.setAttribute('aria-live','polite');
  notice.innerHTML=`<div class="reader-notice-title">${escapeHTML(message)}</div>${detail?`<div class="reader-notice-detail">${escapeHTML(detail)}</div>`:''}${action?`<button type="button" id="readerRetry" class="reader-retry" data-reader-action="${action==='choose'?'choose':'retry'}">${rt(action==='choose'?'Choose another translation':'Try again')}</button>`:''}`;
}
async function loadChapter(){
  state.passageAbort?.abort();
  const ctrl=new AbortController();state.passageAbort=ctrl;
  const target={book:state.book,chapter:state.chapter,translation:state.translation};
  cancelStudyInteractions();state.selected=null;state.selectedVerses=[];state.original=null;state.originalLoadingKey=null;state.selectedToken=null;state.studySerial++;updateSelectionLabel();
  closePanel();updateNavigation();renderTranslationOptions();
  const label=state.translations.find(e=>e.id===target.translation)?.abbreviation||target.translation.toUpperCase();
  const retained=state.verses.length?rt('Your current chapter is still here.'):'';
  readerNotice(`${rt('Opening')} ${label}…`,'',retained);
  if(!state.verses.length)$('verseList').innerHTML=`<div class="loading-passage"><span class="spinner"></span> ${t('Opening Scripture…')}</div>`;
  else renderVerses();
  const params=new URLSearchParams(target);
  try{
    let data;
    for(let attempt=0;attempt<2;attempt++){
      try{data=await requestChapter(params,ctrl.signal);break;}
      catch(error){
        if(ctrl.signal.aborted)throw error;
        // Provider retries are already bounded on the server. Retry only a lost
        // connection to SELA itself, once, without multiplying upstream retries.
        if(attempt||error.status||error.code==='authentication'||error.retriesExhausted)throw error;
        readerNotice(rt('Having trouble connecting. Retrying…'),'',retained);
        await new Promise((resolve,reject)=>{
          const abort=()=>{clearTimeout(timer);reject(Object.assign(new Error('Aborted'),{name:'AbortError'}));};
          const timer=setTimeout(()=>{ctrl.signal.removeEventListener('abort',abort);resolve();},700);
          ctrl.signal.addEventListener('abort',abort,{once:true});
        });
      }
    }
    if(state.passageAbort!==ctrl||ctrl.signal.aborted)return;
    if(data.translation&&data.translation!==target.translation)throw new Error('The server returned a different translation.');
    if(!Array.isArray(data.verses)||!data.verses.length)throw new Error('The server returned an empty chapter.');
    state.verses=data.verses;state.loaded={...target,editionName:data.editionName||editionNames[target.translation]};
    rememberReadingLocation(target);
    translationCredits(data);restoreReadingHeader();$('readerNotice').classList.add('hidden');
    const entry=state.translations.find(e=>e.id===target.translation);
    if(entry){entry.available=true;entry.youversionAccess='licensed';renderTranslationOptions();}
  }catch(error){
    if(ctrl.signal.aborted||state.passageAbort!==ctrl)return;
    const denied=['access-denied','not-licensed'].includes(error.code)||[403,409].includes(error.status)&&error.code!=='not-configured';
    if(denied){
      const entry=state.translations.find(e=>e.id===target.translation);if(entry){entry.available=false;entry.youversionAccess='access-denied';renderTranslationOptions();}
      readerNotice(rt('This edition isn’t currently accessible.'),'choose',retained);
    }else if(error.code==='authentication'||error.code==='not-configured')readerNotice(rt('The server needs its YouVersion access checked.'),'choose',retained);
    else{
      const wait=Math.max(0,Number(error.retryAfter)||0);
      const retryAt=wait?Date.now()+wait*1000:0;
      readerNotice(rt('Couldn’t load this chapter.'),'retry',retained);
      const retry=$('readerRetry');
      if(retry&&retryAt){
        retry.disabled=true;retry.textContent=uiLanguage()==='ro'?`Reîncearcă peste ${wait} s`:`Try again in ${wait}s`;
        const enable=()=>{if(state.passageAbort===ctrl&&!ctrl.signal.aborted){retry.disabled=false;retry.textContent=rt('Try again');}};
        setTimeout(enable,Math.min(wait,2_147_483)*1000);
      }
    }
    // Included WEB examples are used only before any real chapter is loaded.
    if(!state.verses.length&&target.translation==='web'&&DEMO_VERSES[keyForChapter()]){
      state.verses=DEMO_VERSES[keyForChapter()];state.loaded={...target,editionName:'WEB · '+(uiLanguage()==='ro'?'exemplu offline':'offline preview')};
      readerNotice(uiLanguage()==='ro'?'Exemplu offline: versete selectate, nu capitolul complet.':'Offline preview: selected example verses, not the complete chapter.','retry');restoreReadingHeader();
    }
    void refreshTranslationStatus();
  }
  if(state.passageAbort===ctrl)renderVerses();
}
function renderVerses(){
  if(!state.verses.length){$('verseList').innerHTML=`<div class="loading-passage">${t('No verses available for this chapter.')}</div>`;return;}
  const shown=state.loaded||state;
  $('verseList').innerHTML=state.verses.map(v=>{
    const ref=refKey(shown.book,shown.chapter,v.verse),color=state.highlight[ref];
    const number=v.verseEnd&&v.verseEnd!==v.verse?`${v.verse}–${v.verseEnd}`:v.verse;
    return `<button class="verse ${color?'highlight-'+escapeHTML(color):''} ${selectionNumbers().includes(Number(v.verse))?'selected':''}" ${displayedMatches()?'':'disabled'} data-verse="${Number(v.verse)}" aria-pressed="${selectionNumbers().includes(Number(v.verse))}" aria-label="${t('Study this verse')}: ${escapeHTML(displayReference(shown.book,shown.chapter,v.verse))}"><span class="verse-number">${number}</span><span class="verse-text">${escapeHTML(v.text)}</span></button>`;
  }).join('');
}
function showView(view) {
  state.view=view;
  for (const target of ['read','saved','search']) $(`${target==='read'?'reader':target}View`).classList.toggle('hidden',view!==target);
  ['Read','Saved','Search'].forEach(label=>{
    $(`nav${label}`).classList.toggle('active',view===label.toLowerCase());
    $(`mobile${label}`).classList.toggle('active',view===label.toLowerCase());
  });
  if (view==='saved') renderSaved();
  if (view==='search') $('searchInput').focus();
  closeSidebar();
  syncDailyNavigation();
}
function renderSaved() {
  const refs = new Set([...Object.keys(state.highlight),...Object.keys(state.notes).filter(ref=>state.notes[ref]?.trim())]);
  $('savedCount').textContent=refs.size;
  if (!refs.size) { $('savedList').innerHTML=`<div class="empty-collection">${t('Your collection begins with a single verse.')}<br>${t('Highlight or write a note while you read.')}</div>`;return; }
  $('savedList').innerHTML=[...refs].reverse().map(ref=>{
    const parts=parseReference(ref); if (!parts) return '';
    return `<button class="saved-card" data-ref="${escapeHTML(ref)}"><div class="saved-meta"><span class="swatch ${escapeHTML(state.highlight[ref]||'')}"></span>${escapeHTML(displayRef(ref))}</div><div class="saved-text">${escapeHTML(verseExcerpt(parts.book,parts.chapter,parts.verse)||t('Tap to open this passage.'))}</div>${state.notes[ref]?`<div class="saved-note">${escapeHTML(state.notes[ref].slice(0,180))}</div>`:''}</button>`;
  }).join('');
}
function parseReference(input) {
  const text=input.trim();
  const match=text.match(/^(.+?)\s+(\d{1,3})(?:\s*:\s*(\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?)?$/i);
  if (!match) return null;
  const name=match[1].trim();
  const aliases={'psalmul':'Psalms','psalmii':'Psalms','psalm':'Psalms','ps':'Psalms','song of songs':'Song of Solomon'};
  const canonical=state.books.find(b=>fold(b.name)===fold(name)||fold(BOOK_NAMES_RO[b.name])===fold(name)|| b.name.toLowerCase()===aliases[name.toLowerCase()]?.toLowerCase());
  const chapter=Number(match[2]), verse=match[3] ? Number(match[3]) : null;
  if (!canonical || chapter<1 || chapter>canonical.chapters || (verse!==null && (verse<1 || verse>176))) return null;
  const endVerse=match[4]?Number(match[4]):verse;
  if(endVerse!==null&&(endVerse<verse||endVerse>176||endVerse-verse+1>MAX_SELECTED_VERSES))return null;
  return {book:canonical.name,chapter,verse,...(endVerse>verse?{endVerse}:{})};
}
async function navigate(book, chapter, verse = null, endVerse = verse) {
  state.book=book;state.chapter=Number(chapter);showView('read');renderBooks($('bookFilter').value);await loadChapter();
  if (verse!==null&&state.book===book&&state.chapter===Number(chapter)&&displayedMatches()) {
    const isThere=state.verses.some(v=>Number(v.verse)===Number(verse));
    if (isThere) {
      await selectVerse(verse,endVerse);
      const el=document.querySelector(`[data-verse="${Number(verse)}"]`);
      el?.scrollIntoView({behavior:'smooth',block:'center'});
    } else toast(t('Verse not available in this passage preview'));
  }
}
function nextChapter(direction) {
  const position=state.books.findIndex(b=>b.name===state.book),current=state.books[position];
  if (direction === 1) {
    if (state.chapter<current.chapters) navigate(state.book,state.chapter+1);
    else if(position<state.books.length-1) navigate(state.books[position+1].name,1);
  } else {
    if(state.chapter>1)navigate(state.book,state.chapter-1);
    else if(position>0)navigate(state.books[position-1].name,state.books[position-1].chapters);
  }
}
function openPanel() {
  $('studyPanel').classList.add('open');$('mobileBackdrop').classList.add('show');
  $('mobileStudy').classList.add('active');
}
function closePanel() {
  $('studyPanel').classList.remove('open');$('mobileBackdrop').classList.remove('show');
  $('mobileStudy').classList.remove('active');
}
function openSidebar(){closePanel();$('sidebar').classList.add('open');$('mobileBackdrop').classList.add('show')}
function closeSidebar(){$('sidebar').classList.remove('open');if(!$('studyPanel').classList.contains('open'))$('mobileBackdrop').classList.remove('show')}
function switchTab(tab) {
  state.tab=tab;
  for(const name of ['words','meaning','notes']){
    $(`${name}Tab`).classList.toggle('hidden',name!==tab);
    const b=document.querySelector(`[data-tab="${name}"]`);
    b.classList.toggle('active',name===tab);b.setAttribute('aria-selected',String(name===tab));
  }
}
async function selectVerse(number,endVerse=number){
  number=Number(number);endVerse=Number(endVerse);
  if(!Number.isInteger(number)||!Number.isInteger(endVerse)||endVerse<number||endVerse-number>=MAX_SELECTED_VERSES)return;
  const numbers=Array.from({length:endVerse-number+1},(_,i)=>number+i);
  if(numbers.some(n=>!state.verses.some(v=>Number(v.verse)===n)))return toast(t('Verse not available in this passage preview'));
  return updateSelection(numbers,{open:true,keepTab:false});
}
async function updateSelection(numbers,{open=false,keepTab=false}={}){
  if(!displayedMatches())return;
  cancelStudyInteractions();state.selectedVerses=numbers;state.selected=completeSelection(numbers)?numbers[0]:null;
  state.original=null;state.originalLoadingKey=null;state.selectedToken=null;++state.studySerial;
  renderVerses();updateSelectionLabel();renderDailyFlow();
  if(!hasStudySelection()){
    $('studyEmpty').classList.remove('hidden');$('studyContent').classList.add('hidden');
    const caption=$('studyEmpty').querySelector?.('p');
    if(caption)caption.textContent=t(numbers.length?'Select consecutive verses to study this passage.':'Select a verse in the reading pane to see the original Greek, Hebrew or Aramaic, word meanings, and historical context.');
    $('selectedText').textContent='';$('selectedReference').textContent='';
    $('originalContent').innerHTML='';$('meaningContent').innerHTML='';$('noteInput').value='';
    closePanel();if(numbers.length)toast(t('Select consecutive verses to study this passage.'));return;
  }
  $('studyEmpty').classList.add('hidden');$('studyContent').classList.remove('hidden');
  $('selectedReference').textContent=displayReference();$('selectedVersion').textContent=editionAbbreviation();
  $('selectedText').textContent=numbers.map(n=>{
    const text=state.verses.find(v=>Number(v.verse)===n).text;return numbers.length>1?`${n}. ${text}`:text;
  }).join('\n');
  $('noteInput').value=state.notes[refKey()]||'';$('noteStatus').textContent=t('Notes save automatically.');
  renderPalette();if(!keepTab)switchTab('words');
  $('originalHeading').textContent=t('Original text');
  $('originalContent').innerHTML=`<div class="section-loading"><span class="spinner"></span> ${t('Loading original text and word definitions…')}</div>`;
  renderMeaning();
  if(open){openPanel();$('studyScroller').scrollTop=0;}
  else if(compactStudy())closePanel();
  if(open||!compactStudy())await loadSelectedOriginal();
}
function renderPalette(){
  const colors=selectionNumbers().map(n=>state.highlight[refKey(state.book,state.chapter,n)]||'none');
  const color=colors.length&&colors.every(c=>c===colors[0])?colors[0]:null;
  document.querySelectorAll('#highlightPalette button').forEach(btn=>btn.classList.toggle('active',color===btn.dataset.color));
}
// Supplied source parts keep their parent token identity; no re-tokenization or AI guessing.
Object.assign(ROMANIAN,{'Source parts':'Componentele sursei','Joined source words':'Cuvinte unite în sursă','This source entry joins several words. Select a part for its own definition.':'Această intrare unește mai multe cuvinte. Selectează o componentă pentru definiția ei.','Open the complete source entry for contextual study':'Deschide intrarea completă pentru studiul în context'});
function hasJoinedSourceParts(word){return /־/u.test(word?.surface||'')&&Array.isArray(word.parts)&&word.parts.length>1;}
function sourcePart(index,partIndex){
 if(!Number.isInteger(index)||!Number.isInteger(partIndex)||index<0||partIndex<0)return null;
 const word=state.original?.words?.[index];const part=word?.parts?.[partIndex];return part&&typeof part.surface==='string'&&part.surface?part:null;
}
function renderSourceParts(word,index,isHebrew){
 if(!Array.isArray(word.parts)||!word.parts.length)return '';
 return `<div class="word-parts"><p class="word-parts-heading">${escapeHTML(t(hasJoinedSourceParts(word)?'Joined source words':'Source parts'))}</p>${word.parts.map((part,j)=>{
  if(!part||typeof part.surface!=='string'||!part.surface)return '';
  const entry=state.original?.lexicon?.[part.strong]||{};
  const gloss=part.gloss||entry.gloss||'';
  return `<button type="button" class="word-row word-part-row" id="word-part-token-${index}-${j}" data-part-token="${index}" data-part-index="${j}" aria-expanded="false" aria-controls="word-part-detail-${index}-${j}"><div><div class="word-original" ${isHebrew?'dir="rtl"':''}>${escapeHTML(part.surface)}</div><div class="word-translit">${escapeHTML(entry.transliteration||part.strong||'—')}</div></div><div><div class="word-gloss">${escapeHTML(gloss||t('Lexical gloss unavailable'))}</div><div class="word-morph">${escapeHTML([part.strong,part.morph].filter(Boolean).join(' · '))}</div></div></button><div id="word-part-detail-${index}-${j}" class="word-inline-detail word-part-detail hidden" role="region" aria-labelledby="word-part-token-${index}-${j}"></div>`;
 }).join('')}</div>`;
}
function selectWordPart(index,partIndex){
 const part=sourcePart(index,partIndex);if(!part)return;
 wordRequest?.abort();
 const close=state.selectedPart?.token===index&&state.selectedPart?.part===partIndex;
 document.querySelectorAll('.word-inline-detail').forEach(el=>{el.classList.add('hidden');el.innerHTML='';});
 document.querySelectorAll('[data-token], [data-part-token]').forEach(el=>el.setAttribute('aria-expanded','false'));
 state.selectedToken=null;state.selectedPart=null;if(close)return;
 const detail=$(`word-part-detail-${index}-${partIndex}`),button=$(`word-part-token-${index}-${partIndex}`);if(!detail||!button)return;
 const entry=state.original.lexicon?.[part.strong]||{};
 const definition=uiLanguage()==='ro'?(part.romanianDefinition||part.gloss||'O definiție completă nu este disponibilă pentru această componentă.'):(entry.definition||part.gloss||t('A full lexicon definition is unavailable for this token.'));
 detail.innerHTML=`<div class="word-detail"><strong>${escapeHTML(part.surface)}${entry.transliteration?' ('+escapeHTML(entry.transliteration)+')':''}</strong><div>${escapeHTML(definition)}</div><p class="word-part-source">${escapeHTML([part.strong,part.morph].filter(Boolean).join(' · '))}</p><button type="button" class="secondary-btn" data-part-context="${index}">${escapeHTML(t('Open the complete source entry for contextual study'))}</button></div>`;
 detail.classList.remove('hidden');button.setAttribute('aria-expanded','true');state.selectedPart={token:index,part:partIndex};button.scrollIntoView?.({behavior:'auto',block:'nearest'});
}

function renderOriginal() {
  const orig=state.original;if(!orig)return;
  state.selectedToken=null;state.selectedPart=null;
  const isHebrew=['Hebrew','Aramaic','Hebrew / Aramaic'].includes(orig.language);
  $('originalHeading').textContent=t(['Greek','Hebrew','Aramaic','Hebrew / Aramaic'].includes(orig.language)?orig.language+' original':'Original text');
  const words=(orig.words||[]).map((w,i)=>{
    const entry=orig.lexicon?.[w.strong]||{};
    const joined=hasJoinedSourceParts(w);
    const gloss=joined?w.parts.map(p=>p.gloss||orig.lexicon?.[p.strong]?.gloss||'').filter(Boolean).join(' · ')||w.gloss||entry.gloss||'':w.gloss||entry.gloss||'';
    const languageNote=orig.language==='Hebrew / Aramaic'&&w.sourceLanguage?` · ${t(w.sourceLanguage+' original')}`:'';
    const parts=''; // Parts have independently selectable rows below the source token.
    const boundary=orig.isPassage&&(i===0||orig.words[i-1].verse!==w.verse)?`<div class="source-label passage-word-label">${escapeHTML(displayReference(state.book,state.chapter,w.verse))}</div>`:'';
    return `${boundary}<div class="word-item"><button type="button" class="word-row" id="word-token-${i}" data-token="${i}" aria-expanded="false" aria-controls="word-detail-${i}"><div><div class="word-original" ${isHebrew?'dir="rtl"':''}>${escapeHTML(w.surface)}</div><div class="word-translit">${escapeHTML(entry.transliteration||w.strong||'—')}</div></div><div><div class="word-gloss">${escapeHTML(gloss||t('Lexical gloss unavailable'))}</div><div class="word-morph">${escapeHTML([w.strong,w.morph].filter(Boolean).join(' · ')+parts+languageNote)}</div></div></button><div id="word-detail-${i}" class="word-inline-detail hidden" role="region" aria-labelledby="word-token-${i}"></div>${renderSourceParts(w,i,isHebrew)}</div>`;
  }).join('');
  const attribution=(orig.attribution||[]).map(a=>{
    try{if(new URL(a.url).protocol==='https:')return `<a href="${escapeHTML(a.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(a.name||a.id)}</a> (${escapeHTML(a.license||'')})`;}catch{}
    return escapeHTML(a.name||a.id);
  }).join(' · ');
  $('originalContent').innerHTML=`<div class="original-text${orig.isPassage?' passage-original':''}" ${isHebrew?'dir="rtl"':''}>${escapeHTML(orig.text)}</div><div class="source-label">${escapeHTML(orig.edition)} · ${t('Tap any word for its lexicon details.')}</div>${orig.annotationNotice?`<div class="source-label">${escapeHTML(orig.annotationNotice)}</div>`:''}<div class="word-table">${words||`<p class="source-label">${t('No morphological tags were returned for this verse.')}</p>`}</div><div class="source-credit">${t('Text and lexical data:')} ${attribution||'Bible API / eBible.org'}. ${t('Different manuscript editions may have variant readings.')}</div>`;
}
function selectToken(index) {
  wordRequest?.abort();
  const word=state.original?.words?.[index];if(!word||!Number.isInteger(index))return;
  const close=state.selectedToken===index;state.selectedPart=null;
  document.querySelectorAll('.word-inline-detail').forEach(el=>{el.classList.add('hidden');el.innerHTML='';});
  document.querySelectorAll('[data-token], [data-part-token]').forEach(el=>el.setAttribute('aria-expanded','false'));
  state.selectedToken=null;if(close)return;
  const entry=state.original.lexicon?.[word.strong]||{};
  const detail=$(`word-detail-${index}`),button=$(`word-token-${index}`);if(!detail||!button)return;
  const definition=uiLanguage()==='ro'?(word.romanianDefinition||word.gloss||'O definiție completă nu este disponibilă pentru acest cuvânt.'):(entry.definition||word.gloss||t('A full lexicon definition is unavailable for this token.'));
  detail.innerHTML=`${hasJoinedSourceParts(word)?`<p class="word-part-source">${escapeHTML(t('This source entry joins several words. Select a part for its own definition.'))}</p>`:''}<div class="word-detail"><strong>${escapeHTML(word.surface)} ${entry.transliteration?`(${escapeHTML(entry.transliteration)})`:''}</strong><div>${escapeHTML(definition)}</div>${entry.partOfSpeech?`<div>${uiLanguage()==='ro'?'Parte de vorbire':'Part of speech'}: ${escapeHTML(entry.partOfSpeech)}</div>`:''}</div>`;
  detail.classList.remove('hidden');button.setAttribute('aria-expanded','true');state.selectedToken=index;renderWordEnhancement(index);
  button.scrollIntoView?.({behavior:'auto',block:'nearest'});
}
function block(title, content, extra='') {return `<div class="study-block"><h4>${escapeHTML(title)}</h4><p>${escapeHTML(content||t('Not available'))}</p>${extra}</div>`;}
function renderMeaning() {
  const ref=refKey(),key=studyKey(ref),cached=state.studies[key]; const study=(cached&&(uiLanguage()==='en'||cached.language==='ro')?cached:null) || (uiLanguage()==='en'?PREVIEW_COMMENTARY[ref]:null);
  if (!study) {
    $('meaningContent').innerHTML=`<div class="ai-cta"><strong>${state.aiEnabled?t('Explore the original meaning'):t('Add AI-powered historical context')}</strong><p>${state.aiEnabled?t(state.combinedStudy?.enabled?'Study the selected passage, then add sourced background and connections where relevant.':isPassage()?'Study the full selected passage, including its original wording and surrounding context.':'Generate a careful explanation of this verse, including literal translation, literary and first-century context, different interpretations, and cross-references.'):t('The word-by-word original text is available from the Scripture source. To generate in-depth context for any passage, add your OpenAI API key to the server environment.')}</p>${state.aiEnabled?`<button class="primary-btn" id="generateStudy">✦ &nbsp; ${t('Generate verse study')}</button>`:`<span class="source-label">${t('See README.md for optional AI setup.')}</span>`}</div>`;
    return;
  }
  let html='';
  if(uiLanguage()==='en'&&PREVIEW_COMMENTARY[ref] && !state.studies[key]) html=`<div class="source-label">${t('Included example commentary · not an AI-generated manuscript analysis')}</div>`;
  if(state.studies[key]) html=`<div class="source-label">${t('AI-generated study · verify interpretive claims with trusted commentaries.')}</div>`;
  html+=combinedSlots(study,'Progress');
  html+=block(t('A direct translation'),study.literalTranslation)+block(t('What the author is saying'),study.overview);
  if(study.keyPhrases?.length){html+=`<div class="study-block"><h4>${t('Key expressions')}</h4>`;for(const p of study.keyPhrases){html+=`<div class="phrase-card"><strong>${escapeHTML(p.original)}</strong><small>${escapeHTML(p.transliteration)}</small><p><b>${escapeHTML(p.meaning)}</b> — ${escapeHTML(p.significance)}</p></div>`;}html+='</div>';}
  html+=block(t('Historical setting'),study.historicalContext,combinedSlots(study,'Historical'))+block(t('Literary context'),study.literaryContext);
  if(study.interpretations?.length)html+=`<div class="study-block"><h4>${t('Interpretations & nuances')}</h4><ul>${study.interpretations.map(x=>`<li>${escapeHTML(x)}</li>`).join('')}</ul></div>`;
  if(study.crossReferences?.length||combinedSlots(study,'Connections'))html+=`<div class="study-block"><h4>${t('Connected Scripture')}</h4>${(study.crossReferences||[]).map(x=>`<button class="crossref" data-ref="${escapeHTML(x.reference)}"><strong>${escapeHTML(displayRef(x.reference))} →</strong><p>${escapeHTML(x.connection)}</p></button>`).join('')}${combinedSlots(study,'Connections')}</div>`;
  html+=block(t('Reflect & apply'),study.application)+block(t('Textual / translation notes'),study.textualNotes);
  if(state.aiEnabled)html+=`<button id="generateStudy" class="primary-btn"><span>✧</span> ${state.studies[key]?t('Regenerate explanation'):t('Generate fuller explanation')}</button>`;
  html+=`<p class="ai-disclaimer">${t('Lexicon glosses are not automatically a complete contextual translation. AI commentary may contain mistakes and should be checked against the text and reputable biblical scholarship.')}</p>`;
  $('meaningContent').innerHTML=html;mountPassageChat(study);if(state.combinedStudy?.enabled)renderCombinedStudy(study);else mountScriptureBackground(study);
}
let studyGeneration=0;const studyGenerations=new Map();
async function generateStudy() {
  if(!state.aiEnabled)return toast(t('Add an API key on the server to enable AI studies'));
  if(!hasStudySelection())return;
  cancelStudyInteractions();const passage=isPassage();
  if(passage&&!state.passageSupported)return toast(t('Update the study server to generate passage studies.'));
  const generation=++studyGeneration;
  const button=$('generateStudy'),ref=refKey(),key=studyKey(ref),serial=state.studySerial,translation=state.translation,endVerse=selectionNumbers().at(-1);
  studyGenerations.set(key,generation);
  if(studyGenerations.size>120)studyGenerations.delete(studyGenerations.keys().next().value);
  if(button){button.disabled=true;button.textContent=t('Creating study…');}
  try {
    const data=await api('/api/study',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({book:state.book,chapter:state.chapter,verse:state.selected,...(passage?{endVerse}:{}),translation})});
    if(data.language!==(translation==='ntr'?'ro':'en'))throw new Error(t('An error occurred. Check your connection and try again.'));
    if(passage&&data.reference!==ref)throw new Error(t('Update the study server to generate passage studies.'));
    if(generation!==studyGenerations.get(key))return;
    state.studies[key]=data;saveJSON('sela.studies',state.studies);
    if(serial===state.studySerial){renderMeaning();if(state.combinedStudy?.enabled)void loadCombinedStudy();}
    toast(t('Study ready'));
  } catch(error){if(generation!==studyGenerations.get(key)||serial!==state.studySerial)return;toast(`${t('Study unavailable')}: ${errorText(error)}`);if(button){button.disabled=false;button.textContent=t('Try again');}}
}
async function performSearch(query) {
  const term=query.trim();if(!term){toast(t('Enter a reference or a word'));return;}
  const ref=parseReference(term);
  if(ref){await navigate(ref.book,ref.chapter,ref.verse,ref.endVerse);return;}
  const translation=state.translation;
  $('searchResults').innerHTML=`<div class="loading-passage"><span class="spinner"></span> ${t('Searching Scripture…')}</div>`;
  translationCredits(null,'searchCredit');
  try {
    const result=await api(`/api/search?${new URLSearchParams({q:term,translation})}`);
    if(translation!==state.translation)return;
    const verses=result.results||[];
    $('searchResults').innerHTML=`<div class="result-count">${Number(result.total||verses.length)} ${t('matching verses in')} ${escapeHTML(result.editionName||translation.toUpperCase())} ${result.total_capped?t('(showing first results)'):''}</div>`+
      (verses.length?verses.map(item=>{
        const name=item.book_name||item.book||t('Unknown'),reference=`${name} ${item.chapter}:${item.verse}`;
        return `<button class="result-card" data-ref="${escapeHTML(reference)}"><div class="saved-meta">${escapeHTML(displayReference(name,item.chapter,item.verse))}</div><div class="result-text">${escapeHTML(item.text||t('Open verse'))}</div></button>`;
      }).join(''):`<div class="empty-collection">${t('No verses found. Try another phrase.')}</div>`);
    translationCredits(result,'searchCredit');
  }catch(error){if(translation===state.translation)$('searchResults').innerHTML=`<div class="status-note">${escapeHTML(errorText(error))}</div>`;}
}
function bindEvents() {
  $('navAbout')?.addEventListener('click',openAbout);
  $('readerNotice').addEventListener('click',e=>{const action=e.target.closest('[data-reader-action]');if(!action||action.disabled)return;if(action.dataset.readerAction==='choose')$('translationSelect').focus();else void loadChapter();});
  window.addEventListener('online',()=>{void refreshTranslationStatus();});window.addEventListener('offline',()=>{guidedCapability(null);releaseLive=false;renderRelease();});
  $('bookFilter').addEventListener('input',e=>renderBooks(e.target.value));
  $('bookList').addEventListener('click',e=>{const btn=e.target.closest('[data-book]');if(btn)navigate(btn.dataset.book,1);});
  $('bookSelect').addEventListener('change',e=>navigate(e.target.value,1));
  $('chapterSelect').addEventListener('change',e=>navigate(state.book,Number(e.target.value)));
  $('translationSelect').addEventListener('change',e=>{state.translation=e.target.value;saveJSON('sela.translation',state.translation);renderSaved();$('searchResults').innerHTML='';translationCredits(null,'searchCredit');loadChapter();});
  $('prevChapter').addEventListener('click',()=>nextChapter(-1));
  $('nextChapter').addEventListener('click',()=>nextChapter(1));
  $('verseList').addEventListener('click',e=>{const btn=e.target.closest('[data-verse]');if(btn)void toggleVerse(btn.dataset.verse);});
  $('highlightPalette').addEventListener('click',e=>{const btn=e.target.closest('[data-color]');if(!btn||!state.selected)return;for(const n of selectionNumbers()){const ref=refKey(state.book,state.chapter,n);if(btn.dataset.color==='none')delete state.highlight[ref];else state.highlight[ref]=btn.dataset.color;}saveJSON('sela.highlights',state.highlight);renderPalette();renderVerses();renderSaved();toast(btn.dataset.color==='none'?t('Highlight removed'):t('Verse highlighted'));});
  $('copyVerse').addEventListener('click',async()=>{
    if(!hasStudySelection())return;
    const text=`${displayReference()} (${editionAbbreviation()}) — ${$('selectedText').textContent}`;
    try{await copyText(text);toast(t('Verse copied'));}catch{toast(t('Clipboard requires a secure connection'));}
  });
  document.querySelectorAll('.study-tab').forEach(b=>b.addEventListener('click',()=>switchTab(b.dataset.tab)));
  $('originalContent').addEventListener('click',e=>{if(e.target.closest('[data-word-cancel]')){wordRequest?.abort();return;}const explain=e.target.closest('[data-word-explain]');if(explain){void explainWord(Number(explain.dataset.wordExplain));return;}const part=e.target.closest('[data-part-token]');if(part){selectWordPart(Number(part.dataset.partToken),Number(part.dataset.partIndex));return;}const parent=e.target.closest('[data-part-context]');if(parent){selectToken(Number(parent.dataset.partContext));return;}const token=e.target.closest('[data-token]');if(token)selectToken(Number(token.dataset.token));});
  $('meaningContent').addEventListener('click',e=>{if(e.target.closest('#generateStudy')||e.target.closest('[data-combined-renew]'))generateStudy();if(e.target.closest('[data-combined-load]'))void loadCombinedStudy();if(e.target.closest('[data-combined-cancel]')){backgroundRequest?.abort();const session=backgroundSessions.get(backgroundIdentity());if(session){session.pending=false;session.cancelled=true;}renderCombinedStudy(state.studies[studyKey()]);}const ref=e.target.closest('[data-ref]');if(ref){const parsed=parseReference(ref.dataset.ref);if(parsed)navigate(parsed.book,parsed.chapter,parsed.verse,parsed.endVerse);}});
  $('noteInput').addEventListener('input',e=>{if(!state.selected)return;const ref=refKey();if(e.target.value.trim())state.notes[ref]=e.target.value;else delete state.notes[ref];saveJSON('sela.notes',state.notes);$('noteStatus').textContent=t('Saved on this device ✓');$('savedCount').textContent=new Set([...Object.keys(state.highlight),...Object.keys(state.notes)]).size;});
  $('savedList').addEventListener('click',e=>{const btn=e.target.closest('[data-ref]');const ref=btn&&parseReference(btn.dataset.ref);if(ref)navigate(ref.book,ref.chapter,ref.verse,ref.endVerse);});
  $('searchResults').addEventListener('click',e=>{const btn=e.target.closest('[data-ref]');const ref=btn&&parseReference(btn.dataset.ref);if(ref)navigate(ref.book,ref.chapter,ref.verse,ref.endVerse);});
  $('searchForm').addEventListener('submit',e=>{e.preventDefault();performSearch($('searchInput').value);});
  $('dismissBanner').addEventListener('click',()=>{$('insightBanner').classList.add('hidden');localStorage.setItem('sela.bannerDismissed','true');});
  $('fontButton').addEventListener('click',()=>{state.fontSize=state.fontSize>=24?17:state.fontSize+1;document.documentElement.style.setProperty('--reader-font',`${state.fontSize}px`);localStorage.setItem('sela.fontsize',state.fontSize);toast(`${t('Verse text:')} ${state.fontSize}px`);});
  $('navRead').addEventListener('click',()=>{showView('read');setDailyVisible(false);});$('navSaved').addEventListener('click',()=>showView('saved'));$('navSearch').addEventListener('click',()=>showView('search'));
  $('mobileRead').addEventListener('click',()=>{showView('read');setDailyVisible(false);closePanel();});$('mobileSaved').addEventListener('click',()=>{showView('saved');closePanel();});$('mobileSearch').addEventListener('click',()=>{showView('search');closePanel();});
  $('searchButton').addEventListener('click',()=>{closePanel();showView('search');});
  $('mobileStudy').addEventListener('click',()=>{void openSelectedStudy();});
  $('closeStudy').addEventListener('click',closePanel);
  $('menuButton').addEventListener('click',openSidebar);
  $('mobileBackdrop').addEventListener('click',()=>{closePanel();closeSidebar();});
  window.addEventListener('keydown',e=>{if(e.key==='Escape'){closePanel();closeSidebar();}});
}
async function init(){
  document.documentElement.style.setProperty('--reader-font',`${state.fontSize}px`);
  $('insightBanner').classList.toggle('hidden',localStorage.getItem('sela.bannerDismissed')==='true');
  bindEvents();
  $('chapterTitle').textContent=t('Opening Scripture…');$('topReference').textContent=t('Opening Scripture…');
  try{
    const [books]=await Promise.all([api('/api/books'),refreshTranslationStatus()]);
    if(books.books?.length)state.books=books.books;
  }catch{ /* The included book catalogue and sample verses permit a simple offline preview. */ }
  if(!Object.hasOwn(editionNames,state.translation)||!state.translations.some(e=>e.id===state.translation))state.translation=state.translation==='vdc'&&state.translations.some(e=>e.id==='ntr'&&e.available)?'ntr':'web';
  saveJSON('sela.translation',state.translation);
  renderTranslationOptions();
  $('bookSelect').innerHTML=state.books.map(b=>`<option value="${escapeHTML(b.name)}">${escapeHTML(b.name)}</option>`).join('');
  initDaily();initGuided();
  if(state.studySerial===0){const location=initialReadingLocation();state.book=location.book;state.chapter=location.chapter;}
  renderBooks();updateNavigation();$('savedCount').textContent=new Set([...Object.keys(state.highlight),...Object.keys(state.notes)]).size;
  await loadChapter();
  const refresh=()=>{void refreshTranslationStatus().finally(()=>setTimeout(refresh,60000));};
  setTimeout(refresh,60000);
}
// BEGIN SELA STUDY UI
// Shared interaction UI, embedded identically in the browser and bundled reader.
Object.assign(ROMANIAN,{
  'Short gloss':'Glosare scurtă','Meaning in this verse':'Sensul în acest verset',
  'Other documented senses':'Alte sensuri documentate','Translation alternatives here':'Variante de traducere aici',
  'Explain this word in context':'Explică acest cuvânt în context','Explaining…':'Se explică…',
  'Cancel':'Anulează','Try again':'Reîncearcă','Sources used':'Surse folosite',
  'Source lexical record':'Înregistrarea lexicală a sursei','English lexical aid':'Ajutor lexical în engleză',
  'Dictionary transliteration; correspondence to the surface form is not independently verified.':'Transliterare din dicționar; corespondența cu forma din text nu este verificată independent.',
  'Surface form':'Forma din text','Lemma':'Lema','Morphology':'Morfologie',
  'No separate documented senses were supplied. The available lexical record is shown above.':'Nu au fost furnizate sensuri documentate separat. Înregistrarea lexicală disponibilă apare mai sus.',
  'No further renderings are supported by this explanation.':'Această explicație nu oferă alte variante susținute.',
  'Ask about this passage':'Întreabă despre acest pasaj','Your question':'Întrebarea ta',
  'Ask a question about the passage or its generated study…':'Pune o întrebare despre pasaj sau despre studiul generat…',
  'Related Scripture (optional)':'Trimitere biblică suplimentară (opțional)',
  'For example, John 1:1-3':'De exemplu, Ioan 1:1-3',
  'Ask':'Întreabă','Answering…':'Se răspunde…','Clear conversation':'Șterge conversația',
  'Save to notes':'Salvează în notițe','Saved to notes':'Salvat în notițe',
  'Conversation stays in memory until you clear it or reload. Only answers you save are added to your notes. Questions and relevant study context are sent to the study service.':'Conversația rămâne în memorie până o ștergi sau reîncarci aplicația. Doar răspunsurile salvate explicit sunt adăugate în notițe. Întrebările și contextul relevant sunt trimise serviciului de studiu.',
  'Explain the main point more simply.':'Explică mai simplu ideea principală.',
  'How does the surrounding passage help explain this?':'Cum ajută contextul pasajului la înțelegerea lui?',
  'What in the text supports this interpretation?':'Ce anume din text susține această interpretare?',
  'Regenerate this study to enable passage chat.':'Regenerează studiul pentru a activa conversația despre pasaj.',
  'Update the study server to use this feature.':'Actualizează serverul de studiu pentru a folosi această funcție.',
  'The answer was not saved. Your existing notes are unchanged.':'Răspunsul nu a fost salvat. Notițele existente rămân neschimbate.',
  'Read retrieved text':'Citește textul preluat','SELA release':'Versiunea SELA',
  'Last verified service release':'Ultima versiune verificată a serviciului',
  'Bundled release; service version not verified':'Versiunea inclusă; versiunea serviciului nu este verificată',
  'Current service release':'Versiunea curentă a serviciului'
});
const wordExplanations=new Map(),wordPending=new Map(),chatSessions=new Map();
let wordRequest=null,chatRequest=null;
let verifiedRelease=savedJSON('sela.serviceRelease.v1',null);
if(!verifiedRelease||!/^\d+\.\d+\.\d+$/u.test(verifiedRelease.version)||!Number.isFinite(verifiedRelease.time)||Date.now()-verifiedRelease.time>7*24*60*60_000)verifiedRelease=null;
let releaseLive=false;
function renderRelease(){
  const version=verifiedRelease?.version||SELA_RELEASE.version;
  const description=releaseLive?'Current service release':verifiedRelease?'Last verified service release':'Bundled release; service version not verified';
  document.querySelectorAll('[data-sela-release]').forEach(el=>{
    el.textContent='v'+version;el.setAttribute('aria-label',`${t('SELA release')} ${version}. ${t(description)}`);
    el.title=t(description);
  });
}
function acceptRelease(status){
  if(status?.ready===true&&/^\d+\.\d+\.\d+$/u.test(status.version)&&typeof status.release==='string'&&status.release.startsWith('sela-'+status.version)){
    verifiedRelease={version:status.version,time:Date.now()};releaseLive=true;
    try{localStorage.setItem('sela.serviceRelease.v1',JSON.stringify(verifiedRelease));}catch{}
  }else releaseLive=false;
  state.contextualWords=status?.studyCapabilities?.contextualWords===true;
  state.passageChat=status?.studyCapabilities?.passageChat===true;
  const priorCombined=state.combinedStudy;state.combinedStudy=status?.studyCapabilities?.combinedStudy;
  if(priorCombined?.enabled!==state.combinedStudy?.enabled){backgroundRequest?.abort();backgroundSessions.clear();}
  const priorBackground=state.scriptureBackground;
  state.scriptureBackground=status?.studyCapabilities?.scriptureBackground;
  if(!state.scriptureBackground?.enabled||priorBackground?.sourceRevision!==state.scriptureBackground?.sourceRevision){backgroundRequest?.abort();backgroundSessions.clear();$('scriptureBackground')?.remove();}
  guidedCapability(status?.studyCapabilities?.guidedStudy);
  renderRelease();
  if(priorCombined?.enabled!==state.combinedStudy?.enabled&&hasStudySelection())renderMeaning();
}
function cancelStudyInteractions(){
  wordRequest?.abort();wordRequest=null;chatRequest?.abort();chatRequest=null;backgroundRequest?.abort();backgroundRequest=null;
}
function safeEvidence(evidence){
  if(!Array.isArray(evidence)||!evidence.length)return '';
  return `<details class="evidence-list"><summary>${t('Sources used')}</summary>${evidence.map((s,i)=>{
    const credits=(s.attribution||[]).map(a=>{
      let url;try{if(new URL(a.url).protocol==='https:')url=a.url;}catch{}
      return url?`<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(a.name||a.id||t('Source'))}</a> ${escapeHTML(a.license||'')}`:escapeHTML(a.name||a.id||'');
    }).join(' · ');
    return `<div class="evidence-record"><strong>[${i+1}] ${escapeHTML(displayRef(s.reference||''))}</strong><small>${escapeHTML(s.edition||s.identifier||'')} · ${escapeHTML(s.id)}</small><p dir="auto">${escapeHTML(s.text||'')}</p><small>${credits}</small></div>`;
  }).join('')}</details>`;
}
function wordIdentity(index){
  const word=state.original?.words?.[index];if(!word)return null;
  const verse=Number(word.verse||state.selected);
  const tokenIndex=state.original.isPassage?state.original.words.slice(0,index).filter(w=>Number(w.verse)===verse).length:index;
  return {key:JSON.stringify([state.book,state.chapter,verse,state.translation,state.original.edition,tokenIndex,word.surface,word.morph]),verse,tokenIndex,surface:word.surface};
}
function renderWordEnhancement(index){
  const detail=$(`word-detail-${index}`),identity=wordIdentity(index),word=state.original?.words?.[index];
  if(!detail||!identity||state.selectedToken!==index)return;
  detail.querySelector('.contextual-word')?.remove();
  const data=wordExplanations.get(identity.key);
  const section=document.createElement('div');section.className='contextual-word';
  let html=`<h5>${t('Short gloss')}</h5><p>${escapeHTML(word.gloss||t('Lexical gloss unavailable'))}</p>`;
  const parts=[[t('Surface form'),word.surface],[t('Lemma'),word.lemma],[t('Morphology'),word.morph]].filter(([,v])=>v);
  html+=`<p class="source-label">${parts.map(([k,v])=>`${escapeHTML(k)}: ${escapeHTML(v)}`).join(' · ')}</p>`;
  if(state.original.lexicon?.[word.strong]?.transliteration)html+=`<p class="source-label">${t('Dictionary transliteration; correspondence to the surface form is not independently verified.')}</p>`;
  if(data){
    html+=`<h5>${t('Meaning in this verse')}</h5><p>${escapeHTML(data.meaning)}</p>`;
    html+=`<h5>${t('Other documented senses')}</h5>`;
    if(data.lexicalRecord?.definition)html+=`<details><summary>${t('Source lexical record')}${uiLanguage()==='ro'?' · '+t('English lexical aid'):''}</summary><p>${escapeHTML(data.lexicalRecord.definition)}</p></details>`;
    html+=`<p class="source-label">${t('No separate documented senses were supplied. The available lexical record is shown above.')}</p>`;
    html+=`<h5>${t('Translation alternatives here')}</h5>`+(data.alternatives.length?data.alternatives.map(a=>`<p><strong>${escapeHTML(a.rendering)}</strong> — ${escapeHTML(a.reason)}</p>`).join(''):`<p>${t('No further renderings are supported by this explanation.')}</p>`);
    html+=safeEvidence(data.evidence);
  }else{
    html+=`<h5>${t('Meaning in this verse')}</h5>`;
    if(state.aiEnabled&&state.contextualWords)html+=`<button type="button" class="secondary-btn" data-word-explain="${index}" ${wordPending.has(identity.key)?'disabled':''}>${wordPending.has(identity.key)?t('Explaining…'):t('Explain this word in context')}</button>`;
    else html+=`<p class="source-label">${t(state.aiEnabled?'Update the study server to use this feature.':'Add an API key on the server to enable AI studies')}</p>`;
    if(wordPending.has(identity.key))html+=` <button type="button" class="secondary-btn" data-word-cancel>${t('Cancel')}</button>`;
    html+=`<p class="interaction-error" role="status"></p>`;
  }
  section.innerHTML=html;detail.append(section);
}
async function explainWord(index){
  const identity=wordIdentity(index);if(!identity||!state.contextualWords||!state.aiEnabled||wordPending.has(identity.key))return;
  wordRequest?.abort();const controller=new AbortController();wordRequest=controller;
  const serial=state.studySerial,translation=state.translation;
  wordPending.set(identity.key,true);renderWordEnhancement(index);
  try{
    const data=await api('/api/word-study',{method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,
      body:JSON.stringify({book:state.book,chapter:state.chapter,verse:identity.verse,translation,tokenIndex:identity.tokenIndex})});
    if(controller.signal.aborted||serial!==state.studySerial||translation!==state.translation||data.surface!==identity.surface||data.tokenIndex!==identity.tokenIndex||data.language!==(translation==='ntr'?'ro':'en'))return;
    if(wordExplanations.size>=100)wordExplanations.delete(wordExplanations.keys().next().value);
    wordExplanations.set(identity.key,data);
  }catch(error){
    if(!controller.signal.aborted&&serial===state.studySerial&&state.selectedToken===index){
      const el=$(`word-detail-${index}`)?.querySelector('.interaction-error');if(el)el.textContent=errorText(error);
      toast(errorText(error));
    }
  }finally{
    wordPending.delete(identity.key);if(wordRequest===controller)wordRequest=null;
    if(serial===state.studySerial&&state.selectedToken===index)renderWordEnhancement(index);
  }
}
function chatIdentity(study=state.studies[studyKey()]){
  return study?.chatContext&&study?.studyRevision?JSON.stringify([studyKey(),uiLanguage(),study.studyRevision]):null;
}
function chatSession(id){
  if(!chatSessions.has(id)){
    if(chatSessions.size>=8)chatSessions.delete(chatSessions.keys().next().value);
    chatSessions.set(id,{messages:[],draft:'',related:'',pending:false,error:'',saved:[]});
  }
  return chatSessions.get(id);
}
function mountPassageChat(study){
  if(!state.aiEnabled||!study||study!==state.studies[studyKey()])return;
  const host=document.createElement('section');host.className='passage-chat';host.id='passageChat';host.setAttribute('aria-labelledby','passageChatHeading');
  const id=chatIdentity(study);
  if(!state.passageChat||!id){host.innerHTML=`<h4 id="passageChatHeading">${t('Ask about this passage')}</h4><p class="source-label">${t(state.passageChat?'Regenerate this study to enable passage chat.':'Update the study server to use this feature.')}</p>`;}
  else{
    const session=chatSession(id);
    const suggestions=['Explain the main point more simply.','How does the surrounding passage help explain this?','What in the text supports this interpretation?'];
    host.innerHTML=`<h4 id="passageChatHeading">${t('Ask about this passage')}</h4><p class="source-label">${t('Conversation stays in memory until you clear it or reload. Only answers you save are added to your notes. Questions and relevant study context are sent to the study service.')}</p><div class="chat-messages" role="log" aria-live="polite">${session.messages.map((m,i)=>m.role==='user'?`<div class="chat-question"><strong>${escapeHTML(m.content)}</strong></div>`:`<div class="chat-answer">${m.paragraphs.map(p=>`<p>${escapeHTML(p.text)}</p>`).join('')}${safeEvidence(m.evidence)}<button type="button" class="secondary-btn" data-chat-save="${i}" ${session.saved.includes(i)?'disabled':''}>${t(session.saved.includes(i)?'Saved to notes':'Save to notes')}</button></div>`).join('')}</div><div class="chat-suggestions">${!session.messages.length?suggestions.map((s,i)=>`<button type="button" class="secondary-btn" data-chat-suggestion="${i}">${escapeHTML(t(s))}</button>`).join(''):''}</div><form id="passageChatForm"><label for="chatQuestion">${t('Your question')}</label><textarea id="chatQuestion" maxlength="2000" rows="3" required placeholder="${escapeHTML(t('Ask a question about the passage or its generated study…'))}" ${session.pending?'disabled':''}>${escapeHTML(session.draft)}</textarea><label for="chatRelated">${t('Related Scripture (optional)')}</label><input id="chatRelated" maxlength="100" placeholder="${escapeHTML(t('For example, John 1:1-3'))}" value="${escapeHTML(session.related)}" ${session.pending?'disabled':''}><div class="chat-actions"><button type="submit" class="primary-btn" ${session.pending?'disabled':''}>${t(session.pending?'Answering…':'Ask')}</button>${session.pending?`<button type="button" class="secondary-btn" data-chat-cancel>${t('Cancel')}</button>`:''}<button type="button" class="secondary-btn" data-chat-clear>${t('Clear conversation')}</button></div><p class="interaction-error" role="status">${escapeHTML(session.error)}</p></form>`;
    host.querySelector('#passageChatForm').addEventListener('submit',e=>{e.preventDefault();void askPassage();});
    host.querySelector('#chatQuestion').addEventListener('input',e=>{session.draft=e.target.value;});
    host.querySelector('#chatRelated').addEventListener('input',e=>{session.related=e.target.value;});
    host.addEventListener('click',e=>{
      const suggestion=e.target.closest('[data-chat-suggestion]');if(suggestion){session.draft=t(suggestions[Number(suggestion.dataset.chatSuggestion)]);const q=$('chatQuestion');q.value=session.draft;q.focus();}
      if(e.target.closest('[data-chat-cancel]')){chatRequest?.abort();session.pending=false;mountChatAgain();}
      if(e.target.closest('[data-chat-clear]')){chatRequest?.abort();chatSessions.delete(id);mountChatAgain();}
      const save=e.target.closest('[data-chat-save]');if(save)saveChatAnswer(Number(save.dataset.chatSave));
    });
  }
  $('passageChat')?.remove();$('meaningContent').append(host);
}
function mountChatAgain(){mountPassageChat(state.studies[studyKey()]);}
async function askPassage(){
  const study=state.studies[studyKey()],id=chatIdentity(study);if(!id||!state.passageChat||!state.aiEnabled)return;
  const session=chatSession(id);if(session.pending)return;
  const question=($('chatQuestion')?.value??session.draft).trim();if(!question||question.length>2000)return;
  session.draft=question;session.related=$('chatRelated')?.value?.trim()||'';
  // Keep a small number of complete turns. Server applies the same bounds.
  let history=session.messages.slice(-8).map(m=>({role:m.role,content:m.content.slice(0,4500)}));
  while(JSON.stringify(history).length>18000)history=history.slice(2);
  const controller=new AbortController();chatRequest?.abort();chatRequest=controller;session.pending=true;session.error='';
  const serial=state.studySerial,reference=refKey(),translation=state.translation;
  const body={book:state.book,chapter:state.chapter,verse:state.selected,endVerse:selectionNumbers().at(-1),translation,study:state.combinedStudy?.enabled&&combinedData(study)?.combinedContext?{...coreStudy(study),backgroundStudy:combinedData(study)}:coreStudy(study),question,history,...(session.related?{relatedReference:session.related}:{})};
  mountChatAgain();
  try{
    const data=await api('/api/study-chat',{method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,body:JSON.stringify(body)});
    if(controller.signal.aborted||serial!==state.studySerial||id!==chatIdentity()||data.studyRevision!==study.studyRevision||data.reference!==reference||data.language!==(translation==='ntr'?'ro':'en'))return;
    if(state.combinedStudy?.enabled&&data.backgroundContextStatus==='invalid-or-expired'){
      const backgroundId=backgroundIdentity(study);delete combinedSaved[backgroundId];
      backgroundSessions.set(backgroundId,{pending:false,data:null,unavailable:true});saveJSON('sela.studyBackground.v1',combinedSaved);renderCombinedStudy(study);
    }
    session.messages.push({role:'user',content:question},{role:'assistant',content:data.paragraphs.map(p=>p.text).join('\n\n'),paragraphs:data.paragraphs,evidence:data.evidence});
    if(session.messages.length>20){session.messages.splice(0,2);session.saved=session.saved.filter(i=>i>=2).map(i=>i-2);}
    session.draft='';session.related='';
  }catch(error){if(!controller.signal.aborted&&id===chatIdentity())session.error=errorText(error);}
  finally{
    session.pending=false;if(chatRequest===controller)chatRequest=null;
    if(serial===state.studySerial&&id===chatIdentity()&&chatSessions.get(id)===session)mountChatAgain();
  }
}
function saveChatAnswer(index){
  const id=chatIdentity();if(!id)return;const session=chatSession(id),message=session.messages[index];
  if(message?.role!=='assistant'||session.saved.includes(index))return;
  const previous=state.notes[refKey()]||'';
  const sources=(message.evidence||[]).map(s=>`${s.reference||s.id} — ${s.edition||s.identifier||''}\n${s.text||''}`).join('\n\n');
  const addition=`${displayReference()} (${editionAbbreviation()})\n${session.messages[index-1]?.content||''}\n\n${message.content}${sources?'\n\n'+t('Sources used')+':\n'+sources:''}`;
  const next={...state.notes,[refKey()]:previous+(previous?'\n\n':'')+addition};
  try{localStorage.setItem('sela.notes',JSON.stringify(next));}
  catch{toast(t('The answer was not saved. Your existing notes are unchanged.'));return;}
  state.notes=next;session.saved.push(index);$('noteInput').value=next[refKey()];renderSaved();mountChatAgain();toast(t('Saved to notes'));
}

// END SELA STUDY UI

// BEGIN SELA DAILY
// SELA 1.2: authored reading prompts, not quotations or generated Bible text.
// Each entry links yesterday's lesson to today's focus and two further readings.
const pair=(en,ro)=>({en,ro});
const link=(reference,en,ro)=>({reference,...pair(en,ro)});
const DAILY_PLAN_ID='spiritual-growth-v1';
const DAILY_THEMES=[
  pair('Rooted in Christ','Înrădăcinați în Hristos'),
  pair('A renewed mind','O minte înnoită'),
  pair('Christlike character','Un caracter asemenea lui Hristos'),
  pair('Faith in action','Credința în acțiune')
];
const DAILY_PLAN=[
  {
    reference:'John 15:5',title:pair('Begin by abiding','Începe prin a rămâne în Hristos'),
    bridge:pair('Our path begins with Jesus: spiritual fruit grows from remaining in him. Revisit this foundation throughout the coming weeks.','Drumul nostru începe cu Isus: rodirea spirituală izvorăște din rămânerea în El. Revino la această temelie pe parcursul săptămânilor următoare.'),
    question:pair('What does depending on Jesus look like in one ordinary part of your day?','Cum arată dependența de Isus într-un lucru obișnuit din ziua ta?'),
    practice:pair('Pause before your next task and ask Jesus to shape your motives and actions.','Oprește-te înainte de următoarea activitate și roagă-L pe Isus să-ți călăuzească motivațiile și faptele.'),
    links:[link('Psalms 1:3','A tree nourished by water pictures a rooted life.','Pomul hrănit de apă ilustrează o viață înrădăcinată.'),link('Colossians 2:7','Being rooted in Christ leads to growth and gratitude.','Înrădăcinarea în Hristos duce la creștere și recunoștință.')]
  },
  {
    reference:'Ephesians 2:8',title:pair('Receive grace','Primește harul'),
    bridge:pair('Yesterday we began with dependence on Christ. Today grace reminds us that our relationship with God begins with his gift.','Ieri am început cu dependența de Hristos. Astăzi, harul ne amintește că relația noastră cu Dumnezeu începe cu darul Lui.'),
    question:pair('Where are you trying to earn what God gives by grace?','Unde încerci să câștigi ceea ce Dumnezeu dă prin har?'),
    practice:pair('Thank God for one gift you could not earn; read verses 8–10 together.','Mulțumește-I lui Dumnezeu pentru un dar pe care nu l-ai putea câștiga; citește împreună versetele 8–10.'),
    links:[link('Romans 3:24','Justification is described as a gift of grace.','Îndreptățirea este prezentată ca un dar al harului.'),link('Titus 3:5','Mercy grounds salvation rather than our achievements.','Mântuirea se întemeiază pe îndurare, nu pe realizările noastre.')]
  },
  {
    reference:'Romans 8:15',title:pair('Live as a child of God','Trăiește ca un copil al lui Dumnezeu'),
    bridge:pair('Grace welcomes us into relationship. Paul now describes belonging to God as adoption rather than slavery to fear.','Harul ne primește într-o relație. Pavel descrie acum apartenența la Dumnezeu ca înfiere, în locul robiei fricii.'),
    question:pair('How might belonging to God change the way you pray today?','Cum ar putea apartenența la Dumnezeu să schimbe felul în care te rogi astăzi?'),
    practice:pair('Bring one fear honestly to your heavenly Father in prayer.','Adu cu sinceritate înaintea Tatălui ceresc o teamă pe care o ai.'),
    links:[link('Galatians 4:6','The Spirit shapes the prayer of God’s children.','Duhul modelează rugăciunea copiilor lui Dumnezeu.'),link('1 John 3:1','The Father’s love is expressed in calling us his children.','Dragostea Tatălui se arată prin faptul că ne numește copiii Lui.')]
  },
  {
    reference:'Proverbs 3:5',title:pair('Trust beyond your understanding','Încrede-te dincolo de înțelegerea ta'),
    bridge:pair('Knowing God as Father gives us a foundation for trust, even when we cannot see the whole path.','Cunoașterea lui Dumnezeu ca Tată ne oferă temelia încrederii, chiar când nu vedem întregul drum.'),
    question:pair('Which decision are you holding too tightly to bring before God?','Ce hotărâre încerci să controlezi fără să o aduci înaintea lui Dumnezeu?'),
    practice:pair('Pray about that decision and seek wise counsel before acting.','Roagă-te pentru acea hotărâre și caută un sfat înțelept înainte de a acționa.'),
    links:[link('Psalms 56:3','Fear can become an occasion to turn toward God.','Frica poate deveni un prilej de a ne întoarce spre Dumnezeu.'),link('James 1:5','Those who lack wisdom are invited to ask God.','Cei cărora le lipsește înțelepciunea sunt invitați să o ceară de la Dumnezeu.')]
  },
  {
    reference:'1 John 1:9',title:pair('Return with honesty','Întoarce-te cu sinceritate'),
    bridge:pair('Trust includes honesty about sin. Confession brings our failures into the light of God’s faithfulness.','Încrederea cuprinde sinceritatea cu privire la păcat. Mărturisirea aduce greșelile noastre în lumina credincioșiei lui Dumnezeu.'),
    question:pair('What do you need to acknowledge before God without excuses?','Ce trebuie să recunoști înaintea lui Dumnezeu fără scuze?'),
    practice:pair('Confess a specific wrong and take one appropriate step toward making it right.','Mărturisește un păcat concret și fă un pas potrivit pentru a îndrepta lucrurile.'),
    links:[link('Psalms 32:5','The psalmist connects confession with forgiveness.','Psalmistul leagă mărturisirea de iertare.'),link('Proverbs 28:13','Confession includes turning away from wrongdoing.','Mărturisirea cuprinde și părăsirea răului.')]
  },
  {
    reference:'Philippians 1:6',title:pair('Trust God’s continuing work','Încrede-te în lucrarea continuă a lui Dumnezeu'),
    bridge:pair('After confession, growth continues. Paul’s confidence rests in God’s faithfulness to complete his work among believers.','După mărturisire, creșterea continuă. Încrederea lui Pavel se sprijină pe credincioșia lui Dumnezeu de a-Și duce la capăt lucrarea în credincioși.'),
    question:pair('Where do you need patient confidence rather than instant results?','Unde ai nevoie de încredere răbdătoare în locul rezultatelor imediate?'),
    practice:pair('Notice one small sign of growth and thank God for it.','Observă un mic semn de creștere și mulțumește-I lui Dumnezeu pentru el.'),
    links:[link('Philippians 2:13','God’s work reaches both our desires and our actions.','Lucrarea lui Dumnezeu atinge atât dorințele, cât și faptele noastre.'),link('1 Thessalonians 5:24','God’s faithfulness supports the call to holiness.','Credincioșia lui Dumnezeu susține chemarea la sfințenie.')]
  },
  {
    reference:'Colossians 2:7',title:pair('Review your roots','Privește din nou la rădăcini'),
    bridge:pair('Gather this week’s lessons: abiding, grace, adoption, trust, confession and God’s continuing work support a rooted life.','Adună învățăturile acestei săptămâni: rămânerea în Hristos, harul, înfierea, încrederea, mărturisirea și lucrarea continuă a lui Dumnezeu susțin o viață înrădăcinată.'),
    question:pair('Which foundation do you most need to revisit next week?','La care dintre aceste temelii ai cea mai mare nevoie să revii săptămâna viitoare?'),
    practice:pair('Write one sentence about what you learned and one habit you will carry forward.','Scrie o propoziție despre ce ai învățat și un obicei pe care îl vei păstra.'),
    links:[link('John 15:5','Return to our starting point: remaining in Jesus.','Revino la punctul de plecare: rămânerea în Isus.'),link('Ephesians 3:17','Paul prays for believers to be rooted in love.','Pavel se roagă ca cei credincioși să fie înrădăcinați în dragoste.')]
  },
  {
    reference:'Romans 12:2',title:pair('Let your mind be renewed','Lasă-ți mintea să fie înnoită'),
    bridge:pair('A rooted life changes how we think. This week explores how Scripture, prayer and obedience shape discernment.','O viață înrădăcinată schimbă felul în care gândim. Săptămâna aceasta urmărim cum Scriptura, rugăciunea și ascultarea modelează discernământul.'),
    question:pair('Which assumption needs to be examined in the light of Scripture?','Ce convingere trebuie cercetată în lumina Scripturii?'),
    practice:pair('Name one recurring thought and test it against the surrounding passage.','Numește un gând care revine des și cercetează-l în lumina întregului pasaj.'),
    links:[link('Ephesians 4:23','Renewal belongs to putting on a new way of life.','Înnoirea ține de îmbrăcarea unui fel nou de a trăi.'),link('Colossians 3:10','The new self grows in knowledge of its Creator.','Omul cel nou crește în cunoașterea Creatorului său.')]
  },
  {
    reference:'2 Timothy 3:16',title:pair('Learn from Scripture','Învață din Scriptură'),
    bridge:pair('Renewal needs a trustworthy source. Paul describes Scripture as useful for teaching, correction and training.','Înnoirea are nevoie de o sursă demnă de încredere. Pavel descrie Scriptura ca folositoare pentru învățătură, îndreptare și formare.'),
    question:pair('What does this passage teach, correct or train in you?','Ce te învață, ce îndreaptă și ce formează în tine acest pasaj?'),
    practice:pair('Read verses 14–17 and write one observation before applying them.','Citește versetele 14–17 și notează o observație înainte de a le aplica.'),
    links:[link('Psalms 119:105','God’s word is pictured as a lamp for the path.','Cuvântul lui Dumnezeu este asemănat cu o candelă pentru drum.'),link('Hebrews 4:12','God’s word exposes the intentions of the heart.','Cuvântul lui Dumnezeu descoperă intențiile inimii.')]
  },
  {
    reference:'James 1:5',title:pair('Ask for wisdom','Cere înțelepciune'),
    bridge:pair('Scripture trains us, and prayer expresses our need for wisdom. James places this invitation in the setting of trials.','Scriptura ne formează, iar rugăciunea exprimă nevoia noastră de înțelepciune. Iacov așază această invitație în contextul încercărilor.'),
    question:pair('Where do you need wisdom to respond faithfully to difficulty?','Unde ai nevoie de înțelepciune pentru a răspunde cu credincioșie unei greutăți?'),
    practice:pair('Ask God for wisdom about one situation, then listen before responding.','Cere-I lui Dumnezeu înțelepciune într-o situație concretă, apoi ascultă înainte de a răspunde.'),
    links:[link('Proverbs 2:6','Wisdom has its source in God.','Înțelepciunea își are izvorul în Dumnezeu.'),link('James 3:17','Wisdom from above bears recognizable moral fruit.','Înțelepciunea de sus aduce roade morale care pot fi recunoscute.')]
  },
  {
    reference:'Psalms 1:2',title:pair('Dwell on the Word','Cugetă la Cuvânt'),
    bridge:pair('Wisdom deepens as we return to Scripture. Meditation gives attention to God’s instruction rather than rushing past it.','Înțelepciunea se adâncește când revenim la Scriptură. Meditația acordă atenție învățăturii lui Dumnezeu, în loc să treacă în grabă peste ea.'),
    question:pair('What do you notice when you read the same passage slowly a second time?','Ce observi când citești același pasaj încet, a doua oară?'),
    practice:pair('Read Psalm 1 slowly and carry one observation into the rest of your day.','Citește Psalmul 1 încet și păstrează o observație pentru restul zilei.'),
    links:[link('Joshua 1:8','Meditation is connected with faithful action.','Cugetarea este legată de împlinirea cu credincioșie.'),link('Colossians 3:16','The word of Christ is to dwell richly among believers.','Cuvântul lui Hristos trebuie să locuiască din belșug între credincioși.')]
  },
  {
    reference:'Philippians 4:6',title:pair('Bring your concerns to God','Adu-ți grijile înaintea lui Dumnezeu'),
    bridge:pair('What we dwell on shapes our response to worry. Paul invites believers to bring their requests to God with thanksgiving.','Lucrurile la care cugetăm modelează răspunsul nostru la îngrijorare. Pavel îi invită pe credincioși să-și aducă cererile înaintea lui Dumnezeu cu mulțumire.'),
    question:pair('Which concern can you turn into a specific prayer today?','Ce grijă poți transforma astăzi într-o rugăciune concretă?'),
    practice:pair('Name your concern in prayer and thank God for one evidence of his care.','Numește-ți grija în rugăciune și mulțumește-I lui Dumnezeu pentru un semn al purtării Sale de grijă.'),
    links:[link('1 Peter 5:7','God’s care gives a reason to entrust anxieties to him.','Purtarea de grijă a lui Dumnezeu ne dă motiv să-I încredințăm îngrijorările.'),link('Matthew 6:33','Jesus directs anxious disciples toward God’s kingdom.','Isus îi îndreaptă pe ucenicii îngrijorați spre Împărăția lui Dumnezeu.')]
  },
  {
    reference:'James 1:22',title:pair('Put learning into practice','Pune în practică ceea ce înveți'),
    bridge:pair('Prayer and meditation prepare us to act. James warns that hearing alone can leave us self-deceived.','Rugăciunea și meditația ne pregătesc să acționăm. Iacov avertizează că simpla ascultare ne poate lăsa să ne înșelăm singuri.'),
    question:pair('What specific response does your reading call for?','La ce răspuns concret te cheamă lectura ta?'),
    practice:pair('Choose one small act of obedience and do it today.','Alege o faptă mică de ascultare și împlinește-o astăzi.'),
    links:[link('Matthew 7:24','Hearing and doing are pictured as building on rock.','A auzi și a împlini sunt asemănate cu zidirea pe stâncă.'),link('John 14:21','Jesus connects love for him with keeping his commands.','Isus leagă dragostea față de El de păzirea poruncilor Sale.')]
  },
  {
    reference:'Colossians 3:16',title:pair('Let knowledge become shared wisdom','Lasă cunoașterea să devină înțelepciune împărtășită'),
    bridge:pair('Review this week: a renewed mind learns, asks, meditates, prays and acts. Paul also places this learning within a worshiping community.','Privește la săptămâna aceasta: mintea înnoită învață, cere, cugetă, se roagă și acționează. Pavel așază această învățare și în comunitatea care se închină.'),
    question:pair('How can you share something you learned with humility?','Cum poți împărtăși cu smerenie ceva ce ai învățat?'),
    practice:pair('Discuss one passage with someone and listen to what they noticed.','Discută un pasaj cu cineva și ascultă ce a observat acea persoană.'),
    links:[link('Romans 12:2','Return to the renewal that began this week.','Revino la înnoirea cu care am început săptămâna.'),link('Hebrews 10:24','Consider how to encourage love and good works in others.','Gândește-te cum să-i îndemni pe alții la dragoste și fapte bune.')]
  },
  {
    reference:'Galatians 5:22',title:pair('Grow in the Spirit’s fruit','Crește în rodul Duhului'),
    bridge:pair('Learning is meant to shape character. Read verses 22–25 together as Paul describes the fruit of life by the Spirit.','Învățarea trebuie să modeleze caracterul. Citește împreună versetele 22–25, unde Pavel descrie rodul vieții prin Duhul.'),
    question:pair('Which aspect of this fruit most challenges your current reactions?','Ce aspect al acestui rod pune cel mai mult la încercare reacțiile tale de acum?'),
    practice:pair('Ask the Spirit to shape one interaction you expect to have today.','Roagă-L pe Duhul să modeleze o întâlnire pe care o vei avea astăzi.'),
    links:[link('John 15:5','Fruit returns us to our first lesson about abiding.','Rodirea ne întoarce la prima lecție despre rămânerea în Hristos.'),link('2 Peter 1:5','Peter describes qualities to cultivate alongside faith.','Petru descrie însușirile care trebuie cultivate alături de credință.')]
  },
  {
    reference:'Philippians 2:3',title:pair('Choose humility','Alege smerenia'),
    bridge:pair('The Spirit’s fruit changes relationships. Paul points away from rivalry and toward the humility displayed by Christ.','Rodul Duhului schimbă relațiile. Pavel ne îndepărtează de rivalitate și ne îndreaptă spre smerenia arătată de Hristos.'),
    question:pair('Where is the desire to be noticed shaping your behavior?','Unde îți modelează purtarea dorința de a fi remarcat?'),
    practice:pair('Listen carefully to another person before offering your own view.','Ascultă cu atenție o altă persoană înainte de a-ți exprima părerea.'),
    links:[link('Philippians 2:5','The following passage presents Christ’s example.','Pasajul care urmează prezintă exemplul lui Hristos.'),link('James 4:6','God’s grace is associated with humility.','Harul lui Dumnezeu este legat de smerenie.')]
  },
  {
    reference:'Ephesians 4:32',title:pair('Practice forgiveness','Practică iertarea'),
    bridge:pair('Humility makes room to remember the grace we received. Paul grounds forgiveness in God’s forgiveness in Christ.','Smerenia ne ajută să ne amintim harul primit. Pavel întemeiază iertarea pe iertarea lui Dumnezeu în Hristos.'),
    question:pair('How can remembering God’s mercy shape your response to an offense?','Cum poate amintirea îndurării lui Dumnezeu să-ți modeleze răspunsul la o jignire?'),
    practice:pair('Pray for a forgiving heart; seek wise support where hurt is ongoing.','Roagă-te pentru o inimă iertătoare; caută sprijin înțelept acolo unde rănirea continuă.'),
    links:[link('Colossians 3:13','Bearing with one another accompanies forgiveness.','Îngăduința reciprocă însoțește iertarea.'),link('Matthew 18:33','Jesus’ parable connects receiving mercy with showing it.','Pilda lui Isus leagă primirea milei de arătarea ei altora.')]
  },
  {
    reference:'James 1:19',title:pair('Be ready to listen','Fii gata să asculți'),
    bridge:pair('Forgiveness and kindness affect our speech. James calls for attentive listening and restraint in anger.','Iertarea și bunătatea ne influențează vorbirea. Iacov ne cheamă la ascultare atentă și stăpânire în mânie.'),
    question:pair('What changes when you seek to understand before answering?','Ce se schimbă când cauți să înțelegi înainte de a răspunde?'),
    practice:pair('In a difficult conversation, pause and ask one honest clarifying question.','Într-o conversație dificilă, oprește-te și pune o întrebare sinceră pentru a înțelege mai bine.'),
    links:[link('Proverbs 15:1','A gentle answer can change a heated exchange.','Un răspuns blând poate schimba o discuție aprinsă.'),link('Ephesians 4:29','Speech is directed toward building others up.','Vorbirea trebuie îndreptată spre zidirea celorlalți.')]
  },
  {
    reference:'James 1:3',title:pair('Persevere with purpose','Stăruie cu un scop'),
    bridge:pair('Character also grows under pressure. James describes tested faith producing endurance, not an easy life.','Caracterul crește și sub presiune. Iacov descrie credința încercată ca producând răbdare, fără a promite o viață ușoară.'),
    question:pair('What would faithfulness look like in a trial you cannot quickly resolve?','Cum ar arăta credincioșia într-o încercare pe care nu o poți rezolva repede?'),
    practice:pair('Choose one faithful step and ask a trusted believer for support.','Alege un pas de credincioșie și cere sprijinul unui credincios de încredere.'),
    links:[link('Romans 5:4','Endurance is linked with tested character and hope.','Răbdarea este legată de caracterul încercat și de speranță.'),link('Hebrews 12:2','Endurance looks toward Jesus as its example.','Stăruința privește la Isus ca exemplu.')]
  },
  {
    reference:'1 Thessalonians 5:18',title:pair('Cultivate gratitude','Cultivă recunoștința'),
    bridge:pair('Endurance and gratitude can grow together. Giving thanks in circumstances does not require calling evil good.','Răbdarea și recunoștința pot crește împreună. A mulțumi în orice împrejurare nu înseamnă a numi răul bine.'),
    question:pair('What can you honestly thank God for amid today’s circumstances?','Pentru ce Îi poți mulțumi sincer lui Dumnezeu în împrejurările de astăzi?'),
    practice:pair('Write down three particular reasons for gratitude.','Notează trei motive concrete de recunoștință.'),
    links:[link('Colossians 3:17','Gratitude accompanies ordinary words and actions.','Recunoștința însoțește cuvintele și faptele obișnuite.'),link('Psalms 103:2','Remembering God’s benefits nourishes praise.','Amintirea binefacerilor lui Dumnezeu hrănește lauda.')]
  },
  {
    reference:'2 Peter 1:5',title:pair('Connect faith and character','Leagă credința de caracter'),
    bridge:pair('Review this week’s character lessons. Read verses 5–8 to see how Peter connects faith, knowledge, endurance and love.','Recapitulează lecțiile de caracter ale săptămânii. Citește versetele 5–8 pentru a vedea cum leagă Petru credința, cunoașterea, răbdarea și dragostea.'),
    question:pair('Where has knowing more begun to change how you live?','Unde a început cunoașterea să schimbe felul în care trăiești?'),
    practice:pair('Choose one quality to keep practicing as we move into faith in action.','Alege o însușire pe care să o practici în continuare, pe măsură ce trecem la credința în acțiune.'),
    links:[link('Galatians 5:22','Compare Peter’s sequence with Paul’s account of spiritual fruit.','Compară înșiruirea lui Petru cu descrierea rodului Duhului făcută de Pavel.'),link('Colossians 1:10','Knowing God and bearing fruit belong together.','Cunoașterea lui Dumnezeu și rodirea merg împreună.')]
  },
  {
    reference:'Mark 10:45',title:pair('Follow Jesus in service','Urmează-L pe Isus în slujire'),
    bridge:pair('Growing character moves outward in service. Jesus’ example challenges the disciples’ pursuit of status.','Caracterul în creștere se exprimă prin slujire. Exemplul lui Isus pune sub semnul întrebării dorința ucenicilor de a avea întâietate.'),
    question:pair('Who could benefit from an act of service that brings you no recognition?','Cine ar putea primi ajutor printr-o slujire care nu-ți aduce recunoaștere?'),
    practice:pair('Do one useful, quiet act of service today.','Fă astăzi o faptă folositoare de slujire, în liniște.'),
    links:[link('John 13:14','Jesus models humble service by washing feet.','Isus arată slujirea smerită prin spălarea picioarelor.'),link('Philippians 2:3','Recall the humility we explored last week.','Amintește-ți smerenia pe care am cercetat-o săptămâna trecută.')]
  },
  {
    reference:'Luke 10:37',title:pair('Become a neighbor','Fii aproapele celuilalt'),
    bridge:pair('Service becomes concrete in mercy. Jesus ends the Samaritan story by calling his hearer to act.','Slujirea devine concretă prin milă. Isus încheie pilda samariteanului chemându-l pe ascultător la faptă.'),
    question:pair('Whose need are you tempted to pass by?','Pe lângă a cui nevoie ești ispitit să treci nepăsător?'),
    practice:pair('Read Luke 10:25–37 and offer appropriate help to someone within reach.','Citește Luca 10:25–37 și oferă un ajutor potrivit cuiva aflat aproape de tine.'),
    links:[link('Leviticus 19:18','The command to love one’s neighbor underlies the discussion.','Porunca de a iubi aproapele stă la baza discuției.'),link('1 John 3:18','Love is expressed through deeds and truth.','Dragostea se exprimă prin faptă și adevăr.')]
  },
  {
    reference:'2 Corinthians 9:7',title:pair('Give with a willing heart','Dăruiește cu o inimă binevoitoare'),
    bridge:pair('Mercy includes how we share resources. Paul encourages willing generosity in a collection for other believers.','Mila se vede și în felul în care împărțim resursele. Pavel încurajează generozitatea de bunăvoie într-o strângere de ajutoare pentru alți credincioși.'),
    question:pair('What could you share freely rather than reluctantly?','Ce ai putea împărți de bunăvoie, fără părere de rău?'),
    practice:pair('Choose a thoughtful way to share time, attention or resources with someone.','Alege un mod chibzuit de a oferi cuiva timp, atenție sau resurse.'),
    links:[link('Acts 20:35','Paul recalls Jesus’ teaching about giving.','Pavel amintește învățătura lui Isus despre dăruire.'),link('1 Timothy 6:18','Generosity is described as readiness to share.','Generozitatea este descrisă ca disponibilitate de a împărți cu alții.')]
  },
  {
    reference:'Hebrews 10:24',title:pair('Encourage growth in others','Încurajează creșterea celorlalți'),
    bridge:pair('We can give encouragement as well as resources. Spiritual growth includes helping one another love and do good.','Putem oferi încurajare, nu doar resurse. Creșterea spirituală cuprinde ajutorul reciproc pentru dragoste și fapte bune.'),
    question:pair('Who could you encourage toward a faithful next step?','Pe cine ai putea încuraja să facă următorul pas în credincioșie?'),
    practice:pair('Offer someone a specific word of encouragement grounded in what you have observed.','Oferă cuiva o încurajare concretă, întemeiată pe ceea ce ai observat.'),
    links:[link('1 Thessalonians 5:11','Believers are called to build one another up.','Credincioșii sunt chemați să se zidească unii pe alții.'),link('Colossians 3:16','Return to learning together through Christ’s word.','Revino la învățarea împreună prin cuvântul lui Hristos.')]
  },
  {
    reference:'1 Peter 3:15',title:pair('Share hope with gentleness','Împărtășește speranța cu blândețe'),
    bridge:pair('Encouragement can open a conversation about hope. Peter joins readiness to speak with gentleness and respect.','Încurajarea poate deschide o conversație despre speranță. Petru unește pregătirea de a vorbi cu blândețea și respectul.'),
    question:pair('How would you describe your hope without turning the conversation into an argument?','Cum ți-ai descrie speranța fără a transforma conversația într-o ceartă?'),
    practice:pair('Write a brief account of why you hope in Christ, using respectful, ordinary language.','Scrie pe scurt de ce îți pui speranța în Hristos, folosind un limbaj obișnuit și respectuos.'),
    links:[link('Colossians 4:6','Grace should shape our conversation.','Harul trebuie să modeleze conversația noastră.'),link('James 1:19','Recall the practice of listening before speaking.','Amintește-ți practica ascultării înainte de a vorbi.')]
  },
  {
    reference:'Micah 6:8',title:pair('Walk humbly in everyday life','Umblă smerit în viața de zi cu zi'),
    bridge:pair('Hopeful words belong beside faithful conduct. Micah brings justice, steadfast kindness and humble walking together.','Cuvintele pline de speranță trebuie însoțite de o purtare credincioasă. Mica aduce împreună dreptatea, bunătatea statornică și umblarea smerită.'),
    question:pair('Where can you practice fairness, mercy and humility in the same decision?','Unde poți practica dreptatea, mila și smerenia în aceeași hotărâre?'),
    practice:pair('Examine one ordinary decision through those three qualities.','Cercetează o hotărâre obișnuită prin prisma acestor trei însușiri.'),
    links:[link('Matthew 23:23','Jesus highlights justice, mercy and faithfulness.','Isus subliniază dreptatea, mila și credincioșia.'),link('James 2:17','James challenges a faith that never takes practical form.','Iacov pune la încercare credința care nu ia niciodată o formă practică.')]
  },
  {
    reference:'Colossians 1:10',title:pair('Keep growing in knowing God','Continuă să crești în cunoașterea lui Dumnezeu'),
    bridge:pair('Gather the whole path: rooted in Christ, renewed in mind, formed in character and active in love. Knowing God and bearing fruit keep nourishing one another.','Adună întregul drum: înrădăcinare în Hristos, înnoire a minții, formare a caracterului și dragoste în acțiune. Cunoașterea lui Dumnezeu și rodirea continuă să se hrănească reciproc.'),
    question:pair('Which connection between knowing and doing will you carry into the next cycle?','Ce legătură între cunoaștere și faptă vei păstra în ciclul următor?'),
    practice:pair('Review your reflections, choose one continuing habit and return to abiding in Christ tomorrow.','Recitește-ți reflecțiile, alege un obicei de păstrat și revino mâine la rămânerea în Hristos.'),
    links:[link('John 15:5','The path returns to its source: life in Christ.','Drumul revine la izvorul său: viața în Hristos.'),link('2 Peter 3:18','Growth in grace and knowledge remains an ongoing calling.','Creșterea în har și cunoaștere rămâne o chemare continuă.')]
  }
];

// Compare local calendar dates as day numbers, avoiding 23/25-hour DST days.
function dailyDateKey(date=new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
}
function dailyDayNumber(value) {
  if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/u.test(value))return NaN;
  const [y,m,d]=value.split('-').map(Number),stamp=Date.UTC(y,m-1,d),check=new Date(stamp);
  return check.getUTCFullYear()===y&&check.getUTCMonth()===m-1&&check.getUTCDate()===d?stamp/86400000:NaN;
}
function dailyLesson(anchor,today=dailyDateKey()) {
  const elapsed=Math.max(0,(dailyDayNumber(today)-dailyDayNumber(anchor))||0);
  const index=elapsed%DAILY_PLAN.length;
  return {entry:DAILY_PLAN[index],index,day:index+1,cycle:Math.floor(elapsed/DAILY_PLAN.length)+1,theme:DAILY_THEMES[Math.floor(index/7)]};
}


// Persist only user writing and progress. No reading text, credits or credentials.
const STUDY_JOURNAL_KEY='sela.studyJournal.v1';
const journalObject=value=>value&&typeof value==='object'&&!Array.isArray(value);
const journalOrdinal=value=>(typeof value==='number'||typeof value==='string'&&/^\d+$/u.test(value))&&Number.isSafeInteger(Number(value))&&Number(value)>=0;
const journalStep=value=>Math.max(0,Math.min(4,Math.trunc(Number(value))||0));
function journalPosition(ordinal){
  ordinal=journalOrdinal(ordinal)?Number(ordinal):0;
  return {ordinal,index:ordinal%28,day:ordinal%28+1,cycle:Math.floor(ordinal/28)+1};
}
function journalNext(journal){
  let ordinal=0;
  while(journal.entries[String(ordinal)]?.completedDate)ordinal++;
  return ordinal;
}
function journalEntry(journal,ordinal,create=false,date=''){
  const key=String(ordinal);if(!journalOrdinal(ordinal))return null;
  if(!journal.entries[key]&&create)journal.entries[key]={ordinal:Number(ordinal),reference:DAILY_PLAN[Number(ordinal)%28].reference,step:0,reached:0,reflection:'',practice:'',startedDate:date,updatedDate:date};
  return journal.entries[key]||null;
}
function loadStudyJournal(saved,{anchor,journeys={},completed={}}={}){
  const journal={schema:1,planId:DAILY_PLAN_ID,entries:{},migratedLegacy:true};
  if(journalObject(saved)&&saved.schema===1&&journalObject(saved.entries)){
    for(const [key,value]of Object.entries(saved.entries)){
      if(!journalOrdinal(key)||!journalObject(value))continue;
      const entry={...value,ordinal:Number(key),reference:value.reference||DAILY_PLAN[Number(key)%28].reference,reached:journalStep(value.reached)};
      entry.step=Math.min(entry.reached,journalStep(value.step));
      for(const name of ['reflection','practice'])if(typeof entry[name]!=='string')entry[name]='';
      // Dates are calendar labels, not timestamps; never recompute them on travel.
      for(const name of ['startedDate','updatedDate','completedDate','legacyDate'])if(entry[name]&&!Number.isFinite(dailyDayNumber(entry[name])))delete entry[name];
      journal.entries[String(Number(key))]=entry;
    }
    return journal;
  }
  const anchorDay=dailyDayNumber(anchor);
  if(!Number.isFinite(anchorDay))return journal;
  journeys=journalObject(journeys)?journeys:{};completed=journalObject(completed)?completed:{};
  for(const date of new Set([...Object.keys(journeys),...Object.keys(completed)])){
    const ordinal=dailyDayNumber(date)-anchorDay;
    if(!journalOrdinal(ordinal))continue;
    const prior=journalObject(journeys[date])?journeys[date]:{};
    const done=completed[date]===true;
    const entry={ordinal,reference:DAILY_PLAN[ordinal%28].reference,step:done?4:journalStep(prior.step),reached:done?4:journalStep(prior.reached),
      reflection:'',practice:typeof prior.practice==='string'?prior.practice:'',legacyDate:date};
    entry.step=Math.min(entry.step,entry.reached);
    if(done)entry.completedDate=date;
    // Old reflections have only verse keys. Keep them undated in sela.notes.
    journal.entries[String(ordinal)]=entry;
  }
  return journal;
}

// Embedded into both readers by scripts/build-daily.mjs; no new runtime import.

const DAILY_CALENDAR_ID='spiritual-growth-calendar-v1';
const DAILY_CALENDAR_KEY='sela.dailyCalendar.v1';
// Reuse authored references, not generated quotations or yesterday/week prompts.
const DAILY_COLLECTION=(()=>{
 const pool=new Map(),titles=new Map(DAILY_PLAN.map(entry=>[entry.reference,entry.title]));
 DAILY_PLAN.forEach((entry,index)=>{
  for(const reference of [entry.reference,...entry.links.map(link=>link.reference)])if(!pool.has(reference))pool.set(reference,{reference,title:titles.get(reference)||DAILY_THEMES[Math.floor(index/7)],theme:DAILY_THEMES[Math.floor(index/7)],links:[entry.reference,...entry.links.map(link=>link.reference)].filter(ref=>ref!==reference)});
 });
 return [...pool.values()];
})();
// Non-security shuffle: stable across reloads, editions, time zones and devices
// for a given local calendar label. No repeats until the collection cycles.
const dailyOrder=(()=>{
 const result=DAILY_COLLECTION.map((_,i)=>i);let seed=11002026;
 for(let i=result.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1);[result[i],result[j]]=[result[j],result[i]];}
 return result;
})();
function calendarSelection(date=dailyDateKey()){
 const number=dailyDayNumber(date);if(!Number.isFinite(number))throw new Error('Invalid daily calendar date.');
 const slot=((number%dailyOrder.length)+dailyOrder.length)%dailyOrder.length;
 return {date,...DAILY_COLLECTION[dailyOrder[slot]]};
}
function validDailyReference(reference){return DAILY_COLLECTION.some(entry=>entry.reference===reference);}
function loadDailyCalendar(saved){
 const journal={schema:1,scheduleId:DAILY_CALENDAR_ID,entries:{}};
 if(saved===null||saved===undefined)return {journal,blocked:false};
 if(!saved||saved.schema!==1||saved.scheduleId!==DAILY_CALENDAR_ID||!saved.entries||typeof saved.entries!=='object'||Array.isArray(saved.entries))return {journal,blocked:true};
 for(const [date,value]of Object.entries(saved.entries)){
  if(!Number.isFinite(dailyDayNumber(date))||!value||value.date!==date||!validDailyReference(value.reference)||typeof value.response!=='string')return {journal,blocked:true};
  journal.entries[date]={...value,step:Math.max(0,Math.min(3,Math.trunc(Number(value.step))||0)),reached:Math.max(0,Math.min(3,Math.trunc(Number(value.reached))||0))};
 }
 return {journal,blocked:false};
}
function calendarEntry(journal,date,create=false){
 if(!Number.isFinite(dailyDayNumber(date)))return null;
 if(!journal.entries[date]&&create)journal.entries[date]={date,reference:calendarSelection(date).reference,step:0,reached:0,response:''};
 return journal.entries[date]||null;
}

// Standalone daily-card controller. It shares APIs and saved study records, not
// the ordinary reader's selection, DOM IDs, pending requests or conversation.
function createDailyStudy(options){
 const {root,api,chapter,settings,readStudy,writeStudy,readBackground,writeBackground,saveAnswer,translate:t,referenceLabel:label,parseReference,evidenceHTML}=options;
 const e=value=>String(value??'').replace(/[&<>"']/gu,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const sessions=new Map(),requests=new Map();let current=null,primary=null,scope='',serial=0,view='read',enabled=true;
 const refText=r=>`${r.book} ${r.chapter}${r.verse?':'+r.verse+(r.endVerse>r.verse?'-'+r.endVerse:''):''}`;
 const key=r=>scope+':'+settings().translation+':'+refText(r);
 const core=study=>{const {backgroundStudy,...data}=study;return data;};
 function abort(){for(const controller of requests.values())controller.abort();requests.clear();if(current){current.busy=false;current.backgroundBusy=false;current.chatBusy=false;current.wordBusy=false;current.readingBusy=false;current.originalBusy=false;}}
 function controller(name){requests.get(name)?.abort();const c=new AbortController();requests.set(name,c);return c;}
 function valid(context,c,stamp){return enabled&&current===context&&!c.signal.aborted&&stamp===serial;}
 function post(path,body,c){return api(path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:c.signal});}
 function body(context){return {...context.ref,translation:context.translation};}
 function stage(name){return root.querySelector(`[data-daily-inline="${name}"]`);}
 function setup(){
  root.innerHTML=`<div class="daily-inline-heading"><strong data-daily-inline="reference"></strong><button type="button" class="daily-text-button" data-daily-action="home">${e(t('Return to daily verse'))}</button></div><section data-daily-inline="read"></section><section data-daily-inline="words" class="hidden"></section><section data-daily-inline="meaning" class="hidden"></section><div data-daily-inline="notice" role="status"></div>`;
 }
 function show(){if(!current)return;stage('reference').textContent=label(refText(current.ref));root.querySelector('[data-daily-action="home"]').classList.toggle('hidden',refText(current.ref)===refText(primary));for(const name of ['read','words','meaning'])stage(name).classList.toggle('hidden',name!==view);}
 function renderRead(){
  const c=current,start=c?.ref.verse||1,end=c?.ref.endVerse||c?.ref.verse,rows=(c?.reading?.verses||[]).filter(v=>!c.ref.verse||c.fullChapter||Number(v.verse)<=end+2&&Number(v.verseEnd||v.verse)>=start-2);
  const pending=c.readingBusy||refText(c.ref)===refText(primary)&&options.readingPending?.();
  stage('read').innerHTML=c.reading?`${c.ref.verse?`<button type="button" class="daily-text-button" data-daily-action="context">${e(t(c.fullChapter?'Show nearby verses':'Read full chapter'))}</button>`:''}<div class="daily-inline-reading">${rows.map(v=>`<p class="${Number(v.verse)<=end&&Number(v.verseEnd||v.verse)>=start?'daily-inline-selected':''}"><button type="button" class="daily-inline-verse" data-daily-verse="${Number(v.verse)}" aria-label="${e(t('Study this verse'))}"><sup>${Number(v.verse)}</sup> ${e(v.text)}</button></p>`).join('')}</div>${evidenceHTML([{kind:'scripture',reference:refText(c.ref),edition:c.reading.copyright||'',text:'',attribution:c.reading.attribution||[]}])}`:`<p role="status">${e(t(pending?'Loading Scripture…':'This verse could not be loaded. Retry or choose another translation.'))}</p>${!pending?`<button class="secondary-btn" type="button" data-daily-action="read">${e(t('Try again'))}</button>`:''}`;
 }
 function renderWords(){
  const c=current;if(!c.ref.verse){stage('words').textContent=t('Select a verse in this chapter to study.');return;}if(!c.original){stage('words').innerHTML=`<p role="status">${e(t(c.originalBusy?'Loading original text…':'Original-language data is currently unavailable.'))}</p>${!c.originalBusy?`<button type="button" class="secondary-btn" data-daily-action="words">${e(t('Try again'))}</button>`:''}`;return;}
  const original=c.original,rtl=String(original.language).includes('Hebrew')||String(original.language).includes('Aramaic');
  const row=(w,i,part=null)=>{
   const lex=original.lexicon?.[w.strong]||{},active=c.word?.i===i&&c.word?.part===part;
   const gloss=part===null&&w.parts?.length>1?w.parts.map(p=>p.gloss||original.lexicon?.[p.strong]?.gloss||'').filter(Boolean).join(' · '):w.gloss||lex.gloss;
   const definition=c.language==='ro'?(w.romanianDefinition||w.gloss||t('A full lexicon definition is unavailable for this token.')):(lex.definition||w.gloss||t('A full lexicon definition is unavailable for this token.'));
   const explanation=part===null?c.explanations.get(i):null;
   return `<div class="word-item"><button type="button" class="word-row" data-daily-word="${i}" ${part!==null?`data-daily-part="${part}"`:''} aria-expanded="${active}"><span><span class="word-original" ${rtl?'dir="rtl"':''}>${e(w.surface)}</span><small class="word-translit">${e(lex.transliteration||w.strong||'')}</small></span><span><span class="word-gloss">${e(gloss||t('Lexical gloss unavailable'))}</span><small class="word-morph">${e([w.strong,w.morph].filter(Boolean).join(' · '))}</small></span></button>${active?`<div class="daily-word-detail"><p>${e(definition)}</p>${part!==null?`<button type="button" class="secondary-btn" data-daily-word="${i}">${e(t('Open the complete source entry for contextual study'))}</button>`:explanation?`<h5>${e(t('Meaning in this verse'))}</h5><p>${e(explanation.meaning)}</p>${(explanation.alternatives||[]).map(a=>`<p><strong>${e(a.rendering)}</strong> — ${e(a.reason)}</p>`).join('')}${evidenceHTML(explanation.evidence||[])}`:settings().ai&&settings().contextualWords?`<button type="button" class="secondary-btn" data-daily-explain="${i}" ${c.wordBusy?'disabled':''}>${e(t(c.wordBusy?'Explaining…':'Explain this word in context'))}</button><p role="status">${e(c.wordError||'')}</p>`:''}</div>`:''}</div>`;
  };
  stage('words').innerHTML=`<div class="original-text" ${rtl?'dir="rtl"':''}>${e(original.text)}</div><p class="source-label">${e(original.edition)} · ${e(t('Tap any word for its lexicon details.'))}</p><div class="word-table">${original.words.map((w,i)=>row(w,i)+(w.parts||[]).map((part,j)=>row(part,i,j)).join('')).join('')}</div>${evidenceHTML([{kind:'scripture',reference:refText(c.ref),edition:original.edition,text:'',attribution:original.attribution||[]}])}`;
 }
 function renderMeaning(){
  const c=current,s=c.study,block=(title,text)=>`<div class="study-block"><h4>${e(t(title))}</h4><p>${e(text||t('Not available'))}</p></div>`;
  let html='';
  if(s){
   html=`<p class="source-label">${e(t('AI-generated study · verify interpretive claims with trusted commentaries.'))}</p>`+block('A direct translation',s.literalTranslation)+block('What the author is saying',s.overview);
   if(s.keyPhrases?.length)html+=`<div class="study-block"><h4>${e(t('Key expressions'))}</h4>${s.keyPhrases.map(p=>`<div class="phrase-card"><strong>${e(p.original)}</strong><small>${e(p.transliteration)}</small><p><b>${e(p.meaning)}</b> — ${e(p.significance)}</p></div>`).join('')}</div>`;
   html+=block('Historical setting',s.historicalContext)+`<div data-daily-inline="background"></div>`+block('Literary context',s.literaryContext);
   if(s.interpretations?.length)html+=`<div class="study-block"><h4>${e(t('Interpretations & nuances'))}</h4><ul>${s.interpretations.map(x=>`<li>${e(x)}</li>`).join('')}</ul></div>`;
   if(s.crossReferences?.length)html+=`<div class="study-block"><h4>${e(t('Connected Scripture'))}</h4>${s.crossReferences.map(r=>`<button type="button" class="crossref" data-daily-link="${e(r.reference)}"><strong>${e(label(r.reference))}</strong><span>${e(r.connection)}</span></button>`).join('')}</div>`;
   html+=block('Reflect & apply',s.application)+block('Textual / translation notes',s.textualNotes);
  }
  html+=settings().ai?`<button type="button" class="primary-btn" data-daily-action="generate" ${c.busy||!c.ref.verse?'disabled':''}>${e(t(c.busy?'Creating study…':s?'Regenerate explanation':'Generate verse study'))}</button>${c.busy?`<button type="button" class="daily-text-button" data-daily-cancel="study">${e(t('Cancel'))}</button>`:''}`:`<p>${e(t('Add an API key on the server to enable AI studies'))}</p>`;
  html+=`<p data-daily-inline="studyError" role="status">${e(c.error||'')}</p><div data-daily-inline="chat"></div>`;stage('meaning').innerHTML=html;renderBackground();renderChat();
 }
 function renderBackground(){
  const host=stage('background'),c=current;if(!host||!c.study)return;
  if(!settings().background?.enabled){host.innerHTML='';return;}
  const data=c.background;let html='';
  if(data?.connections?.length)html=data.connections.map(connection=>`<details class="combined-study-detail"><summary>${e(connection.title)}</summary><p>${e(connection.background)}</p><h5>${e(t('Why it matters here'))}</h5><p>${e(connection.significance)}</p>${connection.christianConnection?`<p>${e(connection.christianConnection)}</p>`:''}${evidenceHTML(data.evidence.filter(s=>[...connection.selectedSourceIds,...connection.backgroundSourceIds].includes(s.id)))}</details>`).join('');
  if(c.backgroundBusy)html+=`<p role="status">${e(t('Study ready. Adding sourced background and connections…'))}</p><button type="button" class="daily-text-button" data-daily-cancel="background">${e(t('Cancel'))}</button>`;
  else if(data?.state==='partial')html=`<p class="source-label">${e(t(data.connections.length?'Some additional references could not be loaded. Available background is shown below.':'Your study is ready. Some additional references could not be loaded.'))}</p>`+html;
  else if(c.backgroundError)html+=`<p role="status">${e(t('Additional background is temporarily unavailable. Your study and conversation remain available.'))}</p>`;
  if(!c.backgroundBusy&&settings().background?.enabled&&(!data||data.state==='partial'&&data.retrieval?.retryable!==false))html+=`<button type="button" class="secondary-btn" data-daily-action="background">${e(t(data?.state==='partial'?'Retry missing references':c.backgroundError?'Retry background only':'Add background and connections'))}</button>`;
  host.innerHTML=html;
 }
 function renderChat(){
  const host=stage('chat'),c=current;if(!host)return;
  if(!settings().ai||!settings().chat||!c.study?.chatContext){host.innerHTML='';return;}
  host.innerHTML=`<h4>${e(t('Ask about this passage'))}</h4><p class="source-label">${e(t('Conversation stays in memory until you clear it or reload. Only answers you save are added to your notes. Questions and relevant study context are sent to the study service.'))}</p><div role="log">${c.messages.map((m,i)=>m.role==='user'?`<p class="chat-question">${e(m.content)}</p>`:`<article class="chat-answer">${m.paragraphs.map(p=>`<p>${e(p.text)}</p>`).join('')}${evidenceHTML(m.evidence||[])}<button type="button" class="secondary-btn" data-daily-save="${i}" ${m.saved?'disabled':''}>${e(t(m.saved?'Saved to notes':'Save to notes'))}</button></article>`).join('')}</div><form data-daily-chat><label>${e(t('Your question'))}<textarea data-daily-question maxlength="2000" rows="3" ${c.chatBusy?'disabled':''}>${e(c.draft)}</textarea></label><button type="submit" class="primary-btn" ${c.chatBusy?'disabled':''}>${e(t(c.chatBusy?'Answering…':'Ask'))}</button><button type="button" class="secondary-btn" data-daily-action="clear">${e(t('Clear conversation'))}</button>${c.chatBusy?`<button type="button" class="daily-text-button" data-daily-cancel="chat">${e(t('Cancel'))}</button>`:''}<p role="status">${e(c.chatError||'')}</p></form>`;
 }
 async function read(){
  const c=current,ctrl=controller('read'),stamp=serial;c.readingBusy=true;renderRead();
  try{const data=await chapter(new URLSearchParams({book:c.ref.book,chapter:c.ref.chapter,translation:c.translation}),ctrl.signal);if(!valid(c,ctrl,stamp))return;c.reading=data;}
  catch{if(!valid(c,ctrl,stamp))return;c.reading=null;}
  finally{if(valid(c,ctrl,stamp)){c.readingBusy=false;renderRead();}}
 }
 async function words(){
  const c=current;if(!c.ref.verse||c.original||c.originalBusy)return;
  const ctrl=controller('words'),stamp=serial;c.originalBusy=true;renderWords();
  try{
   const originals=[];for(let verse=c.ref.verse;verse<=(c.ref.endVerse||c.ref.verse);verse++)originals.push(await api('/api/original?'+new URLSearchParams({book:c.ref.book,chapter:c.ref.chapter,verse,translation:c.translation}),{signal:ctrl.signal}));
   if(!valid(c,ctrl,stamp))return;
   c.original={...originals[0],text:originals.map(s=>s.text).join('\n'),words:originals.flatMap((s,n)=>(s.words||[]).map((w,i)=>({...w,_verse:c.ref.verse+n,_index:i}))),lexicon:Object.assign({},...originals.map(s=>s.lexicon||{}))};
  }catch{if(!valid(c,ctrl,stamp))return;}
  finally{if(valid(c,ctrl,stamp)){c.originalBusy=false;renderWords();}}
 }
 async function generate(){
  const c=current;if(!settings().ai||c.busy||!c.ref.verse)return;
  const ctrl=controller('study'),stamp=serial;requests.get('background')?.abort();requests.get('chat')?.abort();c.backgroundBusy=false;c.chatBusy=false;c.busy=true;c.error='';renderMeaning();
  try{const study=await post('/api/study',body(c),ctrl);if(!valid(c,ctrl,stamp))return;
   if(study.reference!==refText(c.ref)||study.language!==c.language)throw Error('Mismatched study');
   c.study=study;c.background=null;c.messages=[];c.draft='';writeStudy(c.translation,refText(c.ref),study);renderMeaning();if(settings().combined?.enabled)void background();
  }catch(error){if(valid(c,ctrl,stamp))c.error=error.message||t('Study unavailable');}
  finally{if(valid(c,ctrl,stamp)){c.busy=false;const button=root.querySelector('[data-daily-action="generate"]');if(button){button.disabled=false;button.textContent=t(c.study?'Regenerate explanation':'Generate verse study');}root.querySelector('[data-daily-cancel="study"]')?.remove();if(stage('studyError'))stage('studyError').textContent=c.error;}}
 }
 async function background(){
  const c=current;if(!c.study?.chatContext||!settings().background?.enabled||c.backgroundBusy)return;
  const study=c.study,ctrl=controller('background'),stamp=serial;c.backgroundBusy=true;c.backgroundError=false;renderBackground();
  try{const data=await post('/api/scripture-background',{...body(c),study:core(study)},ctrl);if(!valid(c,ctrl,stamp)||c.study!==study)return;
   if(data.reference!==refText(c.ref)||data.language!==c.language||data.studyRevision!==study.studyRevision||data.sourceRevision!==settings().background.sourceRevision)throw Error('Mismatched background');
   if(!['complete','partial'].includes(data.state))throw Error('Background unavailable');c.background=data;writeBackground(c.translation,refText(c.ref),study,data);
  }catch{if(valid(c,ctrl,stamp))c.backgroundError=true;}
  finally{if(valid(c,ctrl,stamp)){c.backgroundBusy=false;renderBackground();}}
 }
 async function explain(index){
  const c=current,w=c.original?.words[index];if(!w||c.wordBusy||!settings().ai)return;const ctrl=controller('word'),stamp=serial;c.wordBusy=true;c.wordError='';renderWords();
  try{const data=await post('/api/word-study',{...body(c),verse:w._verse,tokenIndex:w._index},ctrl);if(valid(c,ctrl,stamp)){if(data.reference!==`${c.ref.book} ${c.ref.chapter}:${w._verse}`||data.tokenIndex!==w._index||data.language!==c.language)throw Error('Mismatched word explanation');c.explanations.set(index,data);}}
  catch(error){if(valid(c,ctrl,stamp))c.wordError=error.message;}
  finally{if(valid(c,ctrl,stamp)){c.wordBusy=false;renderWords();}}
 }
 async function ask(){
  const c=current;if(!c.study?.chatContext||c.chatBusy||!c.draft.trim())return;const study=c.study,question=c.draft.trim(),ctrl=controller('chat'),stamp=serial;
  let history=c.messages.slice(-8).map(m=>({role:m.role,content:m.content.slice(0,4500)}));while(JSON.stringify(history).length>18000)history=history.slice(2);
  c.chatBusy=true;c.chatError='';renderChat();
  try{const data=await post('/api/study-chat',{...body(c),study:settings().combined?.enabled&&c.background?.combinedContext?{...core(study),backgroundStudy:c.background}:core(study),question,history},ctrl);
   if(!valid(c,ctrl,stamp)||c.study!==study)return;if(data.reference!==refText(c.ref)||data.studyRevision!==study.studyRevision||data.language!==c.language)throw Error('Mismatched answer');
   c.messages.push({role:'user',content:question},{role:'assistant',content:data.paragraphs.map(p=>p.text).join('\n\n'),paragraphs:data.paragraphs,evidence:data.evidence});c.draft='';
   if(data.backgroundContextStatus==='invalid-or-expired'){c.background=null;c.backgroundError=true;renderBackground();}
  }catch(error){if(valid(c,ctrl,stamp))c.chatError=error.message;}
  finally{if(valid(c,ctrl,stamp)){c.chatBusy=false;renderChat();}}
 }
 async function select(ref,reading){
  abort();serial++;if(!ref||!Number.isInteger(ref.chapter)||ref.endVerse-ref.verse>=20)return;const id=key(ref),s=settings();
  if(!sessions.has(id)){if(sessions.size>=20)sessions.delete(sessions.keys().next().value);const study=readStudy(s.translation,refText(ref));sessions.set(id,{ref:{...ref},translation:s.translation,language:s.language,reading:reading||null,study:study?.language===s.language?study:null,background:null,messages:[],draft:'',explanations:new Map(),word:null});}
  current=sessions.get(id);if(reading)current.reading=reading;if(current.study)current.background=readBackground(current.translation,refText(ref),current.study)||(current.background?.sourceRevision===s.background?.sourceRevision?current.background:null);
  setup();show();renderRead();renderWords();renderMeaning();if(!current.reading&&!(refText(ref)===refText(primary)&&options.readingPending?.()))void read();if(view==='words')void words();
 }
 async function open(reference){const ref=parseReference(reference);if(!ref){stage('notice').textContent=t('This reference could not be opened.');return;}stage('notice').textContent='';await select(ref);setView('read');options.onReferenceOpen?.(ref);}
 function setView(next){view=['read','words','meaning'].includes(next)?next:'read';if(!current||!enabled)return;show();if(view==='words')void words();}
 function activate(nextScope,ref,reading){enabled=true;if(scope!==nextScope||!primary||refText(primary)!==refText(ref)){scope=nextScope;primary={...ref};void select(ref,reading);}else if(current?.translation!==settings().translation){void select(primary,reading);}else if(reading&&current&&current.reading!==reading&&refText(current.ref)===refText(primary)){current.reading=reading;renderRead();}if(current&&!current.reading&&!current.readingBusy)renderRead();if(current?.background&&current.background.sourceRevision!==settings().background?.sourceRevision)current.background=null;if(!settings().background?.enabled){requests.get('background')?.abort();if(current)current.backgroundBusy=false;}show();renderBackground();}
 root.addEventListener('input',event=>{if(event.target.matches('[data-daily-question]'))current.draft=event.target.value;});
 root.addEventListener('submit',event=>{if(event.target.matches('[data-daily-chat]')){event.preventDefault();void ask();}});
 root.addEventListener('click',event=>{
  const button=event.target.closest('button');if(!button||button.disabled||!current)return;
  if(button.dataset.dailyLink){void open(button.dataset.dailyLink);return;}
  if(button.dataset.dailyVerse){void select({...current.ref,verse:Number(button.dataset.dailyVerse),endVerse:Number(button.dataset.dailyVerse)},current.reading);return;}
  if(button.dataset.dailyWord!==undefined){const i=Number(button.dataset.dailyWord),part=button.dataset.dailyPart===undefined?null:Number(button.dataset.dailyPart);current.word=current.word?.i===i&&current.word?.part===part?null:{i,part};renderWords();return;}
  if(button.dataset.dailyExplain!==undefined){void explain(Number(button.dataset.dailyExplain));return;}
  if(button.dataset.dailySave!==undefined){const index=Number(button.dataset.dailySave),m=current.messages[index];if(m&&!m.saved){const saved=saveAnswer(refText(current.ref),m.content,{question:current.messages[index-1]?.content||'',evidence:m.evidence||[],translation:current.translation});if(saved!==false)m.saved=true;else current.chatError=t('The answer was not saved. Your existing notes are unchanged.');renderChat();}return;}
  if(button.dataset.dailyCancel){const name=button.dataset.dailyCancel;requests.get(name)?.abort();current.busy=false;current.backgroundBusy=false;current.chatBusy=false;if(name==='background')renderBackground();else if(name==='chat')renderChat();else renderMeaning();return;}
  switch(button.dataset.dailyAction){case 'home':void select(primary);break;case 'context':current.fullChapter=!current.fullChapter;renderRead();break;case 'read':void read();break;case 'words':void words();break;case 'generate':void generate();break;case 'background':void background();break;case 'clear':requests.get('chat')?.abort();current.chatBusy=false;current.messages=[];current.draft='';renderChat();break;}
 });
 return {activate,setView,open,generate,background,ask,words,read,get current(){return current;},get busy(){return !!current&&(current.busy||current.backgroundBusy||current.chatBusy||current.wordBusy);},pause(){enabled=false;serial++;abort();},refresh(){if(current){show();renderBackground();}}};
}

// Embedded in both readers by scripts/build-daily.mjs. No runtime eval/import.
const DAILY_LABELS={
 'Read':'Citește','Word study':'Studiul cuvintelor','Meaning & Context':'Sens și context','Reflect & Practice':'Reflecție și aplicare',
 'Verse of the day':'Versetul zilei','A fresh passage for spiritual growth':'Un pasaj nou pentru creștere spirituală',
 'Begin daily study':'Începe studiul zilnic','Resume daily study':'Continuă studiul zilnic','Review today’s study':'Recapitulează studiul de astăzi',
 'Back':'Înapoi','Continue':'Continuă','Finish today’s study':'Încheie studiul de astăzi','Study completed ✓':'Studiu încheiat ✓',
 'Today':'Astăzi','In progress':'În desfășurare','Not started':'Neînceput','Completed':'Încheiat',
 'Close verse of the day':'Închide versetul zilei','Show today’s prompt':'Arată îndemnul de astăzi','Later today':'Mai târziu astăzi','Open this prompt each day':'Deschide acest îndemn în fiecare zi',
 'Open today’s verse':'Deschide versetul de astăzi','A new daily verse is available. Your current study is preserved.':'Este disponibil un nou verset zilnic. Studiul curent este păstrat.',
 'Return to daily verse':'Revino la versetul zilei','Read full chapter':'Citește întregul capitol','Show nearby verses':'Arată versetele din apropiere','Loading Scripture…':'Se încarcă Scriptura…',
 'Select a verse in this chapter to study.':'Selectează un verset din acest capitol pentru studiu.','This reference could not be opened.':'Această trimitere nu a putut fi deschisă.',
 'What stands out to you in this passage, and how might it shape your understanding or response?':'Ce îți atrage atenția în acest pasaj și cum ți-ar putea modela înțelegerea sau răspunsul?',
 'Your reflection is optional. You can revisit this study.':'Reflecția este opțională. Poți reveni la acest studiu.',
 'Your reflection and response':'Reflecția și răspunsul tău','Saved on this device':'Salvat pe acest dispozitiv',
 'Not saved. Keep this app open and copy your writing.':'Nu s-a salvat. Păstrează aplicația deschisă și copiază textul scris.',
 'Study journal':'Jurnal de studiu','Close journal':'Închide jurnalul','Journal view':'Vizualizare jurnal','Daily entries':'Înregistrări zilnice','Earlier study plan':'Parcursul de studiu anterior',
 'Each date has its own verse and reflection. Missed days do not hold back today’s verse.':'Fiecare dată are propriul verset și propria reflecție. Zilele omise nu blochează versetul de astăzi.',
 'No saved daily studies yet.':'Nu există încă studii zilnice salvate.','No reflection yet.':'Nu există încă o reflecție.','Review this study':'Recapitulează acest studiu',
 'Earlier reflection':'Reflecție anterioară','Earlier practice response':'Răspuns anterior de aplicare','Earlier verse notes':'Notițe anterioare la versete',
 'Earlier entries are preserved as originally saved.':'Înregistrările anterioare sunt păstrate așa cum au fost salvate.',
 'Earlier journal data could not be read. The stored data has not been replaced.':'Datele jurnalului anterior nu au putut fi citite. Datele stocate nu au fost înlocuite.',
 'Read in context':'Citește în context','Explore the connections':'Explorează legăturile','Daily study steps':'Etapele studiului zilnic',
 'This verse could not be loaded. Retry or choose another translation.':'Acest verset nu a putut fi încărcat. Reîncearcă sau alege altă traducere.',
 'Try again':'Reîncearcă','Your daily verse stays the same throughout the day.':'Versetul zilnic rămâne același pe parcursul zilei.'
};
const dt=label=>uiLanguage()==='ro'?(DAILY_LABELS[label]||ROMANIAN[label]||label):label;
const dailyText=value=>value?.[uiLanguage()]||value?.en||'';
const DAILY_STEPS=['Read','Word study','Meaning & Context','Reflect & Practice'];
let dailyState=null,dailyWorkspace=null;
const dailyReference=reference=>{const m=String(reference).match(/^(.+) (\d+):(\d+)$/u);return m?{book:m[1],chapter:Number(m[2]),verse:Number(m[3]),endVerse:Number(m[3])}:null;};
function dailyRefLabel(reference){const ref=dailyReference(reference);return ref?displayReference(ref.book,ref.chapter,ref.verse):displayRef(reference);}
function currentDailyLesson(){
 if(dailyState?.legacy!==null&&dailyState?.legacy!==undefined){const p=journalPosition(dailyState.legacy);return {...p,entry:DAILY_PLAN[p.index],theme:DAILY_THEMES[Math.floor(p.index/7)]};}
 const date=dailyState?.selected||dailyDateKey(),saved=calendarEntry(dailyState?.journal||{entries:{}},date),selection=calendarSelection(date),entry=DAILY_COLLECTION.find(e=>e.reference===saved?.reference)||selection;
 return {date,entry,theme:entry.theme};
}
function dailyJourney(){
 if(dailyState.legacy!==null){const old=journalEntry(dailyState.legacyJournal,dailyState.legacy)||{};return {...old,step:dailyState.legacyStep??Math.min(3,old.step||0),response:old.reflection||'',legacy:true};}
 return calendarEntry(dailyState.journal,dailyState.selected)||{step:0,reached:0,response:''};
}
function dailyTouch(){return calendarEntry(dailyState.journal,dailyState.selected,true);}
function dailySeen(){saveJSON('sela.daily.lastPrompt',dailyState.today);}
function saveDailyJourney(){
 const d=dailyState;try{if(d.storageBlocked)throw Error('Unrecognized daily journal');localStorage.setItem(DAILY_CALENDAR_KEY,JSON.stringify(d.journal));d.storageError=false;}catch{d.storageError=true;}
 if($('dailySaveStatus'))$('dailySaveStatus').textContent=dt(d.storageError?'Not saved. Keep this app open and copy your writing.':'Saved on this device');return !d.storageError;
}
function syncDailyNavigation(){
 const visible=dailyState?.visible!==false,active=state.view==='read'&&visible;
 $('navDaily')?.classList.toggle('active',active);$('navDaily')?.setAttribute('aria-expanded',String(visible));$('navDaily')?.setAttribute('aria-current',active?'page':'false');$('navRead')?.classList.toggle('active',state.view==='read'&&!active);$('dailyNav')?.setAttribute('aria-expanded',String(visible));
}
function setDailyVisible(visible,{focus=false}={}){
 if(!dailyState)return;dailyState.visible=visible;if(!visible)dailyWorkspace?.pause();else activateDailyWorkspace();
 $('dailyVerseCard')?.classList.toggle('hidden',!visible);syncDailyNavigation();renderGuidedVisibility();if(focus&&!visible){$('chapterTitle')?.setAttribute('tabindex','-1');$('chapterTitle')?.focus();}
}
async function reopenDailyStudy(){
 guided.mode='daily';if(!dailyState)return;showView('read');closePanel();setDailyVisible(true);setDailyOpen(true);await refreshDaily();$('dailyVerseCard').scrollIntoView?.({behavior:'auto',block:'start'});$('dailyTitle').focus();
}
function activateDailyWorkspace(){
 if(!dailyWorkspace||!dailyState||dailyState.visible===false||guided.enabled&&guided.mode==='guided')return;
 const scope=dailyState.legacy===null?dailyState.selected:'legacy:'+dailyState.legacy;
 dailyWorkspace.activate(scope,dailyReference(currentDailyLesson().entry.reference),dailyState.chapter);
 dailyWorkspace.setView(['read','words','meaning'][dailyJourney().step]||'read');
}
function dailyStatus(j){return j?.completedDate?'Completed':j?'In progress':'Not started';}
function renderDaily(){
 const d=dailyState;if(!d)return;const lesson=currentDailyLesson(),j=dailyJourney(),date=d.legacy===null?d.selected:(j.startedDate||j.legacyDate||'');
 $('dailyVerseCard').lang=uiLanguage();$('dailyVerseCard').classList.toggle('hidden',d.visible===false);syncDailyNavigation();renderGuidedVisibility();
 if(guided.enabled&&guided.mode==='guided'&&guided.catalogLanguage&&guided.catalogLanguage!==uiLanguage()&&!guided.busy)void loadGuidedCatalog(true);
 $('dailyDate').dateTime=date;$('dailyDate').textContent=date||dt('Earlier study plan');$('dailyEyebrow').textContent=dt('Verse of the day');$('dailySubtitle').textContent=dt('A fresh passage for spiritual growth');
 $('dailyTitle').textContent=dailyText(lesson.entry.title);$('dailyReference').textContent=`${dailyRefLabel(lesson.entry.reference)} · ${editionAbbreviation()}`;
 $('dailyProgress').textContent=dt(dailyStatus(d.legacy===null?calendarEntry(d.journal,d.selected):j));$('dailyTheme').textContent=dailyText(lesson.theme);
 $('dailyDetails').classList.toggle('hidden',!d.open);$('dailyExpand').classList.toggle('hidden',d.open);$('dailyLater').classList.toggle('hidden',!d.open);$('dailyExpand').setAttribute('aria-expanded',String(d.open));
 for(const element of $('dailyVerseCard').querySelectorAll('[data-daily-label]'))element.textContent=dt(element.dataset.dailyLabel);
 $('dailyPromptToggle').checked=d.auto;$('dailyClose').title=dt('Close verse of the day');$('dailyClose').setAttribute('aria-label',dt('Close verse of the day'));$('navDailyLabel').textContent=dt('Verse of the day');$('dailyNav').title=dt('Verse of the day');$('dailyNav').setAttribute('aria-label',dt('Verse of the day'));
 $('dailyNewDay').classList.toggle('hidden',!d.pendingDay);$('dailyNewDayText').textContent=dt('A new daily verse is available. Your current study is preserved.');
 $('dailyResume').classList.toggle('hidden',d.legacy===null&&d.selected===d.today&&!d.pendingDay);$('dailyResume').textContent=dt('Open today’s verse');
 $('dailyEntryDates').textContent=d.legacy===null?d.selected:dt('Earlier entries are preserved as originally saved.');
 $('dailyLinks').innerHTML=lesson.entry.links.map(item=>{const reference=typeof item==='string'?item:item.reference;return `<button type="button" class="daily-link" data-daily-ref="${escapeHTML(reference)}"><strong>${escapeHTML(dailyRefLabel(reference))}</strong><span>${escapeHTML(dt('Read in context'))}</span></button>`;}).join('');
 const key=d.selected+':'+d.legacy+':'+state.translation;
 if(d.key===key&&d.payload){$('dailyVerseText').textContent=d.payload.verseText;translationCredits(d.payload,'dailyCredit');}
 else{$('dailyVerseText').textContent=dt(d.loading?'Loading Scripture…':'This verse could not be loaded. Retry or choose another translation.');translationCredits(null,'dailyCredit');}
 $('dailyRetry').classList.toggle('hidden',d.loading||!!d.payload);renderDailyFlow();activateDailyWorkspace();if(d.journalOpen)renderDailyJournal();
}
function renderDailyFlow(){
 if(!dailyState)return;const d=dailyState,j=dailyJourney(),step=j.step||0;
 $('dailySteps').innerHTML=DAILY_STEPS.map((name,i)=>`<button type="button" data-daily-step="${i}" ${i===step?'aria-current="step"':''}><span>${i+1}</span>${escapeHTML(dt(name))}</button>`).join('');$('dailySteps').setAttribute('aria-label',dt('Daily study steps'));
 $('dailyStepStatus').textContent=`${step+1} / 4 · ${dt(DAILY_STEPS[step])}`;$('dailyReflectionStage').classList.toggle('hidden',step!==3);$('dailyStudyWorkspace').classList.toggle('hidden',step===3);
 $('dailyConnections').classList.toggle('hidden',step===3);
 $('dailyBack').disabled=step===0;$('dailyNext').classList.toggle('hidden',step===3);$('dailyNext').textContent=step<3?`${dt('Continue')}: ${dt(DAILY_STEPS[step+1])} →`:dt('Continue');
 $('dailyStart').textContent=dt(j.completedDate?'Review today’s study':j.reached?'Resume daily study':'Begin daily study');$('dailyComplete').classList.toggle('hidden',step!==3||d.legacy!==null);$('dailyComplete').disabled=!!j.completedDate;$('dailyComplete').textContent=dt(j.completedDate?'Study completed ✓':'Finish today’s study');
 $('dailyQuestion').textContent=dt('What stands out to you in this passage, and how might it shape your understanding or response?');$('dailyReflection').disabled=d.legacy!==null;
 $('dailyReflection').classList.toggle('hidden',d.legacy!==null);
 if(document.activeElement!==$('dailyReflection'))$('dailyReflection').value=j.response||'';
 $('dailyLegacyReflection').classList.toggle('hidden',d.legacy===null);$('dailyLegacyReflection').textContent=d.legacy!==null?[j.reflection&&`${dt('Earlier reflection')}: ${j.reflection}`,j.practice&&`${dt('Earlier practice response')}: ${j.practice}`].filter(Boolean).join('\n\n'):'';
 $('dailySaveStatus').textContent=dt(d.storageError?'Not saved. Keep this app open and copy your writing.':'Saved on this device');
 if(dailyWorkspace&&step<3)dailyWorkspace.setView(['read','words','meaning'][step]);
}
function setDailyStep(value){
 if(!dailyState)return;const step=Math.max(0,Math.min(3,Math.trunc(Number(value))||0));dailyState.started=true;dailyState.lastInteraction=Date.now();
 if(dailyState.legacy!==null)dailyState.legacyStep=step;else{const j=dailyTouch();j.step=step;j.reached=Math.max(j.reached,step);j.updatedAt=new Date().toISOString();saveDailyJourney();}
 dailyState.open=true;dailySeen();renderDaily();
}
async function selectDailyDate(date){
 if(!Number.isFinite(dailyDayNumber(date)))return;dailyWorkspace?.pause();dailyState.selected=date;dailyState.legacy=null;dailyState.started=false;dailyState.pendingDay=null;dailyState.open=true;dailyState.key='';dailyState.journalOpen=false;$('dailyJournal').classList.add('hidden');
 guided.mode='daily';showView('read');closePanel();setDailyVisible(true);await refreshDaily(true);$('dailyVerseCard').scrollIntoView?.({behavior:'auto',block:'start'});
}
async function selectDailyLesson(ordinal){
 if(!Number.isSafeInteger(ordinal)||ordinal<0)return;dailyWorkspace?.pause();dailyState.legacy=ordinal;dailyState.legacyStep=null;dailyState.key='';dailyState.open=true;dailyState.journalOpen=false;$('dailyJournal').classList.add('hidden');guided.mode='daily';showView('read');setDailyVisible(true);await refreshDaily(true);
}
function openDailyJournal(){if(!dailyState)return;guided.mode='daily';showView('read');closePanel();setDailyVisible(true);dailyState.journalOpen=true;$('dailyJournal').classList.remove('hidden');renderDailyJournal();}
function renderDailyJournal(){
 const d=dailyState,old=d.journalView==='earlier';$('dailyJournalTitle').textContent=dt('Study journal');$('dailyJournalNote').textContent=dt('Each date has its own verse and reflection. Missed days do not hold back today’s verse.');
 $('dailyJournalCycle').innerHTML=`<option value="daily">${escapeHTML(dt('Daily entries'))}</option><option value="earlier">${escapeHTML(dt('Earlier study plan'))}</option>`;$('dailyJournalCycle').value=old?'earlier':'daily';
 $('dailyJournalList').innerHTML=old?Object.entries(d.legacyJournal.entries).sort((a,b)=>Number(b[0])-Number(a[0])).map(([ordinal,record])=>`<details class="journal-entry"><summary>${escapeHTML(dailyRefLabel(record.reference))} · ${escapeHTML(record.startedDate||record.legacyDate||dt('Earlier study plan'))}</summary><p class="journal-writing">${escapeHTML(record.reflection||'')}</p><p class="journal-writing">${escapeHTML(record.practice||'')}</p><button type="button" class="daily-secondary" data-daily-lesson="${ordinal}">${escapeHTML(dt('Review this study'))}</button></details>`).join(''):Object.entries(d.journal.entries).sort((a,b)=>b[0].localeCompare(a[0])).map(([date,record])=>`<details class="journal-entry"><summary>${escapeHTML(date)} · ${escapeHTML(dailyRefLabel(record.reference))} · ${escapeHTML(dt(dailyStatus(record)))}</summary><p class="journal-writing">${escapeHTML(record.response||dt('No reflection yet.'))}</p><button type="button" class="daily-secondary" data-daily-date="${date}">${escapeHTML(dt('Review this study'))}</button></details>`).join('')||`<p>${escapeHTML(dt('No saved daily studies yet.'))}</p>`;
 $('dailyLegacyNotes').innerHTML=(d.legacyBlocked?`<p role="status">${escapeHTML(dt('Earlier journal data could not be read. The stored data has not been replaced.'))}</p>`:'')+`<h3>${escapeHTML(dt('Earlier verse notes'))}</h3>`+Object.entries(state.notes).filter(([ref,note])=>validDailyReference(ref)&&typeof note==='string'&&note.trim()).map(([ref,note])=>`<details><summary>${escapeHTML(dailyRefLabel(ref))}</summary><p class="journal-writing">${escapeHTML(note)}</p></details>`).join('');
}
async function refreshDaily(force=false,now=new Date()){
 const d=dailyState;if(!d)return;const today=dailyDateKey(now);
 if(today!==d.today){
  const active=d.storageError||d.lastInteraction&&Date.now()-d.lastInteraction<120000&&d.open&&d.visible||dailyWorkspace?.busy||d.legacy!==null||d.selected!==d.today;
  d.today=today;d.date=today;if(active)d.pendingDay=today;else {d.selected=today;d.started=false;d.key='';d.open=d.auto&&savedJSON('sela.daily.lastPrompt','')!==today;}
 }
 const key=d.selected+':'+d.legacy+':'+state.translation;if(!force&&d.key===key){renderDaily();return;}
 d.abort?.abort();dailyWorkspace?.pause();const ctrl=new AbortController();d.abort=ctrl;d.key=key;d.payload=null;d.chapter=null;d.loading=true;renderDaily();
 const ref=dailyReference(currentDailyLesson().entry.reference),translation=state.translation;
 try{const data=await requestChapter(new URLSearchParams({book:ref.book,chapter:ref.chapter,translation}),ctrl.signal);if(ctrl.signal.aborted||d.abort!==ctrl||translation!==state.translation)return;const verse=data.verses?.find(v=>Number(v.verse)<=ref.verse&&Number(v.verseEnd||v.verse)>=ref.verse);if(!verse?.text)throw Error('Daily verse unavailable');d.chapter=data;d.payload={verseText:verse.text,copyright:data.copyright,attribution:data.attribution};}
 catch{ /* Inline failure preserves the reader and private writing. */ }
 finally{if(d.abort===ctrl&&!ctrl.signal.aborted){d.loading=false;renderDaily();}}
}
function setDailyOpen(open){if(!dailyState)return;dailyState.open=open;dailySeen();renderDaily();}
async function openDailyPassage(reference,mode='study'){
 setDailyVisible(true);dailyState.open=true;dailyState.started=true;await dailyWorkspace.open(reference);setDailyStep(mode==='meaning'?2:mode==='context'?0:1);
}
async function openDailyTool(mode){setDailyStep(mode==='meaning'?2:1);activateDailyWorkspace();}
function initDaily(){
 if(!$('dailyVerseCard'))return;const today=dailyDateKey();let loaded,legacy=null,legacyBlocked=false;
 try{const raw=localStorage.getItem(DAILY_CALENDAR_KEY);loaded=loadDailyCalendar(raw?JSON.parse(raw):null);}catch{loaded={journal:loadDailyCalendar(null).journal,blocked:true};}
 try{const raw=localStorage.getItem(STUDY_JOURNAL_KEY);legacy=raw?JSON.parse(raw):null;if(raw&&(!legacy||legacy.schema!==1||!journalObject(legacy.entries)||legacy.planId&&legacy.planId!==DAILY_PLAN_ID))legacyBlocked=true;}catch{legacyBlocked=true;}
 dailyState={today,date:today,selected:today,legacy:null,legacyStep:null,legacyJournal:legacyBlocked?{entries:{}}:loadStudyJournal(legacy,{anchor:savedJSON('sela.daily.anchor',''),journeys:savedJSON('sela.daily.journeys',{}),completed:savedJSON('sela.daily.completed',{})}),legacyBlocked,journal:loaded.journal,storageBlocked:loaded.blocked,storageError:loaded.blocked,visible:true,open:false,auto:savedJSON('sela.daily.auto',true)!==false,journalOpen:false,journalView:'daily',started:false,lastInteraction:0,pendingDay:null,key:'',payload:null,chapter:null};
 dailyState.open=dailyState.auto&&savedJSON('sela.daily.lastPrompt','')!==today;if(dailyState.open)dailySeen();
 const cache=savedJSON('sela.dailyStudies.v1',{}),studies=cache&&typeof cache==='object'&&!Array.isArray(cache)?cache:{},rawBackground=savedJSON('sela.dailyBackground.v1',{}),backgrounds=rawBackground&&typeof rawBackground==='object'&&!Array.isArray(rawBackground)?rawBackground:{};
 const backgroundKey=(translation,reference,study)=>`${translation}:${reference}:${study.studyRevision}:${state.scriptureBackground?.sourceRevision}`;
 dailyWorkspace=createDailyStudy({root:$('dailyStudyWorkspace'),api,chapter:requestChapter,readingPending:()=>dailyState.loading,settings:()=>({translation:state.translation,language:uiLanguage(),ai:state.aiEnabled,combined:state.combinedStudy,background:state.scriptureBackground,contextualWords:state.contextualWords,chat:state.passageChat}),translate:dt,parseReference,referenceLabel:displayRef,evidenceHTML:backgroundEvidence,onReferenceOpen:()=>setDailyStep(0),
  readStudy:(translation,reference)=>studies[translation+':'+reference]||state.studies[translation+':'+reference],
  writeStudy:(translation,reference,study)=>{studies[translation+':'+reference]=study;while(Object.keys(studies).length>40)delete studies[Object.keys(studies)[0]];saveJSON('sela.dailyStudies.v1',studies);},
  readBackground:(translation,reference,study)=>{const data=backgrounds[backgroundKey(translation,reference,study)];return data&&data.reference===reference&&data.studyRevision===study.studyRevision&&data.sourceRevision===state.scriptureBackground?.sourceRevision?data:null;},
  writeBackground:(translation,reference,study,data)=>{if(!data.combinedContext)return;backgrounds[backgroundKey(translation,reference,study)]=data;while(Object.keys(backgrounds).length>20)delete backgrounds[Object.keys(backgrounds)[0]];saveJSON('sela.dailyBackground.v1',backgrounds);},
  saveAnswer:(reference,text,meta)=>{const sources=(meta.evidence||[]).map(s=>`${s.reference||s.id} — ${s.edition||s.identifier||''}\n${s.text||''}`).join('\n\n'),addition=`${reference} (${meta.translation.toUpperCase()})\n${meta.question}\n\n${text}${sources?'\n\n'+dt('Sources used')+':\n'+sources:''}`,next={...state.notes,[reference]:[state.notes[reference],addition].filter(Boolean).join('\n\n')};try{localStorage.setItem('sela.notes',JSON.stringify(next));}catch{toast(dt('The answer was not saved. Your existing notes are unchanged.'));return false;}state.notes=next;if(refKey()===reference&&document.activeElement!==$('noteInput'))$('noteInput').value=next[reference];renderSaved();return true;}
 });
 $('dailyClose').addEventListener('click',()=>setDailyVisible(false,{focus:true}));$('navDaily').addEventListener('click',()=>void reopenDailyStudy());$('dailyNav').addEventListener('click',()=>void selectDailyDate(dailyState.today));
 $('dailyExpand').addEventListener('click',()=>setDailyOpen(true));$('dailyLater').addEventListener('click',()=>setDailyOpen(false));$('dailyRetry').addEventListener('click',()=>void refreshDaily(true));
 $('dailyPromptToggle').addEventListener('change',event=>{dailyState.auto=event.target.checked;saveJSON('sela.daily.auto',dailyState.auto);});
 $('dailyStart').addEventListener('click',()=>{dailyState.started=true;if(dailyState.legacy===null){dailyTouch();saveDailyJourney();}setDailyOpen(true);});
 $('dailyResume').addEventListener('click',()=>void selectDailyDate(dailyState.today));$('dailyNewDayOpen').addEventListener('click',()=>void selectDailyDate(dailyState.today));
 $('dailyBack').addEventListener('click',()=>setDailyStep(dailyJourney().step-1));$('dailyNext').addEventListener('click',()=>setDailyStep(dailyJourney().step+1));
 $('dailySteps').addEventListener('click',event=>{const b=event.target.closest('[data-daily-step]');if(b)setDailyStep(Number(b.dataset.dailyStep));});
 $('dailyReflection').addEventListener('input',event=>{if(dailyState.legacy!==null)return;const j=dailyTouch();j.response=event.target.value;j.updatedAt=new Date().toISOString();dailyState.started=true;saveDailyJourney();});
 $('dailyComplete').addEventListener('click',()=>{if(dailyState.legacy!==null||dailyJourney().step!==3)return;const j=dailyTouch();j.completedDate=dailyDateKey();j.updatedAt=new Date().toISOString();saveDailyJourney();renderDaily();});
 $('dailyJournalOpen').addEventListener('click',openDailyJournal);$('savedJournalOpen')?.addEventListener('click',openDailyJournal);$('dailyJournalClose').addEventListener('click',()=>{dailyState.journalOpen=false;$('dailyJournal').classList.add('hidden');});
 $('dailyJournalCycle').addEventListener('change',event=>{dailyState.journalView=event.target.value;renderDailyJournal();});
 $('dailyVerseCard').addEventListener('click',event=>{const old=event.target.closest('[data-daily-lesson]'),date=event.target.closest('[data-daily-date]'),link=event.target.closest('[data-daily-ref]');if(old)void selectDailyLesson(Number(old.dataset.dailyLesson));if(date)void selectDailyDate(date.dataset.dailyDate);if(link)void openDailyPassage(link.dataset.dailyRef,'context');});
 for(const type of ['click','input'])$('dailyVerseCard').addEventListener(type,()=>{dailyState.lastInteraction=Date.now();});
 const resume=()=>{if(document.visibilityState!=='hidden')void refreshDaily();};document.addEventListener?.('visibilitychange',resume);window.addEventListener('focus',resume);if(typeof setInterval==='function')setInterval(resume,60000);void refreshDaily();
}

// END SELA DAILY
// BEGIN SELA BACKGROUND AND ABOUT
Object.assign(ROMANIAN,{
 'About':'Despre SELA','About SELA':'Despre SELA','Close About':'Închide pagina Despre SELA',
 'Scripture Background & Connections':'Context biblic și conexiuni',
 'Discover the references, practices and beliefs behind the author’s words.':'Descoperă trimiterile, practicile și credințele din spatele cuvintelor autorului.',
 'Explore background and connections':'Explorează contextul și conexiunile',
 'Exploring background…':'Se explorează contextul…',
 'Why it matters here':'De ce contează aici','Christian connection':'Conexiune creștină',
 'Additional background is temporarily unavailable. Your existing study is ready.':'Contextul suplimentar nu este disponibil momentan. Studiul existent este disponibil.',
 'Published English source excerpt':'Fragment din sursa publicată în engleză',
 'Source setting and perspective':'Datarea și perspectiva sursei',
 'Bundled reader release':'Versiunea inclusă a cititorului',
 'Explore the Scripture. Understand the language. Pause and reflect.':'Explorează Scriptura. Înțelege limbajul. Oprește-te și reflectează.'
});
const ABOUT_COPY={
 en:{intro:'SELA stands for Scriptural Exploration and Language Analysis. It helps people explore God’s Word with greater depth, clarity and understanding—whether they are opening the Bible for the first time or have studied it for years.',
  commitments:[['Scriptural','Scripture is the foundation and authority for study.'],['Exploration','Readers are encouraged to ask questions, investigate context and discover meaningful connections.'],['Language','Original Hebrew, Aramaic and Greek words help illuminate the biblical text.'],['Analysis','Careful examination of wording, context and the author’s message supports deeper understanding.']],
  name:'SELA also echoes the biblical term Selah (סֶלָה), found in the Psalms and Habakkuk. Generally understood as a musical or liturgical marker, it is often associated with a pause or interlude. Its precise ancient meaning is not established, but it offers a fitting devotional inspiration: pause, consider and reflect on what you have read.',
  methodHeading:'Our approach to Meaning & Context',method:'SELA’s Meaning & Context section is guided by historical-grammatical exegesis: seeking to understand what the biblical author communicated through the words of the passage within its literary and historical setting.',
  steps:[['The text itself','Its wording, important phrases and the flow of the author’s argument.'],['Language in context','How original-language words contribute to the passage’s meaning.'],['The surrounding Scripture','How nearby verses and the larger book shape understanding.'],['The original setting','The audience, circumstances and relevant cultural background.'],['Biblical connections','How related passages illuminate the text and its theological significance.']],
  foundation:'Study is grounded in historic, orthodox Christian faith and an evangelical understanding of Scripture. Different literary forms—including narrative, poetry, prophecy, wisdom and letters—are considered according to how they communicate.',
  ai:'AI-assisted explanations support exploration, while Scripture remains the foundation and authority.',
  journeyHeading:'Deeper understanding at your own pace',journey:'SELA brings together original-language word study, passage explanations, interactive questions and guided daily reflection. Readers can examine a word, explore a broader passage, ask follow-up questions or revisit their notes and reflections.',
  invitation:'The reader chooses the depth and direction. SELA invites thoughtful discovery, prayerful consideration and personal conviction, helping each person grow from their current understanding into a richer knowledge of God’s Word.'},
 ro:{intro:'SELA înseamnă Scriptural Exploration and Language Analysis — Explorarea Scripturii și analiza limbajului. Îi ajută pe cititori să exploreze Cuvântul lui Dumnezeu cu mai multă profunzime, claritate și înțelegere, fie că deschid Biblia pentru prima dată, fie că o studiază de mulți ani.',
  commitments:[['Scriptural — Scriptură','Scriptura este temelia și autoritatea studiului.'],['Exploration — Explorare','Cititorii sunt încurajați să pună întrebări, să cerceteze contextul și să descopere conexiuni relevante.'],['Language — Limbaj','Cuvintele originale ebraice, aramaice și grecești ajută la înțelegerea textului biblic.'],['Analysis — Analiză','Examinarea atentă a formulării, contextului și mesajului autorului susține o înțelegere mai profundă.']],
  name:'Numele SELA amintește și de termenul biblic Selah (סֶלָה), întâlnit în Psalmi și Habacuc. În general, este înțeles ca un semn muzical sau liturgic, asociat adesea cu o pauză sau un interludiu. Sensul său antic exact nu este stabilit, dar oferă o inspirație potrivită pentru studiu: oprește-te, cugetă și reflectează la ceea ce ai citit.',
  methodHeading:'Abordarea secțiunii Sens și context',method:'Secțiunea Sens și context este ghidată de exegeza istorico-gramaticală: căutarea sensului pe care autorul biblic l-a comunicat prin cuvintele pasajului, în cadrul său literar și istoric.',
  steps:[['Textul însuși','Formularea, expresiile importante și desfășurarea argumentului autorului.'],['Limbajul în context','Felul în care cuvintele din limbile originale contribuie la sensul pasajului.'],['Scriptura din jur','Felul în care versetele apropiate și cartea în ansamblu modelează înțelegerea.'],['Cadrul original','Destinatarii, împrejurările și contextul cultural relevant.'],['Conexiunile biblice','Felul în care pasajele înrudite luminează textul și semnificația sa teologică.']],
  foundation:'Studiul este întemeiat pe credința creștină istorică, în acord cu învățătura creștină ortodoxă în sensul de dreaptă credință, și pe o înțelegere evanghelică a Scripturii. Formele literare diferite, precum narațiunea, poezia, profeția, literatura sapiențială și epistolele, sunt luate în considerare potrivit modului în care comunică.',
  ai:'Explicațiile asistate de inteligența artificială sprijină explorarea, iar Scriptura rămâne temelia și autoritatea.',
  journeyHeading:'O înțelegere mai profundă, în ritmul tău',journey:'SELA reunește studiul cuvintelor din limbile originale, explicațiile pasajelor, întrebările interactive și reflecția zilnică ghidată. Cititorii pot examina un cuvânt, explora un pasaj mai amplu, pune întrebări suplimentare sau reveni la notițele și reflecțiile lor.',
  invitation:'Cititorul alege profunzimea și direcția. SELA invită la descoperire atentă, cugetare în rugăciune și convingere personală, ajutând fiecare persoană să înainteze de la înțelegerea sa actuală spre o cunoaștere mai bogată a Cuvântului lui Dumnezeu.'}
};
function openAbout(){
 closeSidebar();let dialog=$('aboutDialog');
 if(!dialog){dialog=document.createElement('dialog');dialog.id='aboutDialog';dialog.className='about-dialog';dialog.setAttribute('aria-labelledby','aboutHeading');document.body.append(dialog);}
 const c=ABOUT_COPY[uiLanguage()];
 const list=items=>`<ul>${items.map(([a,b])=>`<li><strong>${escapeHTML(a)}</strong> — ${escapeHTML(b)}</li>`).join('')}</ul>`;
 dialog.innerHTML=`<div class="about-toolbar"><strong>SELA</strong><button type="button" class="secondary-btn" id="closeAbout">${t('Close About')}</button></div><article class="about-copy" lang="${uiLanguage()}"><h1 id="aboutHeading" tabindex="-1">${t('About SELA')}</h1><p>${escapeHTML(c.intro)}</p>${list(c.commitments)}<p>${escapeHTML(c.name)}</p><p class="source-label"><a href="https://learn.ligonier.org/articles/what-selah-means-in-the-bible" target="_blank" rel="noopener noreferrer">${uiLanguage()==='ro'?'Despre termenul Selah — Ligonier':'About the term Selah — Ligonier'}</a></p><h2>${escapeHTML(c.methodHeading)}</h2><p>${escapeHTML(c.method)}</p>${list(c.steps)}<p>${escapeHTML(c.foundation)}</p><p>${escapeHTML(c.ai)}</p><h2>${escapeHTML(c.journeyHeading)}</h2><p>${escapeHTML(c.journey)}</p><p>${escapeHTML(c.invitation)}</p><p class="about-motto">${t('Explore the Scripture. Understand the language. Pause and reflect.')}</p><footer><span>${t('SELA release')} <span data-sela-release></span></span><br><small>${t('Bundled reader release')}: v${escapeHTML(SELA_RELEASE.version)}</small></footer></article>`;
 $('closeAbout').addEventListener('click',()=>{dialog.close();$('navAbout')?.focus();});
 if(!dialog.open)dialog.showModal();renderRelease();$('aboutHeading').focus();
}
const backgroundSessions=new Map();let backgroundRequest=null;
function backgroundIdentity(study=state.studies[studyKey()]){return study?.studyRevision?`${studyKey()}:${study.studyRevision}:${state.scriptureBackground?.sourceRevision}`:null;}
function mountScriptureBackground(study){
 if(state.combinedStudy?.enabled){renderCombinedStudy(study);return;}
 $('scriptureBackground')?.remove();
 if(!state.scriptureBackground?.enabled||!state.aiEnabled||study!==state.studies[studyKey()]||!study?.chatContext)return;
 const id=backgroundIdentity(study),session=backgroundSessions.get(id);
 if(session?.data&&session.data.connections.length===0&&session.data.state==='complete')return;
 const host=document.createElement('section');host.id='scriptureBackground';host.className='scripture-background';host.setAttribute('aria-labelledby','backgroundHeading');
 let html=`<h4 id="backgroundHeading">${t('Scripture Background & Connections')}</h4><p>${t('Discover the references, practices and beliefs behind the author’s words.')}</p>`;
 if(session?.data?.state==='partial'){
  html+=`<p class="source-label" role="status">${t(partialBackgroundMessage(session.data))}</p>${session.data.retrieval?.retryable!==false?`<button type="button" class="secondary-btn" data-background-load ${session.pending?'disabled':''}>${t(session.pending?'Exploring background…':'Retry missing references')}</button>`:''}${session.pending?` <button type="button" class="secondary-btn" data-background-cancel>${t('Cancel')}</button>`:''}`;
 }
 if(session?.data?.connections.length){
  html+=session.data.connections.map(c=>`<details class="background-connection"><summary>${escapeHTML(c.title)}</summary><p>${escapeHTML(c.background)}</p><h5>${t('Why it matters here')}</h5><p>${escapeHTML(c.significance)}</p>${c.christianConnection?`<h5>${t('Christian connection')}</h5><p>${escapeHTML(c.christianConnection)}</p>`:''}${backgroundEvidence(session.data.evidence.filter(s=>[...c.selectedSourceIds,...c.backgroundSourceIds].includes(s.id)))}</details>`).join('');
 }else if(session?.data?.state!=='partial'){
  html+=`<button type="button" class="secondary-btn" data-background-load ${session?.pending?'disabled':''}>${t(session?.pending?'Exploring background…':'Explore background and connections')}</button>${session?.pending?` <button type="button" class="secondary-btn" data-background-cancel>${t('Cancel')}</button>`:''}${session?.unavailable?`<p class="source-label" role="status">${t('Additional background is temporarily unavailable. Your existing study is ready.')}</p>`:''}`;
 }
 host.innerHTML=html;host.addEventListener('click',e=>{
  if(e.target.closest('[data-background-load]'))void loadScriptureBackground();
  if(e.target.closest('[data-background-cancel]')){backgroundRequest?.abort();if(session)session.pending=false;mountScriptureBackground(study);}
 });
 const chat=$('passageChat');if(chat)chat.before(host);else $('meaningContent').append(host);
}
function backgroundEvidence(evidence){
 return `<details class="evidence-list"><summary>${t('Sources used')}</summary>${evidence.map(s=>{
  const historic=s.kind==='historical';
  const links=(s.attribution||[]).map(a=>{
   let safe;try{if(new URL(a.url).protocol==='https:')safe=a.url;}catch{}
   return `${safe?`<a href="${escapeHTML(safe)}" target="_blank" rel="noopener noreferrer">${escapeHTML(a.name||a.id||t('Source'))}</a>`:escapeHTML(a.name||a.id||'')} ${escapeHTML(a.license||'')}`;
  }).join(' · ');
  return `<div class="evidence-record"><strong>${escapeHTML(displayRef(s.reference))}</strong><small>${escapeHTML(s.edition)}${historic?' · '+t('Published English source excerpt'):''}</small>${historic?`<p class="source-label">${escapeHTML(s.date)} ${escapeHTML(s.perspective)}</p>`:''}<p dir="auto" lang="${historic?'en':''}">${escapeHTML(s.text)}</p>${historic?`<p class="source-label">${escapeHTML(s.contextNote)}</p>`:''}<small>${links}</small></div>`;
 }).join('')}</details>`;
}
async function loadScriptureBackground(){
 const study=state.studies[studyKey()],id=backgroundIdentity(study);
 if(!id||!state.scriptureBackground?.enabled||backgroundSessions.get(id)?.pending)return;
 if(backgroundSessions.size>=40)backgroundSessions.delete(backgroundSessions.keys().next().value);
 const session={pending:true,data:backgroundSessions.get(id)?.data||null,unavailable:false};backgroundSessions.set(id,session);
 const controller=new AbortController();backgroundRequest?.abort();backgroundRequest=controller;
 const serial=state.studySerial,reference=refKey(),translation=state.translation;
 mountScriptureBackground(study);
 try{
  const data=await api('/api/scripture-background',{method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,
   body:JSON.stringify({book:state.book,chapter:state.chapter,verse:state.selected,endVerse:selectionNumbers().at(-1),translation,study})});
  if(controller.signal.aborted||serial!==state.studySerial||id!==backgroundIdentity()||!state.scriptureBackground?.enabled)return;
  if(data.reference!==reference||data.language!==uiLanguage()||data.studyRevision!==study.studyRevision||!Array.isArray(data.connections)||!Array.isArray(data.evidence))throw Error('Background response does not match study.');
  if(['complete','partial'].includes(data.state))session.data=data;
  else session.unavailable=true;
 }catch{if(!controller.signal.aborted&&id===backgroundIdentity())session.unavailable=true;}
 finally{session.pending=false;if(backgroundRequest===controller)backgroundRequest=null;if(id===backgroundIdentity())mountScriptureBackground(study);}
}
// BEGIN SELA COMBINED STUDY
Object.assign(ROMANIAN,{
 'Study ready. Adding sourced background and connections…':'Studiul este gata. Se adaugă context și conexiuni documentate…',
 'Background the audience understood':'Contextul cunoscut de publicul inițial',
 'Supporting historical writings':'Scrieri istorice relevante',
 'Deeper Scripture connections':'Conexiuni biblice aprofundate',
 'Add background and connections':'Adaugă context și conexiuni',
 'Retry background only':'Reîncearcă doar contextul suplimentar',
 'Background paused. Your study and conversation remain available.':'Contextul suplimentar a fost oprit. Studiul și conversația rămân disponibile.',
 'Additional background is temporarily unavailable. Your study and conversation remain available.':'Contextul suplimentar nu este disponibil momentan. Studiul și conversația rămân disponibile.',
 'Study the selected passage, then add sourced background and connections where relevant.':'Studiază pasajul selectat, apoi adaugă context și conexiuni documentate, acolo unde sunt relevante.',
 'Your saved study remains available. Regenerate its explanation to renew access to additional sources.':'Studiul salvat rămâne disponibil. Regenerează explicația pentru a reînnoi accesul la sursele suplimentare.',
 'Biblical connection':'Conexiune biblică',
 'Some additional references could not be loaded. Available background is shown below.':'Unele trimiteri suplimentare nu au putut fi încărcate. Contextul disponibil este afișat mai jos.',
 'Your study is ready. Some additional references could not be loaded.':'Studiul este gata. Unele trimiteri suplimentare nu au putut fi încărcate.',
 'Your saved background remains available. Additional background could not be refreshed.':'Contextul salvat rămâne disponibil. Contextul suplimentar nu a putut fi reîmprospătat.',
 'Retry missing references':'Reîncearcă trimiterile lipsă'
});
function partialBackgroundMessage(data){if(data?.serviceIssue)return 'Your saved background remains available. Additional background could not be refreshed.';return data?.connections?.length?'Some additional references could not be loaded. Available background is shown below.':'Your study is ready. Some additional references could not be loaded.';}
function coreStudy(study){const {backgroundStudy,...core}=study;return core;}
const combinedStored=savedJSON('sela.studyBackground.v1',{});
const combinedSaved=combinedStored&&typeof combinedStored==='object'&&!Array.isArray(combinedStored)?combinedStored:{};
function combinedData(study){
 if(!state.combinedStudy?.enabled)return null;
 const data=backgroundSessions.get(backgroundIdentity(study))?.data||combinedSaved[backgroundIdentity(study)];
 return data&&data.studyRevision===study?.studyRevision&&data.reference===refKey()&&data.language===uiLanguage()&&
  data.sourceRevision===state.scriptureBackground?.sourceRevision&&Array.isArray(data.connections)&&Array.isArray(data.evidence)&&
  data.evidence.every(s=>s&&typeof s.id==='string'&&typeof s.text==='string')&&
  data.connections.every(c=>c&&['title','background','significance','christianConnection'].every(k=>typeof c[k]==='string')&&['selectedSourceIds','backgroundSourceIds'].every(k=>Array.isArray(c[k])&&c[k].every(id=>data.evidence.some(s=>s.id===id))))?data:null;
}
function combinedSlots(study,slot){
 return state.combinedStudy?.enabled&&study===state.studies[studyKey()]&&study?.chatContext?`<div id="combined${slot}" class="combined-study-${slot.toLowerCase()}"></div>`:'';
}
function renderCombinedStudy(study){
 if(!state.combinedStudy?.enabled||study!==state.studies[studyKey()])return;
 const progress=$('combinedProgress'),history=$('combinedHistorical'),scripture=$('combinedConnections');if(!progress)return;
 const session=backgroundSessions.get(backgroundIdentity(study)),data=combinedData(study);
 let message='',action='';
 if(session?.pending){message=t('Study ready. Adding sourced background and connections…');action=`<button type="button" class="daily-text-button" data-combined-cancel>${t('Cancel')}</button>`;}
 else if(session?.renew){message=t('Your saved study remains available. Regenerate its explanation to renew access to additional sources.');action=`<button type="button" class="secondary-btn" data-combined-renew>${t('Regenerate explanation')}</button>`;}
 else if(data?.state==='partial'){message=t(partialBackgroundMessage(data));if(data.retrieval?.retryable!==false||data.serviceIssue?.retryable)action=`<button type="button" class="secondary-btn" data-combined-load>${t('Retry missing references')}</button>`;}
 else if(session?.unavailable){message=t(data?.connections?.length?'Your saved background remains available. Additional background could not be refreshed.':'Additional background is temporarily unavailable. Your study and conversation remain available.');action=`<button type="button" class="secondary-btn" data-combined-load>${t('Retry background only')}</button>`;}
 else if(session?.cancelled){message=t('Background paused. Your study and conversation remain available.');action=`<button type="button" class="secondary-btn" data-combined-load>${t('Retry background only')}</button>`;}
 else if(!data&&study.chatContext&&state.aiEnabled){action=`<button type="button" class="secondary-btn" data-combined-load>${t('Add background and connections')}</button>`;}
 progress.innerHTML=`${message?`<p role="status" aria-live="polite">${escapeHTML(message)}</p>`:''}${action}`;
 if(history)history.innerHTML=data?.connections.length?`<details class="combined-study-detail"><summary>${t('Background the audience understood')}</summary>${data.connections.map(c=>`<article><h5>${escapeHTML(c.title)}</h5><p>${escapeHTML(c.background)}</p><h5>${t('Why it matters here')}</h5><p>${escapeHTML(c.significance)}</p>${backgroundEvidence(data.evidence.filter(s=>s.kind==='scripture'&&[...c.selectedSourceIds,...c.backgroundSourceIds].includes(s.id)))}</article>`).join('')}</details>`:'';
 const cited=new Set((data?.connections||[]).flatMap(c=>[...c.selectedSourceIds,...c.backgroundSourceIds]));
 const historic=data?.connections.length?data.evidence.filter(s=>s.kind==='historical'&&cited.has(s.id)):[];
 if(history&&historic.length)history.innerHTML+=`<details class="combined-study-detail"><summary>${t('Supporting historical writings')}</summary>${backgroundEvidence(historic)}</details>`;
 const biblical=data?.connections.filter(c=>c.backgroundSourceIds.some(id=>data.evidence.some(s=>s.id===id&&s.kind==='scripture')))||[];
 if(scripture)scripture.innerHTML=biblical.length?`<details class="combined-study-detail"><summary>${t('Deeper Scripture connections')}</summary>${biblical.map(c=>`<article><h5>${escapeHTML(c.title)}</h5><p>${escapeHTML(c.christianConnection||c.significance)}</p>${backgroundEvidence(data.evidence.filter(s=>s.kind==='scripture'&&[...c.selectedSourceIds,...c.backgroundSourceIds].includes(s.id)))}</article>`).join('')}</details>`:'';
 // Update only these additive slots: never recreate chat inputs, draft or focus.
}
async function loadCombinedStudy(){
 const key=studyKey(),study=state.studies[key],id=backgroundIdentity(study);
 if(!state.aiEnabled||!state.combinedStudy?.enabled||!study?.chatContext||!id||backgroundSessions.get(id)?.pending)return;
 const prior=combinedData(study),session={pending:true,data:prior,unavailable:false,cancelled:false};
 if(backgroundSessions.size>=40)backgroundSessions.delete(backgroundSessions.keys().next().value);
 backgroundSessions.set(id,session);
 const controller=new AbortController();backgroundRequest?.abort();backgroundRequest=controller;
 const serial=state.studySerial,reference=refKey(),translation=state.translation;
 renderCombinedStudy(study);
 try{
  if(!state.scriptureBackground?.enabled)throw Error('Background unavailable');
  const data=await api('/api/scripture-background',{method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,
   body:JSON.stringify({book:state.book,chapter:state.chapter,verse:state.selected,endVerse:selectionNumbers().at(-1),translation,study:coreStudy(study)})});
  if(controller.signal.aborted||serial!==state.studySerial||state.studies[key]!==study||id!==backgroundIdentity()||!state.combinedStudy?.enabled)return;
  if(data.reference!==reference||data.language!==uiLanguage()||data.studyRevision!==study.studyRevision||data.sourceRevision!==state.scriptureBackground?.sourceRevision||!Array.isArray(data.connections)||!Array.isArray(data.evidence))throw Error('Mismatched background');
  if(['complete','partial'].includes(data.state)&&typeof data.combinedContext==='string'){
   session.data=data;combinedSaved[id]=data;
   while(Object.keys(combinedSaved).length>20)delete combinedSaved[Object.keys(combinedSaved)[0]];
   saveJSON('sela.studyBackground.v1',combinedSaved);
   // A partial result is usable, reviewed background, not an outage.
  }else session.unavailable=true;
 }catch(error){if(!controller.signal.aborted&&state.studies[key]===study&&id===backgroundIdentity()){session.unavailable=true;session.renew=error.status===409&&/Regenerate|expired study|Invalid study context/iu.test(error.message||'');}}
 finally{
  session.pending=false;if(controller.signal.aborted)session.cancelled=true;
  if(backgroundRequest===controller)backgroundRequest=null;
  if(serial===state.studySerial&&state.studies[key]===study&&id===backgroundIdentity())renderCombinedStudy(study);
 }
}
// END SELA COMBINED STUDY

// END SELA BACKGROUND AND ABOUT

// BEGIN SELA GUIDED STUDY
// Opt-in mode only; no persisted mode and no writes to existing daily/study keys.
const GUIDED_KEY='sela.guidedStudy.v1';
const GUIDED_RO={
 'Verse of the Day':'Versetul zilei','Guided Bible Study':'Studiu biblic ghidat','Choose a study path':'Alege un parcurs de studiu','All Scripture':'Toată Scriptura','Old Testament':'Vechiul Testament','New Testament':'Noul Testament','Both Testaments':'Ambele Testamente','All study types':'Toate tipurile de studiu','Book studies':'Studii pe cărți','Connected books':'Cărți conectate','Genre studies':'Studii pe genuri','Search paths':'Caută parcursuri','Search by book or study title':'Caută după carte sau titlul studiului','Continue your study':'Continuă studiul','Browse study paths':'Explorează parcursurile','Close guided study':'Închide studiul ghidat','Loading study paths…':'Se încarcă parcursurile…','Loading this session…':'Se încarcă sesiunea…','Try again':'Încearcă din nou','Your progress is safe. Please retry when connected.':'Progresul este păstrat. Reîncearcă atunci când ai conexiune.','Chapter':'Capitolul','Section':'Secțiunea','of':'din','completed sessions':'sesiuni finalizate','Read':'Citește','Observe':'Observă','Understand':'Înțelege','Connect':'Conectează','Reflect':'Reflectează','Previous step':'Pasul anterior','Continue':'Continuă','Previous session':'Sesiunea anterioară','Next session':'Sesiunea următoare','Finish this session':'Finalizează sesiunea','Session completed ✓':'Sesiune finalizată ✓','You have reached the end of this path. You can revisit every session.':'Ai ajuns la finalul parcursului. Poți reveni la orice sesiune.','Read this passage in Scripture':'Citește pasajul în Scriptură','Explore original words':'Explorează cuvintele originale','Open Meaning & Context':'Deschide Sens și context','Generate session guide':'Generează ghidul sesiunii','Preparing your session guide…':'Se pregătește ghidul sesiunii…','The optional guide is unavailable. Reading, questions and your progress remain available.':'Ghidul opțional nu este disponibil. Lectura, întrebările și progresul rămân disponibile.','AI session guide · check its claims against the passage and sources.':'Ghid de sesiune generat cu AI · verifică afirmațiile în pasaj și în surse.','Session guides use WEB and original-language evidence; your reading edition stays selected.':'Ghidurile folosesc WEB și dovezi din limbile originale; ediția ta de lectură rămâne selectată.','AI guides are optional. The reading path and observation prompts work without them.':'Ghidurile AI sunt opționale. Parcursul și întrebările de observare funcționează fără ele.','Book and path orientation':'Orientare în carte și parcurs','Read in context':'Citește în context','Surrounding verses':'Versete învecinate','What changes, repeats or develops in this passage? Which words support your observation?':'Ce se schimbă, se repetă sau se dezvoltă în pasaj? Ce cuvinte susțin observația ta?','Follow the author’s argument or narrative. What does this section contribute to the book?':'Urmărește argumentul sau narațiunea autorului. Cum contribuie această secțiune la carte?','Compare the preceding and following sections. What is continued, contrasted or explained?':'Compară secțiunile anterioare și următoare. Ce se continuă, se contrastează sau se explică?','What does this passage help you understand? What might you want to consider, revisit or explore further?':'Ce te ajută pasajul să înțelegi? Ce ai dori să iei în considerare, să recitești sau să explorezi mai departe?','Your observations':'Observațiile tale','Your understanding and questions':'Înțelegerea și întrebările tale','Connections you notice':'Legăturile pe care le observi','Your reflection':'Reflecția ta','Optional — write in your own words.':'Opțional — scrie cu propriile cuvinte.','Saved on this device':'Salvat pe acest dispozitiv','Not saved. Keep this page open and copy your writing.':'Nu s-a salvat. Păstrează pagina deschisă și copiază ce ai scris.','Stored progress could not be read. Copy any writing before leaving; existing stored data has not been replaced.':'Progresul salvat nu a putut fi citit. Copiază ce ai scris înainte de a ieși; datele existente nu au fost înlocuite.','Study journal':'Jurnal de studiu','No sessions completed yet.':'Nicio sesiune finalizată încă.','Review session':'Revizuiește sesiunea','All sessions in this chapter':'Toate sesiunile capitolului','Return to guided study':'Înapoi la studiul ghidat','Earlier in this path':'Mai devreme în parcurs','Next in this path':'Urmează în parcurs','Your studies':'Studiile tale','No matching paths.':'Niciun parcurs potrivit.','Guided study is currently disabled.':'Studiul ghidat este dezactivat în prezent.','Source':'Sursă','Continue this path':'Continuă acest parcurs','Optional reflection; you can finish without writing a response.':'Reflecție opțională; poți finaliza fără să scrii un răspuns.','Observations':'Observații','The movement of the passage':'Progresia pasajului','Connections':'Legături','Questions for exploration':'Întrebări pentru explorare','A wider chapter may contain several sessions, each covering up to 20 consecutive verses.':'Un capitol mai lung poate avea mai multe sesiuni, fiecare cu cel mult 20 de versete consecutive.'};
Object.assign(GUIDED_RO,{'Study type':'Tip de studiu','Study types':'Tipuri de studiu','Subject category':'Categorie tematică','All categories':'Toate categoriile','Expanded Study Pack':'Pachet extins de studiu','Reading':'Lectură','Readings':'Lecturi','Path orientation and learning goals':'Orientarea parcursului și obiectivele de învățare','Learning goals':'Obiective de învățare','Approach':'Abordare','Path review':'Recapitularea parcursului','Reading plan':'Plan de lectură','This pack adds subject journeys alongside the existing book, connected-book and genre paths.':'Acest pachet adaugă parcursuri tematice alături de cele existente pe cărți, cărți conectate și genuri.','Assigned reading':'Lectura stabilită','Reading sections':'Secțiunile lecturii'});
function gt(s){return uiLanguage()==='ro'?(GUIDED_RO[s]||s):s;}
function guidedPackList(values){return `<ul>${(values||[]).map(v=>`<li>${escapeHTML(v)}</li>`).join('')}</ul>`;}
function guidedPlan(){
 const p=guided.path;if(!p?.pack)return '';
 return `<details class="guided-pack-plan"><summary>${escapeHTML(gt('Path orientation and learning goals'))}</summary><p>${escapeHTML(p.orientation)}</p><h4>${escapeHTML(gt('Learning goals'))}</h4>${guidedPackList(p.goals)}<h4>${escapeHTML(gt('Approach'))}</h4><p>${escapeHTML(p.method)}</p><h4>${escapeHTML(gt('Reading plan'))}</h4><ol>${p.chapters.map(c=>`<li>${escapeHTML(c.title)} — ${escapeHTML(displayReference(c.book,c.chapter,c.endVerse?c.startVerse:null,c.endVerse))}</li>`).join('')}</ol><h4>${escapeHTML(gt('Path review'))}</h4>${guidedPackList(p.review)}<p class="daily-small">${escapeHTML(p.notice)}</p></details>`;
}
function guidedStored(){
 try{const raw=localStorage.getItem(GUIDED_KEY);if(!raw)return {schema:1,activePath:null,paths:{}};const d=JSON.parse(raw);if(d?.schema!==1||!d.paths||typeof d.paths!=='object'||Array.isArray(d.paths))throw Error('shape');
  const out={schema:1,activePath:typeof d.activePath==='string'?d.activePath:null,paths:{}};
  for(const [id,p]of Object.entries(d.paths)){if(!/^[a-z0-9-]{1,100}$/u.test(id)||!p||!Number.isSafeInteger(p.position)||p.position<0||!Number.isSafeInteger(p.section)||p.section<0||!p.entries||typeof p.entries!=='object'||Array.isArray(p.entries))continue;out.paths[id]={position:p.position,section:p.section,entries:{}};
   for(const [key,e]of Object.entries(p.entries)){if(key.length>220||!e||!Number.isInteger(e.step)||e.step<0||e.step>4)continue;out.paths[id].entries[key]={step:e.step,reference:String(e.reference||'').slice(0,140),position:Number.isInteger(e.position)?e.position:0,section:Number.isInteger(e.section)?e.section:0,completedAt:typeof e.completedAt==='string'?e.completedAt:null,writing:Object.fromEntries(['observe','understand','connect','reflect'].map(k=>[k,String(e.writing?.[k]||'')]))};}}
  return out;
 }catch{return {schema:1,activePath:null,paths:{},unreadable:true};}
}
const guided={enabled:false,mode:'daily',journal:guidedStored(),catalog:null,path:null,session:null,reading:null,guide:null,guideBusy:false,guideError:false,busy:false,error:false,abort:null,guideAbort:null,serial:0,contextKey:'',catalogLanguage:'',kind:'all',scope:'all',search:'',screen:'catalog',storageError:false};
const GUIDED_STEPS=['Read','Observe','Understand','Connect','Reflect'];
function guidedCapability(status){
 const enabled=status?.enabled===true;const changed=guided.enabled!==enabled;guided.enabled=enabled;
 if(!enabled){guided.abort?.abort();guided.guideAbort?.abort();guided.mode='daily';guided.busy=false;guided.guideBusy=false;}
 if(changed||!enabled)renderGuidedVisibility();
}
function renderGuidedVisibility(){
 const visible=dailyState?.visible!==false;
 $('guidedModeSwitch')?.classList.toggle('hidden',!guided.enabled||!visible);
 $('navGuided')?.classList.toggle('hidden',!guided.enabled);
 const navLabel=document.querySelector?.('[data-guided-nav]');if(navLabel)navLabel.textContent=gt('Guided Bible Study');
 if($('guidedReturn'))$('guidedReturn').textContent=gt('Return to guided study');
 $('guidedModeSwitch')?.setAttribute('aria-label',gt('Guided Bible Study'));
 const on=guided.enabled&&guided.mode==='guided';
 $('guidedStudyCard')?.classList.toggle('hidden',!visible||!on);
 $('dailyVerseCard')?.classList.toggle('hidden',!visible||on);
 for(const id of ['modeDaily','modeGuided']){const el=$(id);el?.classList.toggle('active',id===(on?'modeGuided':'modeDaily'));el?.setAttribute('aria-pressed',String(id===(on?'modeGuided':'modeDaily')));if(el)el.textContent=gt(id==='modeDaily'?'Verse of the Day':'Guided Bible Study');}
 $('navGuided')?.classList.toggle('active',on&&visible&&state.view==='read');
 if(on){$('navDaily')?.classList.remove('active');$('dailyStudyContinue')?.classList.add('hidden');}
 if($('guidedReturn'))$('guidedReturn').classList.toggle('hidden',!on||!guided.session);
}
async function setGuidedMode(mode){
 if(mode==='guided'&&!guided.enabled)return;
 guided.mode=mode==='guided'?'guided':'daily';if(guided.mode==='guided')dailyWorkspace?.pause();if(dailyState)dailyState.visible=true;showView('read');closePanel();renderDaily();renderGuidedVisibility();
 if(guided.mode==='guided'){if(guided.contextKey&&guided.contextKey.endsWith(':'+state.translation)&&guided.session)renderGuided();else await loadGuidedCatalog(true);$('guidedStudyCard')?.scrollIntoView?.({behavior:'auto',block:'start'});}else $('dailyVerseCard')?.scrollIntoView?.({behavior:'auto',block:'start'});
}
function saveGuided(){
 if(guided.journal.unreadable){guided.storageError=true;}else try{localStorage.setItem(GUIDED_KEY,JSON.stringify(guided.journal));guided.storageError=false;}catch{guided.storageError=true;}
 const el=$('guidedSaveStatus');if(el)el.textContent=gt(guided.journal.unreadable?'Stored progress could not be read. Copy any writing before leaving; existing stored data has not been replaced.':guided.storageError?'Not saved. Keep this page open and copy your writing.':'Saved on this device');
}
function guidedEntry(){
 const s=guided.session;if(!s)return null;let p=guided.journal.paths[s.pathId];if(!p)p=guided.journal.paths[s.pathId]={position:s.position,section:s.section,entries:{}};
 if(!p.entries[s.id])p.entries[s.id]={step:0,reference:s.reference,position:s.position,section:s.section,completedAt:null,writing:{observe:'',understand:'',connect:'',reflect:''}};
 return p.entries[s.id];
}
function guidedTitle(p){return p.book&&uiLanguage()==='ro'?(BOOK_NAMES_RO[p.book]||p.title):p.title;}
async function loadGuidedCatalog(resume=false){
 if(!guided.enabled)return;guided.abort?.abort();const ctrl=new AbortController();guided.abort=ctrl;const serial=++guided.serial,lang=uiLanguage();guided.busy=true;guided.error=false;guided.screen='catalog';renderGuided();
 try{const c=await api('/api/guided-study/catalog?language='+lang,{signal:ctrl.signal});if(ctrl.signal.aborted||serial!==guided.serial||!guided.enabled)return;guided.catalog=c;guided.catalogLanguage=lang;guided.busy=false;
  if(resume&&guided.journal.activePath&&c.paths.some(p=>p.id===guided.journal.activePath)){await openGuidedPath(guided.journal.activePath);return;}
 }catch(e){if(ctrl.signal.aborted)return;if(e.code==='guided-disabled')guidedCapability({enabled:false});else guided.error=true;}
 finally{if(serial===guided.serial&&!ctrl.signal.aborted){guided.busy=false;renderGuided();}}
}
async function openGuidedPath(id){
 if(!guided.enabled||!guided.catalog?.paths.some(p=>p.id===id))return;
 guided.abort?.abort();guided.guideAbort?.abort();const ctrl=new AbortController();guided.abort=ctrl;const serial=++guided.serial;guided.busy=true;guided.error=false;guided.screen='session';guided.path=null;guided.session=null;renderGuided();
 try{const p=await api('/api/guided-study/path?'+new URLSearchParams({id,language:uiLanguage()}),{signal:ctrl.signal});if(ctrl.signal.aborted||serial!==guided.serial||!guided.enabled)return;guided.path=p;const saved=guided.journal.paths[id];guided.journal.activePath=id;
  await loadGuidedSession(saved&&saved.position<p.chapters.length?saved.position:0,saved?.section||0);
 }catch(e){if(ctrl.signal.aborted)return;if(e.code==='guided-disabled')guidedCapability({enabled:false});else{guided.busy=false;guided.error=true;renderGuided();}}
}
async function loadGuidedSession(position,section=0,last=false){
 if(!guided.enabled||!guided.path)return;
 guided.abort?.abort();guided.guideAbort?.abort();const ctrl=new AbortController();guided.abort=ctrl;const serial=++guided.serial,pathId=guided.path.id,translation=state.translation,language=uiLanguage();guided.busy=true;guided.error=false;guided.guide=null;guided.guideBusy=false;guided.guideError=false;renderGuided();
 try{
  let s=await api('/api/guided-study/session?'+new URLSearchParams({pathId,position,section:last?0:section,language}),{signal:ctrl.signal});
  if(last&&s.sectionCount>1)s=await api('/api/guided-study/session?'+new URLSearchParams({pathId,position,section:s.sectionCount-1,language}),{signal:ctrl.signal});
  if(ctrl.signal.aborted||serial!==guided.serial||!guided.enabled)return;
  const reading=await requestChapter(new URLSearchParams({book:s.book,chapter:s.chapter,translation}),ctrl.signal);
  if(ctrl.signal.aborted||serial!==guided.serial||!guided.enabled||translation!==state.translation)return;
  for(let n=s.startVerse;n<=s.endVerse;n++)if(!(reading.verses||[]).some(v=>Number(v.verse)<=n&&Number(v.verseEnd||v.verse)>=n))throw Error('Missing reading verses');
  guided.session=s;guided.reading=reading;guided.contextKey=`${pathId}:${position}:${s.section}:${translation}`;guidedEntry();
  const p=guided.journal.paths[pathId];p.position=position;p.section=s.section;guided.busy=false;saveGuided();
 }catch(e){if(ctrl.signal.aborted)return;if(e.code==='guided-disabled')guidedCapability({enabled:false});else guided.error=true;}
 finally{if(serial===guided.serial&&!ctrl.signal.aborted){guided.busy=false;renderGuided();}}
}
async function generateGuidedGuide(){
 if(!guided.enabled||!guided.session||guided.guideBusy)return;guided.guideAbort?.abort();const ctrl=new AbortController();guided.guideAbort=ctrl;const s=guided.session,translation=state.translation;guided.guideBusy=true;guided.guideError=false;renderGuided();
 try{const data=await api('/api/guided-study/explain',{method:'POST',headers:{'Content-Type':'application/json'},signal:ctrl.signal,body:JSON.stringify({pathId:s.pathId,position:s.position,section:s.section,language:uiLanguage()})});
  if(ctrl.signal.aborted||!guided.enabled||guided.session?.id!==s.id||translation!==state.translation)return;
  if(data.sessionId!==s.id||data.language!==uiLanguage())throw Error('Guide identity');guided.guide=data;
 }catch(e){if(ctrl.signal.aborted)return;if(e.code==='guided-disabled')guidedCapability({enabled:false});else guided.guideError=true;}
 finally{if(guided.guideAbort===ctrl){guided.guideBusy=false;renderGuided();}}
}
function guidedMove(delta){const s=guided.session;if(!s||guided.busy)return;if(delta>0){if(s.section+1<s.sectionCount)return loadGuidedSession(s.position,s.section+1);if(s.position+1<s.chapterCount)return loadGuidedSession(s.position+1,0);}else{if(s.section>0)return loadGuidedSession(s.position,s.section-1);if(s.position>0)return loadGuidedSession(s.position-1,0,true);}}
async function openGuidedTool(mode){
 const s=guided.session;if(!guided.enabled||!s)return;const stamp=guided.contextKey;
 await navigate(s.book,s.chapter,mode==='read'?null:s.startVerse,mode==='read'?null:s.endVerse);
 if(stamp!==guided.contextKey||!guided.enabled)return;
 if(mode!=='read'&&state.book===s.book&&state.chapter===s.chapter&&state.selected===s.startVerse)switchTab(mode==='meaning'?'meaning':'words');
 renderGuidedVisibility();
}
function guidedClaim(v){return v?`<p>${escapeHTML(v.text)} <small>${escapeHTML(v.evidenceIds.map(id=>'['+id+']').join(' '))}</small></p>`:'';}
function renderGuided(){
 renderGuidedVisibility();const root=$('guidedBody');if(!root||!guided.enabled||guided.mode!=='guided')return;
 $('guidedHeading').textContent=gt('Guided Bible Study');$('guidedClose').setAttribute('aria-label',gt('Close guided study'));
 if(guided.busy){root.innerHTML=`<p role="status">${escapeHTML(gt(guided.screen==='catalog'?'Loading study paths…':'Loading this session…'))}</p>`;return;}
 if(guided.error){root.innerHTML=`<p role="status">${escapeHTML(gt('Your progress is safe. Please retry when connected.'))}</p><button type="button" class="daily-secondary" data-guided-action="retry">${escapeHTML(gt('Try again'))}</button><button type="button" class="daily-text-button" data-guided-action="browse">${escapeHTML(gt('Browse study paths'))}</button>`;return;}
 if(guided.screen==='catalog'||!guided.session){renderGuidedCatalog();return;}
 const s=guided.session,j=guidedEntry(),step=j.step,p=guided.journal.paths[s.pathId],g=guided.guide;
 const completed=Object.values(p.entries).filter(e=>e.completedAt).length;
 const actions=`<div class="daily-actions"><button type="button" class="daily-secondary" data-guided-action="read">${escapeHTML(gt('Read this passage in Scripture'))}</button><button type="button" class="daily-secondary" data-guided-action="words">${escapeHTML(gt('Explore original words'))}</button><button type="button" class="daily-secondary" data-guided-action="meaning">${escapeHTML(gt('Open Meaning & Context'))}</button></div>`;
 const excerpt=(guided.reading.verses||[]).filter(v=>Number(v.verse)<=s.endVerse&&Number(v.verseEnd||v.verse)>=s.startVerse);
 const around=(guided.reading.verses||[]).filter(v=>Number(v.verse)>=s.startVerse-5&&Number(v.verse)<=s.endVerse+5&&!excerpt.includes(v));
 const text=vs=>vs.map(v=>`<p class="guided-scripture"><sup>${Number(v.verse)}</sup> ${escapeHTML(v.text)}</p>`).join('');
 const lesson=s.lesson,pack=!!s.pack;
 const labels=['Your observations','Your understanding and questions','Connections you notice','Your reflection'];
 const prompts=['What changes, repeats or develops in this passage? Which words support your observation?','Follow the author’s argument or narrative. What does this section contribute to the book?','Compare the preceding and following sections. What is continued, contrasted or explained?','What does this passage help you understand? What might you want to consider, revisit or explore further?'];
 let content=step===0?`<h3>${escapeHTML(gt('Book and path orientation'))}</h3><p>${escapeHTML(s.focus)}</p><p class="daily-coaching">${escapeHTML(s.genreAdvice)}</p>${text(excerpt)}<div id="guidedCredits" class="source-credit"></div><details><summary>${escapeHTML(gt('Surrounding verses'))}</summary>${text(around)}</details>`:`<p class="daily-coaching">${escapeHTML(gt(prompts[step-1]))}</p>`;
 if(pack){
  if(step===0)content=`<div class="guided-pack-reading"><span class="guided-pack-badge">${escapeHTML(gt('Expanded Study Pack'))}</span><h3>${escapeHTML(lesson.title)}</h3><p class="daily-small">${escapeHTML(gt('Assigned reading'))}: ${escapeHTML(displayReference(s.book,s.chapter,lesson.startVerse,lesson.endVerse))}</p>${guidedPlan()}</div>`+content;
  else content=guidedPackList(lesson.prompts?.[['observe','understand','connect','reflect'][step-1]])+content;
  if(step===4&&s.position===s.chapterCount-1&&s.section===s.sectionCount-1)content+=`<div class="guided-pack-review"><h3>${escapeHTML(gt('Path review'))}</h3>${guidedPackList(guided.path.review)}</div>`;
 }
 if(g){if(step===0)content+=guidedClaim(g.orientation);if(step===1)content+=g.observations.map(guidedClaim).join('');if(step===2)content+=guidedClaim(g.movement);if(step===3)content+=g.connections.map(guidedClaim).join('');if(step===4)content+=`<p>${escapeHTML(g.reflection)}</p>`;if([1,2,4].includes(step))content+=`<details><summary>${escapeHTML(gt('Questions for exploration'))}</summary><ul>${g.questions.map(x=>`<li>${escapeHTML(x)}</li>`).join('')}</ul></details>`;}
 if(step===3){for(const [name,c]of [['Earlier in this path',s.previousChapter],['Next in this path',s.nextChapter]])if(c)content+=`<p><strong>${escapeHTML(gt(name))}:</strong> ${escapeHTML(displayReference(c.book,c.chapter))}</p>`;}
 if(step>0)content+=`<label class="daily-field-label" for="guidedWriting">${escapeHTML(gt(labels[step-1]))}</label><textarea id="guidedWriting" class="daily-journal" rows="5" data-guided-writing="${['observe','understand','connect','reflect'][step-1]}" placeholder="${escapeHTML(gt('Optional — write in your own words.'))}">${escapeHTML(j.writing[['observe','understand','connect','reflect'][step-1]])}</textarea>`;
 const entries=Object.entries(p.entries);
 root.innerHTML=`<div class="guided-toolbar"><button type="button" class="daily-text-button" data-guided-action="browse">← ${escapeHTML(gt('Browse study paths'))}</button><span>${completed} ${escapeHTML(gt('completed sessions'))}</span></div><h3 class="guided-path-title">${escapeHTML(guidedTitle(guided.path))}</h3><p>${escapeHTML(displayReference(s.book,s.chapter,s.startVerse,s.endVerse))}</p><p class="daily-small">${escapeHTML(gt(pack?'Reading':'Chapter'))} ${s.position+1} ${escapeHTML(gt('of'))} ${s.chapterCount} · ${escapeHTML(gt('Section'))} ${s.section+1} ${escapeHTML(gt('of'))} ${s.sectionCount} · ${escapeHTML(s.genre)}</p><nav class="guided-steps" aria-label="${escapeHTML(gt('Guided Bible Study'))}">${GUIDED_STEPS.map((name,i)=>`<button type="button" class="${i===step?'active':''}" data-guided-step="${i}" aria-current="${i===step?'step':'false'}">${i+1}. ${escapeHTML(gt(name))}</button>`).join('')}</nav><section class="guided-stage">${content}</section>${actions}<div class="daily-actions"><button type="button" class="daily-secondary" data-guided-action="stepBack" ${step===0?'disabled':''}>${escapeHTML(gt('Previous step'))}</button>${step<4?`<button type="button" class="primary-btn" data-guided-action="stepNext">${escapeHTML(gt('Continue'))}: ${escapeHTML(gt(GUIDED_STEPS[step+1]))} →</button>`:`<button type="button" class="primary-btn" data-guided-action="complete" ${j.completedAt?'disabled':''}>${escapeHTML(gt(j.completedAt?'Session completed ✓':'Finish this session'))}</button><p class="daily-small">${escapeHTML(gt('Optional reflection; you can finish without writing a response.'))}</p>`}</div><p id="guidedSaveStatus" class="daily-small" role="status">${escapeHTML(gt(guided.storageError?'Not saved. Keep this page open and copy your writing.':guided.journal.unreadable?'Stored progress could not be read. Copy any writing before leaving; existing stored data has not been replaced.':'Saved on this device'))}</p><details class="guided-guide"><summary>${escapeHTML(gt('Generate session guide'))}</summary><p class="daily-small">${escapeHTML(gt('Session guides use WEB and original-language evidence; your reading edition stays selected.'))}</p>${state.aiEnabled?`<button type="button" class="daily-secondary" data-guided-action="generate" ${guided.guideBusy?'disabled':''}>${escapeHTML(gt(guided.guideBusy?'Preparing your session guide…':'Generate session guide'))}</button>`:`<p>${escapeHTML(gt('AI guides are optional. The reading path and observation prompts work without them.'))}</p>`}${guided.guideError?`<p role="status">${escapeHTML(gt('The optional guide is unavailable. Reading, questions and your progress remain available.'))}</p>`:''}${g?`<p class="daily-small">${escapeHTML(gt('AI session guide · check its claims against the passage and sources.'))}</p>${safeEvidence(g.evidence)}`:''}</details><div class="daily-actions"><button type="button" class="daily-secondary" data-guided-action="previous" ${s.position===0&&s.section===0?'disabled':''}>← ${escapeHTML(gt('Previous session'))}</button><button type="button" class="daily-secondary" data-guided-action="next" ${s.position===s.chapterCount-1&&s.section===s.sectionCount-1?'disabled':''}>${escapeHTML(gt('Next session'))} →</button></div>${s.position===s.chapterCount-1&&s.section===s.sectionCount-1?`<p>${escapeHTML(gt('You have reached the end of this path. You can revisit every session.'))}</p>`:''}<details><summary>${escapeHTML(gt(pack?'Reading sections':'All sessions in this chapter'))}</summary><div class="guided-session-links">${s.units.map((u,i)=>`<button type="button" class="daily-text-button" data-guided-section="${i}">${escapeHTML(displayReference(s.book,s.chapter,u.start,u.end))}</button>`).join('')}</div></details><label class="daily-field-label" for="guidedChapter">${escapeHTML(gt(pack?'Reading':'Chapter'))}</label><select id="guidedChapter" class="journal-cycle">${guided.path.chapters.map((c,i)=>`<option value="${i}" ${i===s.position?'selected':''}>${i+1}. ${c.title?escapeHTML(c.title)+' · ':''}${escapeHTML(displayReference(c.book,c.chapter,c.endVerse?c.startVerse:null,c.endVerse))}</option>`).join('')}</select><details class="guided-journal"><summary>${escapeHTML(gt('Study journal'))} (${entries.length})</summary>${entries.map(([id,e])=>`<details class="journal-entry"><summary>${escapeHTML(displayRef(e.reference))}${e.completedAt?' ✓':''}</summary><p class="daily-small">${escapeHTML(e.completedAt?new Date(e.completedAt).toLocaleDateString(uiLanguage()==='ro'?'ro-RO':'en-CA'):'')}</p>${Object.entries(e.writing).filter(([,v])=>v).map(([k,v])=>`<h4>${escapeHTML(gt(labels[['observe','understand','connect','reflect'].indexOf(k)]))}</h4><p class="journal-writing">${escapeHTML(v)}</p>`).join('')}<button type="button" class="daily-secondary" data-guided-review="${escapeHTML(id)}">${escapeHTML(gt('Review session'))}</button></details>`).join('')}</details>`;
 if($('guidedCredits'))translationCredits(guided.reading,'guidedCredits');
}
function guidedStudyTypes(){
 return [...[['all','All study types'],['book','Book studies'],['connected','Connected books'],['genre','Genre studies']].map(([id,label])=>({id,title:gt(label)})),...(guided.catalog?.categories||[]).map(c=>({id:'subject:'+c.id,title:c.title,description:c.description||''}))];
}
function guidedMatchesType(p,type){return type==='all'||(['book','connected','genre'].includes(type)?p.kind===type:type.startsWith('subject:')&&(p.categories||[]).includes(type.slice(8)));}
function normalizeGuidedType(){if(!guidedStudyTypes().some(t=>t.id===guided.kind))guided.kind='all';}
function renderGuidedCatalog(){
 if(!['all','OT','NT'].includes(guided.scope))guided.scope='all';
 normalizeGuidedType();
 const root=$('guidedBody');if(!root||!guided.catalog)return;
 const types=guidedStudyTypes(),selected=types.find(t=>t.id===guided.kind);
 root.innerHTML=`<p class="daily-coaching">${escapeHTML(gt('Choose a study path'))}</p><p class="daily-small">${escapeHTML(gt('A wider chapter may contain several sessions, each covering up to 20 consecutive verses.'))}</p><div class="guided-filters"><label>${escapeHTML(gt('Study type'))}<select id="guidedKind">${types.map(t=>`<option value="${escapeHTML(t.id)}" ${t.id===guided.kind?'selected':''}>${escapeHTML(t.title)}</option>`).join('')}</select></label><label>${escapeHTML(gt('All Scripture'))}<select id="guidedScope">${[['all','All Scripture'],['OT','Old Testament'],['NT','New Testament']].map(([id,label])=>`<option value="${id}" ${id===guided.scope?'selected':''}>${escapeHTML(gt(label))}</option>`).join('')}</select></label></div>${selected?.description?`<p class="guided-category-description">${escapeHTML(selected.description)}</p>`:''}<label class="daily-field-label" for="guidedSearch">${escapeHTML(gt('Search paths'))}</label><input id="guidedSearch" class="guided-search" type="search" value="${escapeHTML(guided.search)}" placeholder="${escapeHTML(gt('Search by book or study title'))}"><div id="guidedPathList"></div><p class="daily-small">${escapeHTML(guided.catalog.studyPack?.notice||guided.catalog.notice||'')}</p>`;
 renderGuidedPathList();
}
function renderGuidedPathList(){
 if(!['all','OT','NT'].includes(guided.scope))guided.scope='all';
 normalizeGuidedType();
 const root=$('guidedPathList');if(!root)return;const search=guided.search.toLocaleLowerCase(),types=guidedStudyTypes();
 const list=guided.catalog.paths.filter(p=>guidedMatchesType(p,guided.kind)&&(guided.scope==='all'||p.testament===guided.scope)&&`${guidedTitle(p)} ${p.title} ${p.focus} ${(p.categories||[]).map(id=>guided.catalog.categories?.find(c=>c.id===id)?.title||'').join(' ')}`.toLocaleLowerCase().includes(search));
 root.innerHTML=list.map(p=>{const progress=guided.journal.paths[p.id];return `<button type="button" class="guided-path" data-guided-path="${escapeHTML(p.id)}"><strong>${escapeHTML(guidedTitle(p))}</strong>${p.pack?`<span class="guided-pack-badge">${escapeHTML(gt('Expanded Study Pack'))}</span>`:''}<span>${escapeHTML(p.focus)}</span><span class="guided-category-tags" aria-label="${escapeHTML(gt('Study types'))}">${types.filter(t=>t.id!=='all'&&guidedMatchesType(p,t.id)).map(t=>`<span>${escapeHTML(t.title)}</span>`).join('')}</span><small>${p.chapterCount} ${escapeHTML(gt(p.pack?'Readings':'Chapter'))}${progress?' · '+Object.values(progress.entries).filter(e=>e.completedAt).length+' '+escapeHTML(gt('completed sessions')):''}</small>${progress?`<span class="guided-resume">${escapeHTML(gt('Continue this path'))} →</span>`:''}</button>`;}).join('')||`<p>${escapeHTML(gt('No matching paths.'))}</p>`;
}
function initGuided(){
 $('modeDaily')?.addEventListener('click',()=>void setGuidedMode('daily'));$('modeGuided')?.addEventListener('click',()=>void setGuidedMode('guided'));
 $('navGuided')?.addEventListener('click',()=>void setGuidedMode('guided'));$('guidedClose')?.addEventListener('click',()=>setDailyVisible(false,{focus:true}));
 $('guidedReturn')?.addEventListener('click',()=>void setGuidedMode('guided'));
 $('guidedStudyCard')?.addEventListener('input',e=>{if(e.target.id==='guidedSearch'){guided.search=e.target.value;renderGuidedPathList();return;}const key=e.target.dataset?.guidedWriting;if(key&&['observe','understand','connect','reflect'].includes(key)){const j=guidedEntry();if(j){j.writing[key]=e.target.value;saveGuided();}}});
 $('guidedStudyCard')?.addEventListener('change',e=>{if(e.target.id==='guidedKind'){guided.kind=e.target.value;renderGuidedCatalog();}if(e.target.id==='guidedScope'){guided.scope=e.target.value;renderGuidedPathList();}if(e.target.id==='guidedChapter')void loadGuidedSession(Number(e.target.value),0);});
 $('guidedStudyCard')?.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled||!guided.enabled)return;
  if(b.dataset.guidedPath){void openGuidedPath(b.dataset.guidedPath);return;}
  const j=guided.session?guidedEntry():null;
  if(b.dataset.guidedStep!==undefined&&j){j.step=Number(b.dataset.guidedStep);saveGuided();renderGuided();return;}
  if(b.dataset.guidedSection!==undefined){void loadGuidedSession(guided.session.position,Number(b.dataset.guidedSection));return;}
  if(b.dataset.guidedReview){const entry=guided.journal.paths[guided.path.id].entries[b.dataset.guidedReview];if(entry)void loadGuidedSession(entry.position,entry.section);return;}
  switch(b.dataset.guidedAction){case 'browse':void loadGuidedCatalog();break;case 'retry':if(guided.path)void loadGuidedSession(guided.journal.paths[guided.path.id]?.position||0,guided.journal.paths[guided.path.id]?.section||0);else void loadGuidedCatalog();break;case 'generate':void generateGuidedGuide();break;case 'read':case 'words':case 'meaning':void openGuidedTool(b.dataset.guidedAction);break;case 'previous':void guidedMove(-1);break;case 'next':void guidedMove(1);break;case 'stepBack':if(j)j.step=Math.max(0,j.step-1);saveGuided();renderGuided();break;case 'stepNext':if(j)j.step=Math.min(4,j.step+1);saveGuided();renderGuided();break;case 'complete':if(j){j.completedAt=new Date().toISOString();saveGuided();renderGuided();}break;}
 });
 renderGuidedVisibility();
}
// END SELA GUIDED STUDY

init();
