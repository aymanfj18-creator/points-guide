/* محرك التدقيق: يصنّف كل صنف (المادة الفعالة، الشكل، الفئة العمرية، الغرض) ثم يحسب البدائل على هذا الأساس */
(function(){
const T={ // أسماء أنواع الاستخدام المستعملة للأدوية
 para:'مسكن وخافض حرارة (باراسيتامول)',nsaid:'مسكن ومضاد التهاب (NSAID)',top:'مسكن موضعي للعضلات والمفاصل',asa:'أسبرين جرعة منخفضة',ah:'مضاد هيستامين للحساسية',resp:'أدوية الربو والجهاز التنفسي',ppi:'علاج الحموضة وارتجاع المريء',naus:'أدوية الدوخة والغثيان',spasm:'أدوية التقلصات والقولون',lax:'ملينات وعلاج الإمساك',gut:'بروبيوتيك وصحة الأمعاء',gas:'أدوية الجهاز الهضمي والانتفاخ',ors:'محلول معالجة الجفاف',cv:'أدوية القلب والضغط',lip:'أدوية خفض الكوليسترول',dm:'أدوية السكري',wt:'أدوية إنقاص الوزن',abx:'مضاد حيوي (بوصفة طبية)',af:'مضاد للفطريات',av:'مضاد للفيروسات',ed:'أدوية الصحة الجنسية للرجال',uro:'أدوية المسالك البولية والبروستاتا',gout:'أدوية الروماتيزم والنقرس',nose:'بخاخ ومحلول أنفي',cough:'مذيب للبلغم وعلاج السعال',loz:'أقراص استحلاب لالتهاب الحلق',acne:'علاج حب الشباب والبشرة الدهنية',ster:'كورتيزون موضعي للجلد',skin:'مرهم ترميم وترطيب الجلد',wound:'مطهر وعلاج الحروق والجروح',num:'مخدر موضعي',hair:'علاج تساقط الشعر',eye:'قطرة ومرطبات العين',ear:'قطرة وعلاجات الأذن',psy:'مهدئات ومضادات الاكتئاب (وصفي)',apsy:'مضاد ذهان (بوصفة طبية)',neuro:'أدوية الصرع والأعصاب',mig:'أدوية الصداع النصفي',thy:'أدوية الغدة الدرقية',horm:'هرمونات وموانع الحمل',smoke:'منتجات الإقلاع عن التدخين',vitb:'فيتامينات B للأعصاب',pile:'علاج البواسير',baby:'عناية ببشرة الطفل',clot:'مضاد تخثر بالحقن',gen:'مستحضر دوائي',derm:'كريم مضاد للفطريات والالتهابات الجلدية',mouth:'علاج قرح وأدوية الفم'};
/* مادة|الاسم العربي|النوع|وصفي 0/1|دواعي الاستعمال|تنبيه أساسي|الأسماء التجارية (بداية اسم الصنف) */
const RAW=`
paracetamol|باراسيتامول|para|0|تسكين الألم الخفيف إلى المتوسط وخفض الحرارة|الحد الأقصى للبالغ السليم 4 غ يومياً من جميع المصادر؛ حذر مع أمراض الكبد وعدم الجمع مع دواء آخر يحوي باراسيتامول|FEVADOL,ADOL,PANADOL,PANADREX,TYLENOL,DEFADOL,EMIDOL
paracetamol+caffeine|باراسيتامول + كافيين|para|0|الصداع والألم المتوسط|يحوي كافيين؛ يُتجنب قرب النوم ومع الأرق أو الخفقان، ولا يُجمع مع باراسيتامول آخر|
paracetamol-cold|باراسيتامول + مزيل احتقان/مضاد حساسية|para|0|أعراض الزكام والإنفلونزا والجيوب الأنفية|مزيل الاحتقان قد يرفع الضغط؛ يُراجع الطبيب لمرضى الضغط والقلب والجلوكوما والبروستاتا|FLUTAB,FLUDREX
paracetamol+codeine|باراسيتامول + كودايين + كافيين|para|1|الألم الذي لا يستجيب للمسكنات البسيطة|كودايين: خطر اعتماد ونعاس؛ ممنوع لمن دون 12 سنة ويُتجنب في الرضاعة|SOLPADEINE
ibuprofen|إيبوبروفين|nsaid|0|الألم والالتهاب والحرارة وآلام الدورة|يؤخذ بعد الأكل؛ يُتجنب مع قرحة المعدة والقصور الكلوي ومميعات الدم والثلث الأخير من الحمل|BRUFEN,ADVIL,SAPOFEN,PROFINAL,NUROFEN,PROF
diclofenac|ديكلوفيناك|nsaid|0|آلام المفاصل والعضلات والالتهاب|يؤخذ بعد الأكل؛ ممنوع مع أمراض القلب الإقفارية وقرحة المعدة النشطة والثلث الأخير من الحمل|VOLTAREN,ROFENAC,CATAFAST,CATAFENAC,RAPIDUS,DICLOGESIC,DICLOMAX,EMIFENAC,OLFEN,CLOFEN,VOLTIC,DIVIDO
diclofenac+omeprazole|ديكلوفيناك + أوميبرازول|nsaid|1|التهاب المفاصل لمن لديهم خطر قرحة المعدة|تنبيهات مضادات الالتهاب نفسها على القلب والكلى|DIVIDO COMBO
mefenamic|حمض الميفيناميك|nsaid|0|آلام الدورة والألم الحاد|بعد الأكل ولمدة قصيرة؛ يُتجنب مع القرحة والقصور الكلوي|PONSTAN,FENAM
ketoprofen|كيتوبروفين|nsaid|1|التهاب المفاصل والألم|بعد الأكل؛ يُتجنب مع القرحة والقصور الكلوي|PROFENID
naproxen|نابروكسين|nsaid|0|التهاب المفاصل وآلام الدورة|بعد الأكل؛ يُتجنب مع القرحة والقصور الكلوي|PROXEN
celecoxib|سيليكوكسيب|nsaid|1|التهاب المفاصل|ممنوع مع حساسية السلفا وأمراض القلب الإقفارية|CELEBREX,GLOXIB
etoricoxib|إيتوريكوكسيب|nsaid|1|التهاب المفاصل والنقرس الحاد|يُتجنب مع ضغط الدم غير المنضبط وأمراض القلب|ARCOXIA,ETORIA,TORICOX
meloxicam|ميلوكسيكام|nsaid|1|التهاب المفاصل|يُتجنب مع القرحة والقصور الكلوي|COXICAM
loxoprofen|لوكسوبروفين|nsaid|0|الألم والالتهاب|بعد الأكل؛ يُتجنب مع القرحة والقصور الكلوي|ROXONIN
lornoxicam|لورنوكسيكام|nsaid|1|الألم الحاد والتهاب المفاصل|يُتجنب مع القرحة والقصور الكلوي|XEFO
aspirin|أسبرين|asa|0|الوقاية من الجلطات (الجرعة المنخفضة) حسب وصف الطبيب|خطر نزف؛ لا يُعطى لمن دون 16 سنة ولا يُوقف دون الطبيب|ASPIRIN,DISPRIN,JUSPRIN
desloratadine|ديسلوراتادين|ah|0|حساسية الأنف والشرى دون نعاس غالباً|تعديل الجرعة مع القصور الكلوي الشديد|AERIUS,DESLIN,DESLOR
loratadine|لوراتادين|ah|0|حساسية الأنف والشرى دون نعاس غالباً|حذر مع قصور الكبد الشديد|CLARA,CLARITINE,LORADAD,LORAHIST,LORINE
loratadine+pse|لوراتادين/ديسلوراتادين + سودوإيفيدرين|ah|0|حساسية الأنف المصحوبة باحتقان|يحوي سودوإيفيدرين: يُتجنب مع الضغط المرتفع وأمراض القلب والجلوكوما|CLARINASE,LORINASE
cetirizine|سيتيريزين|ah|0|حساسية الأنف والشرى والحكة|قد يسبب نعاساً؛ تعديل الجرعة مع القصور الكلوي|ZYRTEC,ZERTAZINE,ARTIZ
levocetirizine|ليفوسيتيريزين|ah|0|حساسية الأنف والشرى|قد يسبب نعاساً؛ تعديل الجرعة مع القصور الكلوي|XYZAL,LEVOZAL,LEVOZIN
fexofenadine|فيكسوفينادين|ah|0|حساسية الأنف والشرى دون نعاس|لا يؤخذ مع عصائر الفاكهة|TELFAST,FEXODINE
bilastine|بيلاستين|ah|0|حساسية الأنف والشرى|على معدة فارغة وبعيداً عن العصير|BILAXTEN
chlorphenamine|كلورفينيرامين|ah|0|الحساسية والرشح|يسبب نعاساً؛ لا قيادة، وحذر مع البروستاتا والجلوكوما|ALLERFIN,HISTOP,CHLOROHISTOL
dimetindene|ديميتيندين|ah|0|الحكة والحساسية|قد يسبب نعاساً|FENISTIL
diphenhydramine|ديفينهيدرامين|ah|0|الحساسية والسعال التحسسي|يسبب نعاساً شديداً؛ لا يُعطى للرضّع|AMYDRAMINE
montelukast|مونتيلوكاست|resp|1|الوقاية من الربو وحساسية الأنف|راقب تغيرات المزاج والنوم؛ ليس لعلاج النوبة الحادة|AIRFAST,BRONCAST,YOCAIR,LEUKAIR
esomeprazole|إيزوميبرازول|ppi|0|الحموضة وارتجاع المريء وقرحة المعدة|قبل الأكل بنصف ساعة؛ مراجعة الطبيب إذا تجاوز الاستعمال أسبوعين|NEXIUM,ESOMEP,ESOPOLE,EMANERA
omeprazole|أوميبرازول|ppi|0|الحموضة وارتجاع المريء وقرحة المعدة|قبل الأكل بنصف ساعة؛ يتعارض مع كلوبيدوغريل|RISEK,GASEC,HYPOSEC
omeprazole+bicarb|أوميبرازول + بيكربونات الصوديوم|ppi|0|الحموضة وارتجاع المريء بمفعول سريع|محتوى صوديوم عالٍ: حذر مع الضغط وقصور القلب|OMIZ PLUS
pantoprazole|بانتوبرازول|ppi|0|الحموضة وارتجاع المريء|قبل الأكل؛ مراجعة الطبيب عند الاستعمال الطويل|PANTOZOL,PANTOMAX,NOLPAZA
lansoprazole|لانسوبرازول|ppi|0|الحموضة وارتجاع المريء|قبل الأكل بنصف ساعة|TAKEPRON,LANFAST
famotidine|فاموتيدين|ppi|0|الحموضة|تعديل الجرعة مع القصور الكلوي|FAMODAR
alginate|ألجينات + مضاد حموضة|ppi|0|حرقة المعدة والارتجاع بعد الأكل|يحوي صوديوم؛ يُفصل ساعتين عن الأدوية الأخرى|GAVISCON
antacid|مضاد حموضة (كربونات الكالسيوم)|ppi|0|الحموضة العابرة|يُفصل ساعتين عن المضادات الحيوية والحديد|RENNIE,TUMS
domperidone|دومبيريدون|naus|1|الغثيان والقيء|خطر على نظم القلب؛ أقصر مدة ممكنة|MOTILIUM,DOMPY
metoclopramide|ميتوكلوبراميد|naus|1|الغثيان والقيء|حد أقصى 5 أيام؛ قد يسبب حركات لاإرادية خاصة للصغار|PREMOSAN
dimenhydrinate|ديمينهيدرينات|naus|0|دوار السفر والغثيان|يسبب نعاساً؛ لا قيادة|DIZINIL
betahistine|بيتاهيستين|naus|1|الدوار ومرض مينيير|حذر مع الربو وقرحة المعدة|BETASERC,BETAVERT
meclizine|ميكليزين + فيتامين B6|naus|0|الغثيان والدوار|قد يسبب نعاساً|NAVIDOXINE
hyoscine|هيوسين بوتيل بروميد|spasm|0|مغص وتقلصات البطن|يُتجنب مع الجلوكوما واحتباس البول|BUSCOPAN,SCOPINAL
mebeverine|ميبيفرين|spasm|0|القولون العصبي|قبل الأكل بعشرين دقيقة|DUSPATALIN,VERINE,MEVA,MEBAGEN
pinaverium|بينافيريوم|spasm|1|القولون العصبي|مع كوب ماء كامل أثناء الأكل وعدم الاستلقاء بعده|DICETEL
mesalazine|ميسالازين|spasm|1|التهاب القولون التقرحي|متابعة وظائف الكلى؛ ليس للقولون العصبي|PENTASA
lactulose|لاكتولوز|lax|0|الإمساك|يحتاج 2–3 أيام؛ يُتجنب مع انسداد الأمعاء|DUPHALAC,LAXILOSE,EZILAX
bisacodyl|بيساكوديل|lax|0|الإمساك قصير المدة|لا يتجاوز أسبوعاً؛ لا يؤخذ مع الحليب أو مضاد الحموضة|DULCOLAX,LAXOCODYL
macrogol|ماكروغول|lax|0|الإمساك المزمن|يُذاب في الماء؛ ممنوع مع انسداد الأمعاء|MOVICOL
senna|سنا|lax|0|الإمساك العابر|مدة قصيرة؛ يُتجنب في الحمل إلا باستشارة|SENE
docusate+senna|دوكوسات + سنا|lax|0|الإمساك|مدة قصيرة|LAXATROL
castor oil|زيت الخروع|lax|0|الإمساك العابر|ممنوع في الحمل|CASTOR,MARNYS CASTOR,NATURE CASTER
na phosphate|فوسفات الصوديوم (حقنة شرجية)|lax|0|الإمساك وتحضير القولون|يُتجنب مع قصور الكلى والقلب|FLEET
loperamide|لوبيراميد|gut|0|الإسهال الحاد للبالغين|ممنوع مع الدم في البراز أو الحرارة ولمن دون 12 سنة|IMODIUM
nifuroxazide|نيفوروكسازيد|gut|0|الإسهال البكتيري|مع تعويض السوائل؛ مراجعة الطبيب بعد 3 أيام|ANTINAL
bacillus clausii|بكتيريا نافعة|gut|0|اضطراب بكتيريا الأمعاء ومع المضاد الحيوي|يُفصل عن المضاد الحيوي ساعتين|ENTEROGERMINA
probiotic|بكتيريا نافعة|gut|0|اضطراب بكتيريا الأمعاء ومع المضاد الحيوي|يُفصل عن المضاد الحيوي ساعتين|LINEX
simethicone|سيميثيكون|gas|0|الغازات والانتفاخ|مراجعة الطبيب عند استمرار الأعراض|DEGASIN
ors|أملاح معالجة الجفاف|ors|0|تعويض السوائل والأملاح مع الإسهال والقيء|يُحضّر بالماء بالكمية المحددة تماماً|ORALITE,AQUALYTE
amlodipine|أملوديبين|cv|1|ارتفاع ضغط الدم والذبحة الصدرية|قد يسبب تورم القدمين؛ لا يُوقف دون الطبيب|AMLOR,AMLOCARD,AMLOPINE,AMVASC,LOWVASC,LOTENSE,LODIPAM,VASCODIPINE,AMODIP
nifedipine|نيفيديبين|cv|1|ارتفاع ضغط الدم والذبحة|لا تُكسر الأقراص ممتدة المفعول|ADALAT
valsartan|فالسارتان|cv|1|ارتفاع ضغط الدم وقصور القلب|ممنوع في الحمل؛ مراقبة البوتاسيوم|DIOVAN,TABUVAN
valsartan+hct|فالسارتان + هيدروكلوروثيازيد|cv|1|ارتفاع ضغط الدم|ممنوع في الحمل؛ مراقبة الأملاح|CO TABUVAN,CO DIOVAN
amlodipine+valsartan|أملوديبين + فالسارتان|cv|1|ارتفاع ضغط الدم|ممنوع في الحمل|EXFORGE,LOTEVAN
amlodipine+valsartan+hct|أملوديبين + فالسارتان + هيدروكلوروثيازيد|cv|1|ارتفاع ضغط الدم|ممنوع في الحمل؛ مراقبة الأملاح|EXFORGE HCT
candesartan|كانديسارتان|cv|1|ارتفاع ضغط الدم وقصور القلب|ممنوع في الحمل|ATACAND,BLOPRESS
candesartan+hct|كانديسارتان + هيدروكلوروثيازيد|cv|1|ارتفاع ضغط الدم|ممنوع في الحمل؛ مراقبة الأملاح|
irbesartan|إربيسارتان|cv|1|ارتفاع ضغط الدم واعتلال الكلى السكري|ممنوع في الحمل|APROVEL
irbesartan+hct|إربيسارتان + هيدروكلوروثيازيد|cv|1|ارتفاع ضغط الدم|ممنوع في الحمل|COAPROVEL
losartan|لوسارتان|cv|1|ارتفاع ضغط الدم|ممنوع في الحمل|COZAAR,SORTIVA
losartan+hct|لوسارتان + هيدروكلوروثيازيد|cv|1|ارتفاع ضغط الدم|ممنوع في الحمل؛ مراقبة الأملاح|SORTIVA H
telmisartan|تيلميسارتان|cv|1|ارتفاع ضغط الدم|ممنوع في الحمل|MICARDIS
telmisartan+hct|تيلميسارتان + هيدروكلوروثيازيد|cv|1|ارتفاع ضغط الدم|ممنوع في الحمل|MICARDIS PLUS
olmesartan|أولميسارتان|cv|1|ارتفاع ضغط الدم|ممنوع في الحمل|OLMETEC
olmesartan+hct|أولميسارتان + هيدروكلوروثيازيد|cv|1|ارتفاع ضغط الدم|ممنوع في الحمل|OLMETEC PLUS
olmesartan+amlodipine|أولميسارتان + أملوديبين|cv|1|ارتفاع ضغط الدم|ممنوع في الحمل|SEVIKAR
perindopril|بيريندوبريل|cv|1|ارتفاع ضغط الدم وقصور القلب|ممنوع في الحمل؛ قد يسبب سعالاً جافاً|COVERSYL
perindopril+amlodipine|بيريندوبريل + أملوديبين|cv|1|ارتفاع ضغط الدم|ممنوع في الحمل|COVERAM
perindopril+indapamide|بيريندوبريل + إنداباميد|cv|1|ارتفاع ضغط الدم|ممنوع في الحمل|BI PRETERAX
indapamide|إنداباميد|cv|1|ارتفاع ضغط الدم|صباحاً؛ مراقبة الأملاح|NATRILIX,NORMALIX
hydrochlorothiazide|هيدروكلوروثيازيد|cv|1|ارتفاع الضغط واحتباس السوائل|مراقبة الأملاح|ESIDREX
bisoprolol|بيسوبرولول|cv|1|ارتفاع الضغط والذبحة وقصور القلب|لا يُوقف فجأة؛ حذر مع الربو|CONCOR,CARDICOR,BISOLOL
propranolol|بروبرانولول|cv|1|الضغط والرعاش والوقاية من الشقيقة|ممنوع مع الربو؛ لا يُوقف فجأة|INDERAL,INDICARDIN
spironolactone|سبيرونولاكتون|cv|1|احتباس السوائل وقصور القلب|خطر ارتفاع البوتاسيوم|ALDACTONE
furosemide|فوروسيميد|cv|1|احتباس السوائل|مراقبة الأملاح ووظائف الكلى|LASIX
diltiazem|ديلتيازيم|cv|1|الذبحة وارتفاع الضغط|لا يُجمع مع حاصرات بيتا دون الطبيب|DILZEM
clopidogrel|كلوبيدوغريل|cv|1|الوقاية من الجلطات|خطر نزف؛ لا يُوقف دون الطبيب|PLAVIX,CLOGREL,CLOPACIN
apixaban|أبيكسابان|cv|1|الوقاية من الجلطات وعلاجها|خطر نزف؛ لا تُفوّت الجرعات|ELIQUIS
rivaroxaban|ريفاروكسابان|cv|1|الوقاية من الجلطات وعلاجها|خطر نزف؛ 15 و20 ملغ مع الأكل|XARELTO
ticagrelor|تيكاغريلور|cv|1|متلازمة الشريان التاجي الحادة|خطر نزف وضيق نفس|BRILINTA
enoxaparin|إينوكسابارين|clot|1|الوقاية من الجلطات وعلاجها بالحقن|خطر نزف؛ تعديل الجرعة مع القصور الكلوي|CLEXANE,ENDOSA
trimetazidine|تريميتازيدين|cv|1|الذبحة الصدرية|ممنوع مع باركنسون|VASTAREL
pentoxifylline|بنتوكسيفيلين|cv|1|ضعف الدورة الدموية الطرفية|خطر نزف|TRENTAL
isosorbide|أحادي نترات الإيزوسوربيد|cv|1|الوقاية من الذبحة|ممنوع مع سيلدينافيل وتادالافيل وفاردينافيل|ISOBIDE
doxazosin|دوكسازوسين|cv|1|الضغط وتضخم البروستاتا|دوخة عند الوقوف خاصة أول جرعة|CARDURA
atorvastatin|أتورفاستاتين|lip|1|خفض الكوليسترول|أبلغ عن ألم العضلات؛ ممنوع في الحمل|ASTATIN,ATORLIP,ATORVA,LIPITOR,LORVAST,TOVAST,LIPICURE
rosuvastatin|روسوفاستاتين|lip|1|خفض الكوليسترول|أبلغ عن ألم العضلات؛ ممنوع في الحمل|CRESTOR
simvastatin|سيمفاستاتين|lip|1|خفض الكوليسترول|مساءً؛ ممنوع مع كلاريثروميسين وفي الحمل|SIMVA
ezetimibe|إيزيتيميب|lip|1|خفض الكوليسترول|غالباً مع الستاتين|EZETROL
fenofibrate|فينوفايبرات|lip|1|خفض الدهون الثلاثية|يُتجنب مع أمراض المرارة والكلى|LIPANTHYL
gemfibrozil|جيمفيبروزيل|lip|1|خفض الدهون الثلاثية|لا يُجمع مع الستاتين|LOPID
metformin|ميتفورمين|dm|1|السكري من النوع الثاني|مع الأكل؛ يُوقف مع الصبغة الإشعاعية والقصور الكلوي الشديد|GLUCOPHAGE,GLUCARE,METFOR,FORMIT
glimepiride|غليميبيرايد|dm|1|السكري من النوع الثاني|خطر هبوط السكر|AMARYL,GLIM
gliclazide|غليكلازيد|dm|1|السكري من النوع الثاني|خطر هبوط السكر|DIAMICRON,DIAOPTIM
glibenclamide|غليبنكلاميد|dm|1|السكري من النوع الثاني|خطر هبوط السكر خاصة لكبار السن|DAONIL,GLIBIL
glibenclamide+metformin|غليبنكلاميد + ميتفورمين|dm|1|السكري من النوع الثاني|خطر هبوط السكر|GLUCOVANCE
repaglinide|ريباغلينيد|dm|1|السكري من النوع الثاني|قبل الأكل؛ تُترك الجرعة إن تُركت الوجبة|NOVONORM
pioglitazone|بيوغليتازون|dm|1|السكري من النوع الثاني|ممنوع مع قصور القلب|ACTOS
sitagliptin|سيتاغليبتين|dm|1|السكري من النوع الثاني|راجع الطبيب عند ألم بطن شديد|JANUVIA,SITAGEN
sitagliptin+metformin|سيتاغليبتين + ميتفورمين|dm|1|السكري من النوع الثاني|مع الأكل؛ حذر مع القصور الكلوي|JANUMET,SITAVIC
vildagliptin|فيلداغليبتين|dm|1|السكري من النوع الثاني|متابعة إنزيمات الكبد|GALVUS
vildagliptin+metformin|فيلداغليبتين + ميتفورمين|dm|1|السكري من النوع الثاني|مع الأكل؛ متابعة الكبد والكلى|GALVUS MET
linagliptin|ليناغليبتين|dm|1|السكري من النوع الثاني|راجع الطبيب عند ألم بطن شديد|TRAJENTA
empagliflozin|إمباغليفلوزين|dm|1|السكري النوع الثاني وقصور القلب|التهابات تناسلية وجفاف؛ يُوقف قبل العمليات|JARDIANCE,EMPAGLIFLOZIN
dapagliflozin|داباغليفلوزين|dm|1|السكري النوع الثاني وقصور القلب|التهابات تناسلية وجفاف؛ يُوقف قبل العمليات|FORXIGA,DAPAZIN,DAPXIGA
dapagliflozin+metformin|داباغليفلوزين + ميتفورمين|dm|1|السكري من النوع الثاني|جفاف والتهابات تناسلية|XIGDUO
semaglutide-dm|سيماغلوتايد|dm|1|السكري من النوع الثاني|غثيان؛ ممنوع مع تاريخ سرطان الغدة الدرقية النخاعي|OZEMPIC,RYBELSUS
semaglutide-wt|سيماغلوتايد (لإنقاص الوزن)|wt|1|السمنة وزيادة الوزن|غثيان؛ لا يُستبدل بأوزمبيك دون الطبيب لاختلاف الجرعة|WEGOVY
liraglutide-dm|ليراغلوتايد|dm|1|السكري من النوع الثاني|غثيان؛ حقن يومي|VICTOZA
liraglutide-wt|ليراغلوتايد (لإنقاص الوزن)|wt|1|السمنة وزيادة الوزن|غثيان؛ حقن يومي|SAXENDA
tirzepatide|تيرزيباتايد|dm|1|السكري النوع الثاني وإنقاص الوزن|غثيان؛ يقلل فعالية حبوب منع الحمل عند البدء|MOUNJARO
orlistat|أورليستات|wt|0|إنقاص الوزن مع الحمية|مع الوجبات الدهنية؛ يُؤخذ ملتي فيتامين قبل النوم|XENICAL
insulin glargine|إنسولين غلارجين|dm|1|إنسولين طويل المفعول|وحدات الأقلام لا تُبدّل بين الأنواع دون الطبيب؛ خطر هبوط السكر|LANTUS,TOUJEO
insulin detemir|إنسولين ديتيمير|dm|1|إنسولين طويل المفعول|خطر هبوط السكر|LEVEMIR
insulin degludec|إنسولين ديغلوديك|dm|1|إنسولين طويل المفعول|خطر هبوط السكر|TRESIBA
insulin degludec+aspart|إنسولين ديغلوديك + أسبارت|dm|1|إنسولين مختلط|خطر هبوط السكر|RYZODEG
insulin aspart|إنسولين أسبارت|dm|1|إنسولين سريع المفعول|قبل الأكل مباشرة؛ خطر هبوط السكر|NOVORAPID
insulin aspart mix|إنسولين أسبارت مختلط 30|dm|1|إنسولين مختلط|قبل الأكل مباشرة|NOVOMIX
insulin regular|إنسولين بشري عادي|dm|1|إنسولين قصير المفعول|قبل الأكل بنصف ساعة|ACTRAPID
insulin nph|إنسولين NPH|dm|1|إنسولين متوسط المفعول|يُحرّك برفق قبل الحقن|INSULATARD
insulin mix 30|إنسولين بشري مختلط 30/70|dm|1|إنسولين مختلط|قبل الأكل بنصف ساعة|MIXTARD
amoxicillin+clavulanate|أموكسيسيلين + حمض الكلافولانيك|abx|1|الالتهابات البكتيرية بوصفة|ممنوع مع حساسية البنسلين؛ إكمال المدة كاملة|AUGMENTIN,KLAVOX,MEGAMOX,GLOCLAV,CURAM
amoxicillin|أموكسيسيلين|abx|1|الالتهابات البكتيرية بوصفة|ممنوع مع حساسية البنسلين|AMOXIL,GLOMOX,E MOX,REMOX,MOXAL
cefuroxime|سيفوروكسيم|abx|1|الالتهابات البكتيرية بوصفة|بعد الأكل؛ حذر مع حساسية البنسلين|ZINNAT,ZINOXIMOR,DAROXIME
cefalexin|سيفالكسين|abx|1|الالتهابات البكتيرية بوصفة|حذر مع حساسية البنسلين|KEFLEX
cefixime|سيفيكسيم|abx|1|الالتهابات البكتيرية بوصفة|حذر مع حساسية البنسلين|SUPRAX,WINEX,MAGNACEF
cefdinir|سيفدينير|abx|1|الالتهابات البكتيرية بوصفة|يُفصل ساعتين عن الحديد؛ حذر مع حساسية البنسلين|OMNICEF
ciprofloxacin|سيبروفلوكساسين|abx|1|الالتهابات البكتيرية بوصفة|خطر على الأوتار؛ يُفصل عن الحديد والكالسيوم|CIPROBAY,CIPRODAR,CIPROMAX,CIPROXEN,QUINOX,CIPROCIN
levofloxacin|ليفوفلوكساسين|abx|1|الالتهابات البكتيرية بوصفة|خطر على الأوتار ونظم القلب|TAVANIC,LEVOX
azithromycin|أزيثروميسين|abx|1|الالتهابات البكتيرية بوصفة|حذر مع اضطراب نظم القلب|ZITHROMAX,AZIMAC,AZI ONCE,ZIMAX,ZETRON
clarithromycin|كلاريثروميسين|abx|1|الالتهابات البكتيرية وجرثومة المعدة|تداخلات كثيرة خاصة مع الستاتين|KLACID,CLARITT
doxycycline|دوكسيسيكلين|abx|1|الالتهابات البكتيرية وحب الشباب|ممنوع في الحمل ولمن دون 8 سنوات؛ حساسية للشمس|VIBRAMYCIN,DOXYDAR,DURADOX,APO DOXY,TABOCIN
metronidazole|ميترونيدازول|abx|1|الالتهابات اللاهوائية والطفيليات|ممنوع الكحول أثناء العلاج|FLAGYL,ANAZOL,FLAZOL,RIAZOLE,NEGAZOLE
cotrimoxazole|سلفاميثوكسازول + تريميثوبريم|abx|1|الالتهابات البكتيرية|ممنوع مع حساسية السلفا|BACTRIM
clindamycin|كليندامايسين|abx|1|الالتهابات البكتيرية بوصفة|يُوقف عند إسهال شديد|DALACIN C
clindamycin-topical|كليندامايسين موضعي|acne|1|حب الشباب الالتهابي|استعمال خارجي؛ يُفضّل مع بنزويل بيروكسيد|DALACIN T
nitrofurantoin|نيتروفورانتوين|abx|1|التهاب المثانة البكتيري|مع الأكل؛ ممنوع مع القصور الكلوي|UVAMIN
fusidic acid|حمض الفيوسيديك|abx|1|التهابات الجلد البكتيرية|لا يتجاوز 7–10 أيام|FUCIDIN,FUSIBACT,FUSIDERM
fusidic+hydrocortisone|حمض الفيوسيديك + هيدروكورتيزون|ster|1|الأكزيما المصابة بالبكتيريا|مدة قصيرة؛ حذر على الوجه والأطفال|FUCIDIN H,FUSIBACT H,FUSIDERM H
fusidic+betamethasone|حمض الفيوسيديك + بيتاميثازون|ster|1|الأكزيما المصابة بالبكتيريا|كورتيزون قوي: لا يُستعمل على الوجه|FUCICORT,FUSIBACT B,FUSIDERM B
fluconazole|فلوكونازول|af|1|الالتهابات الفطرية والمهبلية|تداخلات دوائية؛ يُتجنب في الحمل|DIFLUCAN,FLOCAZOLE,FLUCAZOL,DURACAN,CANDIVAST
terbinafine|تيربينافين|af|0|فطريات الجلد والأظافر|الأقراص تحتاج متابعة الكبد|LAMISIL,LAMIFEN
clotrimazole|كلوتريمازول|af|0|الفطريات الجلدية والمهبلية|إكمال المدة حتى بعد التحسن|CANESTEN,CLOTRIZOLE
miconazole|ميكونازول|af|0|الفطريات الجلدية والفموية والمهبلية|يتداخل مع وارفارين حتى الجل الفموي|DAKTARIN,MIKOZAL,MICONAZ,MIRAGEL,GYNO MIKOZAL,MYCOHEAL
miconazole+hydrocortisone|ميكونازول + هيدروكورتيزون|ster|0|الفطريات الجلدية المصحوبة بالتهاب|لا يتجاوز 7 أيام دون الطبيب|DAKTACORT
nystatin|نيستاتين|af|0|فطريات الفم|يُترك في الفم قبل البلع|MIKOSTAT
ketoconazole|كيتوكونازول|af|0|القشرة والفطريات الجلدية|استعمال خارجي؛ يُترك الشامبو 3–5 دقائق|NIZORAL
aciclovir|أسيكلوفير|av|0|هربس الشفاه والحزام الناري|يبدأ مع أول أعراض؛ الأقراص بوصفة|ZOVIRAX,LOVRAK
oseltamivir|أوسيلتاميفير|av|1|الإنفلونزا|يبدأ خلال 48 ساعة|OSELTA
sildenafil|سيلدينافيل|ed|1|ضعف الانتصاب|ممنوع تماماً مع النترات؛ حذر مع أمراض القلب|VIAGRA,VEGA,ERECTA,VIRECTA
tadalafil|تادالافيل|ed|1|ضعف الانتصاب|ممنوع تماماً مع النترات؛ مفعوله حتى 36 ساعة|CIALIS,TADALAFIL,SNAFI,AVIALIS
vardenafil|فاردينافيل|ed|1|ضعف الانتصاب|ممنوع تماماً مع النترات|LEVITRA,VARDENAFIL
dapoxetine|دابوكسيتين|ed|1|سرعة القذف|ليس لضعف الانتصاب؛ لا يُجمع مع مضادات الاكتئاب|DAPOX,LEJAM
tamsulosin|تامسولوسين|uro|1|تضخم البروستاتا الحميد|دوخة؛ أبلغ طبيب العيون قبل عملية الماء الأبيض|OMNIC,PROSTA
alfuzosin|ألفوزوسين|uro|1|تضخم البروستاتا الحميد|بعد الأكل؛ دوخة|XATRAL,ALFOSIN
dutasteride|دوتاستيرايد|uro|1|تضخم البروستاتا الحميد|لا تلمسه الحامل|AVODART
finasteride|فيناسترايد 5 ملغ|uro|1|تضخم البروستاتا الحميد|لا تلمسه الحامل مكسوراً|FINASID
solifenacin|سوليفيناسين|uro|1|فرط نشاط المثانة|جفاف فم وإمساك؛ ممنوع مع احتباس البول|VESICARE,SOLFISAN
mirabegron|ميرابيغرون|uro|1|فرط نشاط المثانة|مراقبة الضغط|BETMIGA
k-na citrate|سترات البوتاسيوم والصوديوم|uro|0|حصوات حمض اليوريك|مراقبة حموضة البول والبوتاسيوم|URALYTE
allopurinol|ألوبيورينول|gout|1|الوقاية من النقرس|يُوقف فوراً عند طفح جلدي|NO URIC,PUROUT
febuxostat|فيبوكسوستات|gout|1|الوقاية من النقرس|حذر مع أمراض القلب|URAGO,AGOUT
salbutamol|سالبوتامول|resp|1|إسعاف نوبة الربو وضيق التنفس|كثرة الحاجة إليه تعني ربواً غير منضبط|VENTOLIN,BUTALIN
fluticasone-inh|فلوتيكازون (استنشاق)|resp|1|الوقاية من الربو|مضمضة الفم بعد الاستعمال؛ ليس للإسعاف|FLIXOTIDE,FLOHALE
fluticasone+salmeterol|فلوتيكازون + سالميتيرول|resp|1|السيطرة على الربو والانسداد الرئوي|مضمضة الفم؛ ليس للإسعاف|SERETIDE,SEROFLO
budesonide+formoterol|بوديسونيد + فورموتيرول|resp|1|السيطرة على الربو والانسداد الرئوي|مضمضة الفم بعد الاستعمال|SYMBICORT,BUFOMIX
fluticasone+vilanterol|فلوتيكازون + فيلانتيرول|resp|1|السيطرة على الربو|مرة يومياً؛ مضمضة الفم|RELVAR
budesonide-neb|بوديسونيد (تبخير)|resp|1|الوقاية من الربو|مضمضة الفم وغسل الوجه|PULMICORT,PULMIREMA
tiotropium|تيوتروبيوم|resp|1|الانسداد الرئوي المزمن|جفاف الفم؛ الكبسولة للاستنشاق لا للبلع|SPIRIVA
xylometazoline|زيلوميتازولين|nose|0|احتقان الأنف|لا يتجاوز 5–7 أيام لتجنب الاحتقان الارتدادي|OTRIVIN,DECOZAL,XYLOMET
mometasone-nasal|موميتازون أنفي|nose|0|حساسية الأنف|يحتاج أياماً ليبلغ مفعوله|NASONEX
fluticasone-nasal|فلوتيكازون أنفي|nose|0|حساسية الأنف|يحتاج أياماً ليبلغ مفعوله|AVAMYS,OTRI ALLERGY
budesonide-nasal|بوديسونيد أنفي|nose|0|حساسية الأنف|يحتاج أياماً ليبلغ مفعوله|RHINOCORT
saline|محلول ملحي|nose|0|غسل وترطيب الأنف|آمن للاستعمال المتكرر|SALINOSE,OCEAN,SINOMARIN,RHINOFRESH
ambroxol|أمبروكسول|cough|0|السعال المصحوب ببلغم|لمن فوق سنتين؛ شرب ماء كافٍ|MUCOSOLVAN,AMBOLAR
carbocisteine|كاربوسيستين|cough|0|السعال المصحوب ببلغم|يُتجنب مع قرحة المعدة ولمن دون سنتين|MUCOPLEXIL,RHINATHIOL
acetylcysteine|أسيتيل سيستئين|cough|0|إذابة البلغم|حذر مع الربو|ACC LONG
guaifenesin|غوايفينيسين|cough|0|السعال المصحوب ببلغم|شرب ماء كافٍ|MUCINEX
ivy leaf|خلاصة أوراق اللبلاب|cough|0|السعال المصحوب ببلغم|قد يسبب اضطراب المعدة|BRONCHICARE IVY,IVY CALM
dextromethorphan|ديكستروميثورفان|cough|0|السعال الجاف|لا يُجمع مع مضادات الاكتئاب؛ ليس للسعال مع بلغم|DEXTROKUF
amylmetacresol|أميل ميتاكريزول + كحول ثنائي كلوروبنزيل|loz|0|التهاب الحلق الخفيف|لمن فوق 6 سنوات|STREPSILS
adapalene|أدابالين|acne|1|حب الشباب|مساءً؛ واقي شمس نهاراً؛ يُتجنب في الحمل|DIFFERIN
adapalene+bpo|أدابالين + بنزويل بيروكسيد|acne|1|حب الشباب|يبيّض الأقمشة؛ يُتجنب في الحمل|ADZOY
trifarotene|تريفاروتين|acne|1|حب الشباب للوجه والجذع|واقي شمس؛ يُتجنب في الحمل|AKLIEF
benzoyl peroxide|بنزويل بيروكسيد|acne|0|حب الشباب|يبيّض الأقمشة؛ جفاف وتهيج|BENZAC
azelaic acid|حمض الأزيليك|acne|0|حب الشباب والتصبغات والوردية|وخز خفيف في البداية|SKINOREN
tretinoin|تريتينوين|acne|1|حب الشباب|ممنوع في الحمل؛ مساءً مع واقي شمس|ACRETIN
betamethasone|بيتاميثازون موضعي|ster|1|الأكزيما والصدفية|كورتيزون قوي: لا للوجه ولا لمدة طويلة|BETNOVATE,BETADERM
clobetasol|كلوبيتاسول|ster|1|الصدفية والأكزيما الشديدة|أقوى الكورتيزونات: لا يتجاوز أسبوعين|DERMOVATE
mometasone-topical|موميتازون موضعي|ster|1|الأكزيما والصدفية|مرة يومياً ولمدة محدودة|ELOCOM,ELICA
mometasone+salicylic|موميتازون + حمض الساليسيليك|ster|1|الصدفية المتقشرة|مساحات محدودة|ELICASAL
hydrocortisone butyrate|هيدروكورتيزون بيوتيرات|ster|1|الأكزيما|مدة محدودة|LOCOID
calcipotriol+betamethasone|كالسيبوتريول + بيتاميثازون|ster|1|الصدفية|لا يتجاوز 4 أسابيع؛ لا للوجه|DAIVOBET
betamethasone+salicylic|بيتاميثازون + حمض الساليسيليك|ster|1|الصدفية المتقشرة|مساحات محدودة|DIPROSALIC
prednisolone|بريدنيزولون (جهازي)|gen|1|الالتهابات والحساسية الشديدة بوصفة|صباحاً بعد الأكل؛ لا يُوقف فجأة بعد استعمال طويل|PREDNISOLON,PREDO,RESPRED,GUPISONE
tacrolimus|تاكروليموس موضعي|derm|1|الأكزيما التأتبية|حرقة مؤقتة؛ تجنب الشمس|PROTOPIC
pimecrolimus|بيميكروليموس|derm|1|الأكزيما الخفيفة للوجه|حرقة مؤقتة؛ تجنب الشمس|ELIDEL
dexpanthenol|ديكسبانثينول|skin|0|ترطيب وترميم الجلد والتهاب الحفاض|استعمال خارجي|BEPANTHEN,PANTHENOL,PANTHEDAL,DERMAPANTHEN
paraffin|بارافين أبيض طري|skin|0|حماية وترطيب الجلد الجاف|قابل للاشتعال على الأقمشة|WHITE SOFT PARAFFIN
urea|يوريا|skin|0|الجلد الجاف والمتشقق|وخز على الجلد المتشقق|URECARE,UREANA
zinc oxide|أكسيد الزنك|baby|0|التهاب الحفاض|طبقة رقيقة على جلد جاف|SUDODERM,ZINC OLIVE
titanium|ثاني أكسيد التيتانيوم|baby|0|التهاب الحفاض|طبقة رقيقة على جلد جاف|METANIUM
silver sulfadiazine|سلفاديازين الفضة|wound|1|الحروق|ممنوع مع حساسية السلفا وآخر الحمل وحديثي الولادة|FLAMAZINE
povidone iodine|بوفيدون اليود|wound|0|تطهير الجروح|يُتجنب مع أمراض الغدة الدرقية والرضّع|BETADINE,POVISEPT
beta-sitosterol|بيتا سيتوستيرول|wound|0|الحروق والجروح السطحية|الحروق العميقة تحتاج طبيباً|MEBO
lidocaine+prilocaine|ليدوكايين + بريلوكايين|num|0|تخدير الجلد السطحي قبل الإجراءات|مساحة محدودة؛ حذر مع الرضّع|LIGNOX,IMLA,LIDAPRO
minoxidil|مينوكسيديل|hair|0|الصلع الوراثي|تساقط مؤقت أول أسابيع؛ 5% للرجال غالباً؛ يُتجنب في الحمل|HAIRGROW,MINOXIL,AVOGAIN
hyaluronate-eye|هيالورونات الصوديوم (قطرة)|eye|0|جفاف العين|تُنزع العدسات إن احتوت مادة حافظة|HYLO,HYFRESH
carmellose|كارميلوز|eye|0|جفاف العين|لا تلمس فوهة العبوة|REFRESH,OPTIVE
peg/pg-eye|بولي إيثيلين جلايكول + بروبيلين جلايكول|eye|0|جفاف العين|لا تلمس فوهة العبوة|SYSTANE
latanoprost|لاتانوبروست|eye|1|الجلوكوما|مساءً؛ قد يغيّر لون القزحية|XALATAN
latanoprost+timolol|لاتانوبروست + تيمولول|eye|1|الجلوكوما|ممنوع مع الربو|XALACOM
bimatoprost|بيماتوبروست|eye|1|الجلوكوما|مساءً؛ احمرار|LUMIGAN
brimonidine|بريمونيدين|eye|1|الجلوكوما|نعاس؛ ممنوع للرضّع|ALPHAGAN
brimonidine-low|بريمونيدين منخفض التركيز|eye|0|احمرار العين العابر|ليس للجلوكوما|LUMIFY
brimonidine+timolol|بريمونيدين + تيمولول|eye|1|الجلوكوما|ممنوع مع الربو|COMBIGAN
tobramycin|توبراميسين|eye|1|التهاب العين البكتيري|بوصفة؛ لا عدسات أثناء العلاج|TOBREX
tobramycin+dexa|توبراميسين + ديكساميثازون|eye|1|التهاب العين مع خطر بكتيري|كورتيزون: لا يُستعمل دون طبيب عيون|TOBRADEX
neo+poly+dexa|نيوميسين + بوليميكسين + ديكساميثازون|eye|1|التهاب العين مع خطر بكتيري|كورتيزون: لا يُستعمل دون طبيب عيون|MAXITROL
olopatadine|أولوباتادين|eye|0|حساسية العين|تُنزع العدسات قبل القطرة|OLOPAT
levocabastine|ليفوكاباستين|eye|0|حساسية العين|تُنزع العدسات|LIVOSTIN
prednisolone-eye|بريدنيزولون (قطرة)|eye|1|التهاب العين|كورتيزون: متابعة ضغط العين|PRED FORTE,OPTIPRED
ciclosporin-eye|سيكلوسبورين (قطرة)|eye|1|جفاف العين المزمن|يحتاج أسابيع للمفعول|RESTASIS
ofloxacin-eye|أوفلوكساسين (قطرة)|eye|1|التهاب العين البكتيري|بوصفة|OFLOX
moxifloxacin-eye|موكسيفلوكساسين (قطرة)|eye|1|التهاب العين البكتيري|بوصفة|VIGAMOX
escitalopram|إسيتالوبرام|psy|1|الاكتئاب والقلق|لا يُوقف فجأة|CIPRALEX,ENTAPRO,DEPRALEX,ESCIPRA
fluoxetine|فلوكستين|psy|1|الاكتئاب والوسواس|صباحاً؛ لا يُوقف دون الطبيب|PROZAC,FLOZAK,SALIPAX
paroxetine|باروكستين|psy|1|الاكتئاب والقلق|لا يُوقف فجأة؛ يُتجنب في الحمل|SEROXAT,PAROXAT
sertraline|سيرترالين|psy|1|الاكتئاب والقلق|لا يُوقف فجأة|LUSTRAL
fluvoxamine|فلوفوكسامين|psy|1|الوسواس والاكتئاب|تداخلات دوائية كثيرة|FAVERIN
venlafaxine|فينلافاكسين|psy|1|الاكتئاب والقلق|مراقبة الضغط؛ لا يُوقف فجأة|EFEXOR
vortioxetine|فورتيوكسيتين|psy|1|الاكتئاب|غثيان|BRINTELLIX
mirtazapine|ميرتازابين|psy|1|الاكتئاب|نعاس وزيادة وزن|REMERON,MIRZAGEN
quetiapine|كويتيابين|apsy|1|الذهان وثنائي القطب|نعاس؛ متابعة السكر والوزن|SEROQUEL,QUETTA
olanzapine|أولانزابين|apsy|1|الذهان وثنائي القطب|زيادة وزن وسكر|OLAZINE
risperidone|ريسبيريدون|apsy|1|الذهان|متابعة الطبيب|RISPERDAL
sulpiride|سولبيريد|apsy|1|الذهان والقلق الجسدي|ارتفاع البرولاكتين|DOGMATIL
amisulpride|أميسولبرايد|apsy|1|الذهان|متابعة نظم القلب|SOLIAN
levetiracetam|ليفيتيراسيتام|neuro|1|الصرع|لا يُوقف ولا يُبدّل دون الطبيب|KEPPRA
lamotrigine|لاموتريجين|neuro|1|الصرع وثنائي القطب|يُوقف فوراً عند طفح جلدي|LAMICTAL
valproate|فالبروات|neuro|1|الصرع|ممنوع في الحمل|DEPAKINE
carbamazepine|كاربامازيبين|neuro|1|الصرع وألم العصب الخامس|تداخلات كثيرة؛ طفح جلدي|TEGRETOL
lacosamide|لاكوساميد|neuro|1|الصرع|متابعة نظم القلب|VIMPAT
baclofen|باكلوفين|neuro|1|تشنج العضلات العصبي|لا يُوقف فجأة|LIORESAL
tizanidine|تيزانيدين|neuro|1|تشنج العضلات|نعاس؛ ممنوع مع سيبروفلوكساسين|SIRDALUD
chlorzoxazone+paracetamol|كلورزوكسازون + باراسيتامول|neuro|0|الشد العضلي المؤلم|نعاس؛ لا يُجمع مع باراسيتامول آخر|PARAFON,RELAXON
memantine|ميمانتين|neuro|1|الزهايمر|تعديل الجرعة مع القصور الكلوي|EBIXA
sumatriptan|سوماتريبتان|mig|1|نوبة الصداع النصفي|ممنوع مع أمراض القلب؛ لا يتجاوز 10 أيام شهرياً|IMIGRAN,SUMAREX
eletriptan|إليتريبتان|mig|1|نوبة الصداع النصفي|ممنوع مع أمراض القلب|RELPAX
levothyroxine|ليفوثيروكسين|thy|1|قصور الغدة الدرقية|صباحاً على الريق؛ لا يُبدّل النوع دون متابعة التحليل|EUTHYROX,ELTROXIN
carbimazole|كاربيمازول|thy|1|فرط نشاط الغدة الدرقية|مراجعة فورية عند التهاب حلق وحرارة|NEOMERCAZOLE
ee+desogestrel|إيثينيل إستراديول + ديسوجيستريل|horm|1|منع الحمل|ممنوع للمدخنات فوق 35 وتاريخ الجلطات|MARVELON,REGULON
desogestrel|ديسوجيستريل|horm|1|منع الحمل للمرضعات|في الموعد نفسه يومياً|CERAZETTE
levonorgestrel-ec|ليفونورجيستريل (طارئ)|horm|1|منع الحمل الطارئ|خلال 72 ساعة؛ ليس وسيلة منتظمة|NAVELA,POSTINOR
ee+drospirenone|إيثينيل إستراديول + دروسبيرينون|horm|1|منع الحمل|خطر جلطات؛ حذر مع ارتفاع البوتاسيوم|YASMIN
norethisterone|نوريثيستيرون|horm|1|اضطرابات الدورة|ليس مانع حمل بهذه الجرعة|PRIMOLUT
dydrogesterone|ديدروجيستيرون|horm|1|اضطرابات الدورة ودعم الحمل|بمتابعة الطبيب|DUPHASTON
progesterone|بروجيستيرون|horm|1|دعم الحمل|بمتابعة الطبيب|CYCLOGEST
clomifene|كلوميفين|horm|1|تنشيط التبويض|بمتابعة الطبيب|CLOMID
cabergoline|كابيرغولين|horm|1|ارتفاع البرولاكتين|دوخة عند البدء|DOSTINEX
varenicline|فارينيكلين|smoke|1|الإقلاع عن التدخين|غثيان وتغيرات مزاج|CHAMPIX
nicotine|نيكوتين تعويضي|smoke|0|الإقلاع عن التدخين|لا تدخين مع اللصقة|NICORETTE,NICOTINELL
thioctic acid|حمض الثيوكتيك|vitb|0|اعتلال الأعصاب السكري|على معدة فارغة؛ قد يخفض السكر|THIOTACID,THIODOX
diosmin|ديوسمين + هيسبيريدين|pile|0|البواسير وضعف الأوردة|مراجعة الطبيب عند استمرار النزف|DAFLON
mebendazole|ميبيندازول|gen|0|ديدان الأمعاء|يُتجنب في الحمل؛ علاج أفراد الأسرة|VERMOX`;
const ING={},STEM=[];
for(const l of RAW.trim().split('\n')){const[k,ar,t,rx,use,warn,st]=l.split('|');ING[k]={k,ar,type:T[t],cls:t,rx:+rx,use,warn};(st||'').split(',').filter(Boolean).forEach(s=>STEM.push([s,k]));}
STEM.sort((a,b)=>b[0].length-a[0].length);
const STEMS=new Map();for(const s of STEM){const h=s[0].split(' ')[0];(STEMS.get(h)||STEMS.set(h,[]).get(h)).push(s);}

const norm=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9.%+\/]+/g,' ').trim();
/* الشكل الصيدلاني */
const FORMS=[['eye',/\b(EYE|OPHT\w*|OPTH\w*|OPHTHALMIC|MINIMS|SDU)\b/],['ear',/\bEAR\b/],['nasal',/\b(NASAL|NASEL|NOSE)\b/],['vag',/\b(VAG\w*|OVULES?|GYNO)\b/],['supp',/\b(SUPP\w*|ENEMA)\b/],['oralgel',/\b(ORAL GEL|GEL ORAL)\b/],['inh',/\b(INHALER|DISKUS|TURBUHALER|EVOHALER|EASYHALER|ELLIPTA|NEB\w*)\b/],['inj',/\b(INJ\w*|PEN|KWIKPEN|FLEXPEN|FLEXTOUCH|SOLOSTAR|AMP|VIALS?|SYRINGES?|PREFILLED)\b/],['patch',/\b(PATCH\w*|TTS|PLASTER)\b/],['liquid',/\b(SYRUP|SYR|SUSP\w*|ORAL SOL\w*|DROPS?|SOLUTION|ELIXIR)\b/],['top',/\b(CREAMAGEL|EMULGEL|CREAM|OINT\w*|GEL|EMULGEL|LOTION|SPRAY|SHAMPOO|FOAM|LIPOCREAM|SCALP)\b/],['loz',/\b(LOZ\w*)\b/],['solid',/\b(TAB\w*|CAP\w*|CPT|CAPL\w*|SACH\w*|EFF\w*|PILLS?|SOFTGEL\w*|GUMM\w*|GMY|CHEW\w*|FCT|GRANULES|POWDER)\b/]];
const FORM_AR={eye:'للعين',ear:'للأذن',nasal:'للأنف',vag:'مهبلي',supp:'شرجي',oralgel:'جل فموي',inh:'استنشاق',inj:'حقن',patch:'لصقة',liquid:'شراب/سائل',top:'موضعي',loz:'استحلاب',solid:'أقراص/كبسولات'};
const formOf=n=>{for(const[f,r]of FORMS)if(r.test(n))return f;return''};
const strength=n=>{const m=n.match(/(\d+(?:\.\d+)?(?:\/\d+(?:\.\d+)?)*) ?(MG|MCG|G|GM|%|IU)(?![A-Z])/);if(!m)return'';if(/^(G|GM)$/.test(m[2]))return m[1].includes('/')||+m[1]>2?'':String(+m[1]*1000)+'MG';return m[1]+m[2]};
const RELEASE=/\b(XR|SR|MR|RET|RETARD|LA|XL|ER|L\.P)\b/;
/* الفئة العمرية / الجنس */
const kid=/\b(BABY|BABIES|INFANTS?|KIDS?|CHILD\w*|JUNIOR|JNR|PAED\w*|PED|PEDI\w*|TODDLER|NEWBORN|BEBE)\b/;
const men=/\b(MEN|MAN|MALE|HOMME|FOR HIM)\b/,women=/\b(WOMEN|WOMAN|LADY|LADIES|FEMME|FOR HER|FEMALE)\b/;
const CONCERN=[['acne','البشرة الدهنية وحب الشباب',/\bACNE(?!LL)|BLEMISH|OILY|SEBUM|SEBIUM|PURIF|PORE|EXFOLIAC|EFFACLAR/],['sens','الحساسية',/SENSITI|SENSTIV|SOOTH|CALM|REDNESS/],['dry','الجفاف والترطيب',/\bDRY\b|HYDR[AO]|MOIST|AQUA|NOURISH|INTENSIVE/],['age','علامات التقدم بالعمر',/\bAG(E|ING)\b|ANTI ?AG|WRINK|FIRM|LIFT|RETIN|COLLAGEN|PEPTID/],['bright','التصبغات والتفتيح',/BRIGHT|WHITEN|WHITENING|SPOT|PIGMENT|VIT\w* C\b|MELA|GLOW|RADIAN/],['dand','القشرة',/DANDR|DNDRF/],['loss','تساقط الشعر',/HAIR ?(LOSS|FALL)|ANTI ?FALL|ANTICAIDA|GROW/],['curl','الشعر المجعد',/CURL|CRESP|WAV[EY]/],['colr','الشعر المصبوغ',/COLOU?R (CARE|PROT|SAFE)|COLOU?RED/],['dmg','الشعر التالف',/DAMAG|REPAIR|KERATIN|REPARA/],['gum','اللثة',/\bGUMS?\b|PERIO|PARODON/],['ecz','الأكزيما',/ECZ|ATOPI|TOPIC/]];
const ACT=[['الريتينول',/RETIN/],['نياسيناميد',/NIACIN/],['حمض الهيالورونيك',/HYALUR|\bHA\b/],['حمض الساليسيليك',/SALICY|\bBHA\b/],['أحماض AHA',/GLYCOL|\bAHA\b|LACTIC/],['فيتامين سي',/VIT\w* ?C\b|\bC15\b/],['سيراميد',/CERAMID/],['حمض الأزيليك',/AZELA/],['بانثينول',/PANTHEN/],['زيت الأرغان',/ARGAN/],['كيراتين',/KERATIN/],['سنتيلا',/CICA|CENTELLA/],['يوريا',/\bUREA\b/],['كلورهيكسيدين',/CHLORHEX/],['كولاجين',/COLLAGEN/],['PDRN',/PDRN/],['فحم',/CHARCOAL/],['أوميغا 3',/OMEGA/]];
/* قواعد نوع المنتج من الاسم: [نمط، نوع، قاعدة قوية تصحح التصنيف القديم] */
const RULES=[
[/\bDENTURE\b|COREGA/,'منتجات أطقم الأسنان',1],[/TONGUE/,'منظف اللسان',1],[/\bTOOTH ?PASTE|\bTP\b/,'معجون أسنان',1],[/\bTOOTH ?BRUSH|\bT\.?B\b(?!.*(TAB|LENS))/,'فرشاة أسنان',1],[/MOUTH ?WASH|\bMW\b/,'غسول فم',1],[/FLOSS/,'خيط أسنان',1],[/WHITEN\w* TEETH|TEETH WHITEN|COLOR CORRECTOR MINT/,'منتجات تبييض الأسنان',1],
[/POLISH REMOVER/,'مزيل طلاء الأظافر',1],[/NAIL (POLISH|LACQUER|COLOU?R|ENAMEL)|\bLACQUER#|NATURE STRONG LACQ/,'طلاء أظافر',1],[/PRESS ?ON|(FALSE|ARTIFICIAL) NAIL|NAIL GLUE/,'أظافر لاصقة وصناعية',0],[/NAIL (CLIP|FILE|BUFF|SCISS)|MANICURE|CUTICLE|EMERY/,'أدوات العناية بالأظافر',0],
[/LIP ?LINER|LIP DEFINER/,'محدد شفاه',1],[/LIP ?STICK?\b|LIPSTIC\b|LIQUID (MATTE|LIPS)|LIP ?TINT|LIP TINT/,'أحمر شفاه',1],[/LIP ?GLOSS|LACQUER GLOSS|LIP (GLAZE|OIL|PLUMP\w*|FILLER|LACQUER)|PLUMP LIP/,'ملمع شفاه',0],[/LIP ?BALM|LIP (BUTTER|MASK|SLEEPING|MOIST\w*|CARE)|LABELLO/,'مرطب شفاه',1],
[/MASCARA/,'ماسكارا',1],[/EYE ?LINER|\bELINER|KAJAL|KOHL/,'محدد عيون',1],[/EYE ?SHAD/,'ظلال عيون',1],[/EYE ?BROW|\bBROWS?\b/,'منتجات الحواجب',1],[/(EYE ?|\b)LASH(ES)?\b(?!.*SERUM)|EEYELASH/,'رموش صناعية',0],
[/CONCEAL/,'خافي عيوب',1],[/FOUNDATION|FOUND#|\bFDN\b|\bFND\b|FONDATION|\b(BB|CC) CREAM/,'كريم أساس',1],[/PRIMER/,'برايمر',1],[/BLUSH/,'أحمر خدود',1],[/HIGHLIGHT/,'هايلايتر',1],[/CONTOUR (STICK|PAL|POWD|KIT)|BRONZER/,'كونتور وبرونزر',1],[/SETTING (SPRAY|MIST)/,'مثبت مكياج',1],[/(LOOSE|SETTING|PRESSED|COMPACT|FACE) POWDER/,'بودرة تثبيت',1],
[/MICELLAR|MAKE ?UP REMOV|CLEANSING (OIL|BALM)|CLNSNG OIL/,'مزيل مكياج',1],
[/HAIR (COLOU?R|DYE)\b|KOLESTON|CASTING H|BIGEN/,'صبغة شعر',1],[/DRY SHAMP/,'شامبو جاف',1],[/(ANTI ?)?DANDR|DNDRF/,'علاج قشرة الرأس',0],[/BABY SHAMP|(KIDS?|BABY).*SHAMPOO/,'غسول أطفال',0],[/SHAMP|\bSHAM\b|SHMPO|\bSHP\b/,'شامبو',1],[/CONDITIONER|\bCONDI?\b|CONDITIONING/,'بلسم شعر',1],[/HAIR (MASK|MASQ)|HR MASQ|MASCARILLA/,'ماسك شعر',1],[/HAIR ?(LOSS|FALL)|ANTICAIDA|MINOXID/,'علاج تساقط الشعر',0],[/HAIR OIL/,'زيت شعر',1],[/HAIR (LEAVE IN )?SERUM|LEAVE ?IN/,'سيروم شعر',0],[/HAIR (GEL|WAX|SPRAY|MOUSSE)|STYLING/,'مثبت وتصفيف الشعر',0],[/HAIR ?BRUSH|\bCOMB\b(?! \d)/,'فرشاة ومشط شعر',0],[/(MAKE ?UP|FOUNDATION|POWDER|BLENDING|BODY|JELLY) BRUSH/,'فرش مكياج',0],
[/INTIMATE|FEMININE WASH|VAGINAL WASH|FEMFRESH/,'غسول العناية الحميمة',1],[/LUBRICANT|PERSONAL GLIDE/,'مزلق مائي',1],[/CONDOM/,'واقي ذكري',1],
[/DIAPER RASH|NAPPY (RASH|CARE)|DIAPER CREAM/,'عناية ببشرة الطفل',1],[/PAMPERS|DIAPER/,'حفاضات أطفال',0],[/\bWIPES?\b/,'مناديل مبللة',0],
[/SUN ?(SCREEN|BLOCK|STICK)|HELIOCARE|SPF ?\d{2}/,'واقي شمس',0],[/TANNING/,'مستحضر تسمير البشرة',1],
[/HAND (CREAM|CR)\b/,'كريم اليدين',1],[/FOOT|HEEL/,'العناية بالقدمين',0],[/EYE (CREAM|CONTOUR|SERUM|PATCH|GEL)/,'كريم حول العين',0],
[/DEODOR|DEODRANT|\bDEO\b|ROLL ?ON|PERSPIR/,'مزيل عرق',1],[/HAND SANIT/,'معقم يدين',1],[/SHOWER|SHWR|BODY ?WASH|BDY ?WSH|BATH/,'غسول جسم',0],[/\bSOAP/,'صابون',0],
[/\bTONER/,'تونر',1],[/SCRUB|PEELING|EXFOLI/,'مقشر ومنتجات التقشير',0],[/SERUM|\bSRM\b|AMPOU?LE/,'سيروم',0],[/(FACE|FACIAL).*(WASH|CLEANS|CLNS)|CLEANSER|CLEANSING|CLNSR|CLNSNG/,'غسول وجه',0],[/\bMASK\b/,'ماسك وجه',0],
[/(BROWN|BRWN|DARK) ?SPOT|WHIT\w* .*SPOT/,'كريم تفتيح وتوحيد اللون',1],[/\bACNE(?!LL)|BLEMISH/,'علاج حب الشباب والبشرة الدهنية',0],[/BRIGHTENING (CREAM|GEL|LOTION)|WHITENING CREAM/,'كريم تفتيح وتوحيد اللون',0],[/BODY (MIST|SPLASH|SPRAY)/,'معطر جسم',1],[/PERFUME|\bED[PTC]\b|PARFUM/,'عطر',1],[/BODY (LOTION|CREAM|BUTTER|MILK|OIL)|\bLOTION/,'مرطب جسم',0],
[/OMEGA|FISH OIL/,'أوميغا 3',0],[/MULTI ?VIT/,'ملتي فيتامين',0],[/PROBIOT/,'بروبيوتيك وصحة الأمعاء',0],[/MELATON/,'ميلاتونين للنوم',1],[/COLLAGEN.*(SHOT|DRINK|SACH|TAB|CAP|POWDER|PEPTID)/,'كولاجين',0],[/BIOTIN/,'بيوتين',0],[/\bD3\b|VIT\w* D\b/,'فيتامين د',0],[/\bIRON\b/,'حديد',0],[/\bZINC\b.*(TAB|CAP|GUM|LOZ|MG)/,'زنك',0],[/MAGNES/,'مغنيسيوم',0],[/CALCIUM/,'كالسيوم',0],[/VIT\w* C\b.*(TAB|EFF|CAP|GUM|MG)/,'فيتامين سي',0],[/WHEY|CREATINE|MASS GAIN/,'بروتين ومكملات رياضية',0],[/CRANBERRY/,'مكمل صحة المسالك البولية',0],
[/\bCREAM\b|MOISTURI|\bGEL CREAM|CONCENTR/,'مرطب وجه',0]];
const DIVSKIP={'MAKE UP':1};
const GENERIC=new Set(['مستحضرات تجميل','العناية الشخصية','العناية بالبشرة','العناية بالشعر','مكمل غذائي','مستلزمات العناية الصحية','مستلزمات الأم والطفل','منتجات العناية بالشفاه','منتجات عامة','مستلزمات منزلية','مستحضر دوائي','أغذية ومشروبات','وجبات خفيفة','مستلزمات السفر','إكسسوارات ومجوهرات']);
const DIVTYPE={'MAKE UP':'مستحضرات تجميل','SKIN CARE':'العناية بالبشرة','HAIR CARE':'العناية بالشعر','PERSONAL CARE':'العناية الشخصية','INNER BEAUTY':'مكمل غذائي','MEDICINE':'مستحضر دوائي','HEALTH CARE':'مستلزمات العناية الصحية','MOTHER & BABY':'مستلزمات الأم والطفل','ANESTHESIA':'عدسات لاصقة تجميلية','FOODS & BEVERAGES':'أغذية ومشروبات','TRAVEL':'مستلزمات السفر'};
const ALLOW={'INNER BEAUTY':/أوميغا|فيتامين|بروبيوتيك|ميلاتونين|كولاجين|بيوتين|حديد|زنك|مغنيسيوم|كالسيوم|بروتين|مكمل/};

function medIng(n,form){
  const cand=STEMS.get(n.split(' ')[0].replace(/[^A-Z0-9]/g,''))||[];
  let k='';for(const[s,key]of cand)if((n+' ').startsWith(s+' ')){k=key;break}
  if(!k)return'';
  if(k==='paracetamol'){if(/NIGHT/.test(n))return'';if(/COLD|FLU|SINUS|NIGHT|DECONG|ALLERG/.test(n))return'paracetamol-cold';if(/EXTRA/.test(n))return'paracetamol+caffeine';if(/PLUS|MIGRAINE/.test(n))return''}
  if(k==='ibuprofen'&&/\b(XP|COLD|FLU|PLUS)\b/.test(n))return'';
  if(/^(candesartan|irbesartan|telmisartan|olmesartan)$/.test(k)&&/PLUS|\/12\.5|\/25/.test(n))return k+'+hct';
  if(k==='bacillus clausii'||k==='fusidic acid'&&form==='eye')return k==='fusidic acid'?'':k;
  if(k==='omeprazole'&&/PLUS/.test(n))return'omeprazole+bicarb';
  /* أسماء تدل على خلطة أو تركيبة مختلفة: لا تُعامل كمادة مفردة */
  if(/^(CONCOR PLUS|BEPANTHEN (PLUS|ANTI|SENSI|SKIN|SCAR)|MEBO (SCAR|COOLING)|ELICA M\b|NIZORAL (CARE|DAILY)|RHINATHIOL PROM|AMYDRAMINE (II|EXP)|PANADOL NIGHT)/.test(n))return'';
  if(/\bPLUS\b/.test(n)&&!/\+/.test(k)&&!/^(saline|carmellose|hyaluronate-eye|peg\/pg-eye|ors|probiotic|alginate)$/.test(k))return'';
  if(k==='strepsils')return k;
  if(/^(betamethasone)$/.test(k)&&/\b(C|N|G)\b/.test(n))return'';
  if(k==='betahistine'||k==='salbutamol')return k;
  return k;
}
/* r: {c,n,b,g,bt} حيث bt = النوع في الملف القديم */
function classify(r){
  const n=norm(r.n),x={form:formOf(n),str:strength(n),rel:RELEASE.test(n),ing:'',type:r.bt||'',src:'file',fixed:false};
  x.tester=/\bTESTER\b|\bGWP\b|\bFOC\b/.test(n)||/\bT- /.test(r.n);
  x.kid=r.g==='MOTHER & BABY'||(r.g!=='MAKE UP'&&kid.test(n));x.men=men.test(n);x.women=women.test(n);
  if(r.g==='MEDICINE'){
    x.med=true;const k=r.ing!==undefined?r.ing:medIng(n,x.form);
    if(k&&ING[k]){x.ing=k;let t=ING[k].type;
      if(x.form==='top'&&(ING[k].cls==='nsaid'))t=T.top;
      if(x.form==='patch'&&ING[k].cls==='nsaid')t=T.top;
      if((x.form==='eye'||x.form==='ear')&&ING[k].cls==='abx')t=x.form==='eye'?T.eye:T.ear;
      if(t!==x.type){x.fixed=!!x.type;x.type=t}x.src='ing'}
    else{ // تصحيح المسار الواضح من الشكل
      const w={eye:T.eye,ear:T.ear,nasal:T.nose}[x.form];if(w&&x.type!==w){x.fixed=!!x.type;x.type=w;x.src='rule'}
      if(!x.type||(x.form==='top'&&/الحموضة|القولون|السكري|الضغط|الكوليسترول|الغثيان|الإمساك|الهضمي|السعال|باراسيتامول|الجنسية للرجال/.test(x.type))){x.fixed=!!x.type;x.type=T.gen;x.src='rule'}}
  }else if(r.g==='ANESTHESIA'){if(!/LENS|عدس/.test(x.type)&&!/عدسات/.test(x.type)){x.type=T.gen&&'عدسات لاصقة تجميلية'}}
  else{
    if(/فرشاة ومشط/.test(x.type)&&!/BRUSH|COMB|\bBR\b/.test(n)&&/\bML\b|\d ?ML|LOTION|SHAMP|SERUM/.test(n)){x.type='العناية بالشعر';x.fixed=true;x.src='rule'}
    for(const[re,t,strong]of RULES){if(!re.test(n))continue;
      if(t==='مزيل عرق'&&/\bEYE|CAFFEINE/.test(n))continue;
      if(r.g==='MAKE UP'&&/مقشر/.test(t))continue;
      if(/^(HAIR CARE|MAKE UP|SKIN CARE|PERSONAL CARE)$/.test(r.g)&&/^(حديد|زنك|مغنيسيوم|كالسيوم|بروتين|ميلاتونين|أوميغا 3|بروبيوتيك)/.test(t))continue;
      if(r.g==='INNER BEAUTY'&&!ALLOW['INNER BEAUTY'].test(t))continue;
      if(r.g==='HAIR CARE'&&/سيروم$/.test(t)){if(!x.type||GENERIC.has(x.type)){x.type='سيروم شعر';x.src='rule'}break}
      if(r.g==='HAIR CARE'&&/وجه|جسم/.test(t))continue;
      if(r.g==='MAKE UP'&&/مرطب وجه|سيروم$|واقي/.test(t))continue;
      if(r.g==='HEALTH CARE'&&/مرطب|سيروم/.test(t))continue;
      if((!x.type||GENERIC.has(x.type)||strong)&&t!==x.type){x.fixed=!!x.type;x.type=t;x.src='rule'}
      break}
    if(!x.type){x.type=DIVTYPE[r.g]||'منتجات عامة';x.src='div'}
  }
  if(!x.med){x.con=CONCERN.filter(c=>c[2].test(n)).map(c=>c[0]);x.act=ACT.filter(a=>a[1].test(n)).map(a=>a[0]);const s=n.match(/SPF ?(\d{2,3})/);x.spf=s?+s[1]:0}
  x.generic=GENERIC.has(x.type);
  return x;
}
const conAr=k=>(CONCERN.find(c=>c[0]===k)||[])[1]||k;
/* درجة التطابق: null = ليس بديلاً */
function match(a,b){
  const x=a.x,y=b.x;if(y.tester)return null;
  if(x.med){
    if(!y.med)return null;
    if(x.ing){
      if(y.ing!==x.ing)return null;
      if(/^(paracetamol-cold|antacid|ors|probiotic|saline|ivy leaf|diphenhydramine|amylmetacresol|alginate)$/.test(x.ing)&&(!x.form||x.form===y.form)&&x.kid===y.kid)return{band:2,why:'تركيبة مشابهة للغرض نفسه — قارن المكونات والجرعة',warn:1};
      if(x.form&&y.form&&x.form!==y.form)return{band:1,why:'المادة الفعالة نفسها لكن الشكل مختلف: '+(FORM_AR[y.form]||''),warn:1};
      if(!x.form!==!y.form)return{band:1,why:'المادة الفعالة نفسها لكن الشكل غير واضح من اسم الصنف',warn:1};
      if(x.kid!==y.kid&&(x.form==='liquid'||x.form==='supp'||y.kid))return{band:1,why:'المادة نفسها لكن الفئة العمرية مختلفة',warn:1};
      if(x.rel!==y.rel)return{band:1,why:'المادة نفسها لكن سرعة الإطلاق مختلفة',warn:1};
      if(x.str&&y.str&&x.str!==y.str)return{band:2,why:'المادة الفعالة نفسها بتركيز مختلف ('+y.str+')',warn:1};
      return{band:3,why:'المادة الفعالة والشكل'+(x.str&&y.str?' والتركيز':'')+' نفسها'+(x.str&&y.str?'':' — راجع التركيز')};
    }
    return null;
  }
  if(y.med||x.type!==y.type||x.generic)return null;
  if(x.kid!==y.kid)return null;
  if((x.men&&y.women)||(x.women&&y.men))return null;
  let s=0;const why=[];
  if(x.spf||y.spf){if(!x.spf||!y.spf){if(/واقي شمس/.test(x.type))s-=1;}else if(Math.abs(x.spf-y.spf)<=10){s+=1;why.push('حماية SPF متقاربة')}else{s-=2;why.push('حماية SPF مختلفة')}}
  const ci=x.con.filter(c=>y.con.includes(c)),ai=x.act.filter(c=>y.act.includes(c));
  if(ci.length){s+=ci.length===x.con.length?2:1;why.push('للغرض نفسه: '+ci.map(conAr).join('، '))}else if(x.con.length&&y.con.length)s-=1.5;
  if(ai.length){s+=2;why.push('يحتوي '+ai.join('، '))}else if(x.act.length&&y.act.length)s-=.5;
  if(x.form&&x.form===y.form)s+=.5;
  const plain=!x.con.length&&!x.act.length&&!x.spf;
  const band=plain?(s>=0&&!y.con.length&&!y.act.length?2:1):s>=2?3:s>=1?2:1;
  return{band,s,why:why.join(' · ')||('النوع نفسه: '+x.type)};
}
const BAND={3:'تطابق قوي',2:'تطابق جيد',1:'يحتاج مراجعة'};
function alternatives(a,all,limit=60){
  const out=[];
  for(const b of all){if(b===a||b.c===a.c)continue;const m=match(a,b);if(m)out.push({r:b,...m})}
  out.sort((p,q)=>q.band-p.band||q.r.t-p.r.t||(q.s||0)-(p.s||0)||(p.r.n<q.r.n?-1:1));
  const seen={},res=[];const cap=a.x.med?99:3; // لا تغرق القائمة بدرجات لون البراند نفسه
  for(const o of out){const k=o.r.b+o.band;seen[k]=(seen[k]||0)+1;if(seen[k]>cap)continue;res.push(o);if(res.length>=limit)break}
  return res;
}
function sameClass(a,all,limit=8){if(!a.x.med||!a.x.ing)return[];const cls=ING[a.x.ing].cls;if(cls==='gen')return[];
  const seen=new Set([a.x.ing]);return all.filter(b=>b.x.med&&b.x.ing&&b.x.ing!==a.x.ing&&ING[b.x.ing].cls===cls&&b.x.type===a.x.type&&ING[b.x.ing].rx===ING[a.x.ing].rx&&(!a.x.form||b.x.form===a.x.form)&&a.x.kid===b.x.kid).sort((p,q)=>q.t-p.t).filter(b=>!seen.has(b.x.ing)&&seen.add(b.x.ing)).slice(0,limit)}
/* ما يُستخدم معه */
const PAIR={'معجون أسنان':['فرشاة أسنان','غسول فم','خيط أسنان'],'فرشاة أسنان':['معجون أسنان','غسول فم','خيط أسنان'],'غسول فم':['معجون أسنان','خيط أسنان'],'شامبو':['بلسم شعر','ماسك شعر','سيروم شعر'],'بلسم شعر':['شامبو','ماسك شعر','زيت شعر'],'ماسك شعر':['شامبو','سيروم شعر'],'صبغة شعر':['شامبو','ماسك شعر'],'علاج تساقط الشعر':['شامبو','بيوتين'],'علاج قشرة الرأس':['بلسم شعر','سيروم شعر'],'غسول وجه':['تونر','سيروم','مرطب وجه'],'سيروم':['غسول وجه','مرطب وجه','واقي شمس'],'مرطب وجه':['غسول وجه','سيروم','واقي شمس'],'واقي شمس':['غسول وجه','مرطب وجه','مزيل مكياج'],'تونر':['غسول وجه','سيروم','مرطب وجه'],'علاج حب الشباب والبشرة الدهنية':['غسول وجه','واقي شمس','مرطب وجه'],'كريم تفتيح وتوحيد اللون':['واقي شمس','غسول وجه'],'مقشر ومنتجات التقشير':['مرطب وجه','واقي شمس'],'كريم أساس':['برايمر','بودرة تثبيت','مثبت مكياج','مزيل مكياج'],'خافي عيوب':['كريم أساس','بودرة تثبيت'],'أحمر شفاه':['محدد شفاه','مرطب شفاه','مزيل مكياج'],'محدد شفاه':['أحمر شفاه','ملمع شفاه'],'ملمع شفاه':['محدد شفاه','مرطب شفاه'],'ماسكارا':['محدد عيون','مزيل مكياج'],'محدد عيون':['ماسكارا','ظلال عيون','مزيل مكياج'],'ظلال عيون':['برايمر','ماسكارا'],'طلاء أظافر':['مقوي ومعالج الأظافر','مزيل طلاء الأظافر'],'عدسات لاصقة تجميلية':['قطرة ومرطبات العين'],'حفاضات أطفال':['مناديل مبللة','عناية ببشرة الطفل'],'مضاد حيوي (بوصفة طبية)':['بروبيوتيك وصحة الأمعاء'],'مسكن ومضاد التهاب (NSAID)':['مسكن موضعي للعضلات والمفاصل'],'مسكن موضعي للعضلات والمفاصل':['مكمل صحة المفاصل','مغنيسيوم'],'حديد':['فيتامين سي'],'كالسيوم':['فيتامين د'],'فيتامين د':['كالسيوم','مغنيسيوم'],'كولاجين':['فيتامين سي','بيوتين'],'أدوية السكري':['مستلزمات مرضى السكري','العناية بالقدمين'],'واقي ذكري':['مزلق مائي'],'مزيل عرق':['غسول جسم'],'غسول جسم':['مرطب جسم','مزيل عرق'],'أدوية خفض الكوليسترول':['أوميغا 3'],'مضاد هيستامين للحساسية':['بخاخ ومحلول أنفي'],'أقراص استحلاب لالتهاب الحلق':['فيتامين سي','زنك'],'مذيب للبلغم وعلاج السعال':['أقراص استحلاب لالتهاب الحلق']};
function together(a,all){const res=[];for(const t of PAIR[a.x.type]||[]){let best=null,bs=-1;for(const b of all){if(b.x.type!==t||b.x.tester||b.x.kid!==a.x.kid||b.x.med&&b.x.ing&&ING[b.x.ing].rx)continue;if(t==='قطرة ومرطبات العين'&&!/^(hyaluronate-eye|carmellose|peg\/pg-eye)$/.test(b.x.ing))continue;if(t==='بخاخ ومحلول أنفي'&&b.x.ing!=='saline')continue;const s=b.t+(b.b===a.b?6:0)+(a.x.con&&b.x.con?a.x.con.filter(c=>b.x.con.includes(c)).length*4:0);if(s>bs){bs=s;best=b}}if(best)res.push({t,r:best})}return res}
self.Engine={classify,match,alternatives,sameClass,together,ING,BAND,FORM_AR,conAr,norm,PAIR,CONCERN,ACT};
})();
