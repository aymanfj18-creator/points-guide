/* النصوص الإنجليزية: أنواع المنتجات (بترتيب data/types.json) والمواد الفعالة وعبارات الواجهة */
(function(){
/* مجموعة: طريقة الاستعمال | التحذير */
const G={
oral:'Use twice daily as directed on the pack.|Do not swallow; supervise children.',
sun:'Apply generously 15–20 minutes before sun; reapply every 2 hours and after swimming.|External use; avoid the eyes; keep babies under 6 months out of direct sun.',
face:'Apply to clean skin, morning and/or evening as directed.|External use; patch-test first; stop if irritation persists.',
act:'Start 2–3 evenings a week, then increase as tolerated; use sunscreen by day.|May irritate and increase sun sensitivity; ask before use in pregnancy.',
hair:'Apply to the hair or scalp as directed, then rinse if it is a rinse-off product.|Avoid the eyes; stop if the scalp becomes irritated.',
dye:'Follow the pack timing exactly and wear gloves.|Do an allergy test 48 hours before every use; never use on lashes or brows.',
make:'Apply to clean, moisturised skin; remove fully before sleep.|Do not share; discard after the period-after-opening shown on the pack.',
bath:'Use on wet skin, then rinse well.|External use; avoid the eyes and broken skin.',
nail:'Apply to clean, dry nails.|Flammable products: keep away from heat; use in a ventilated place.',
supp:'Take the dose on the label, usually with food and water.|Not a substitute for a varied diet; ask first in pregnancy, chronic illness or with regular medicines.',
otc:'Follow the dose and duration in the leaflet.|Check allergies, other medicines and pregnancy; see a doctor if symptoms persist.',
rx:'Use exactly as prescribed.|Prescription medicine: do not start, stop or switch without the doctor.',
top:'Apply a thin layer to the affected area as directed.|External use; avoid eyes and broken skin unless the leaflet says otherwise.',
baby:'Use as directed for the child’s age.|Check the age on the pack; do not leave a baby unattended.',
dev:'Follow the instructions in the pack.|If a reading is abnormal, repeat it and consult a professional.',
food:'Serve as directed on the pack.|Check the ingredients for allergies and sugar content.',
int:'External intimate use as directed.|Stop if irritated; see a doctor for unusual pain, odour or discharge.',
lens:'Wash and dry hands; use fresh lens solution every time.|Do not sleep in lenses or share them; remove at once if the eye is red or painful.',
gen:'Follow the instructions on the pack.|Keep out of reach of children.'};
const TY=`Toothpaste|Cleans teeth and helps prevent decay and gum problems|oral
Sunscreen|Protects skin from UVA/UVB, sunburn and dark spots|sun
Skin care|General skin care|face
Face moisturiser|Hydrates the face and supports the skin barrier|face
Toner|Completes cleansing and prepares skin for treatment|face
Foundation|Evens out skin tone|make
Exfoliator|Removes dead cells and smooths skin|act
Brightening cream|Helps fade dark spots and even skin tone|act
Serum|Concentrated care for a specific skin concern|face
Body moisturiser|Hydrates and softens body skin|face
Anti-wrinkle cream|Improves the look of lines and firmness|act
Hair styling|Holds and shapes hair|hair
Hair care|General hair care|hair
Dry shampoo|Absorbs scalp oil between washes|hair
Shampoo|Cleans hair and scalp|hair
Hair mask|Deep conditioning for dry or damaged hair|hair
Iron|Helps prevent and correct iron deficiency|supp
Highlighter|Adds glow to the high points of the face|make
Melatonin for sleep|Helps with falling asleep and jet lag|supp
Food supplement|Nutritional support|supp
Biotin|Supports hair, skin and nails when biotin is low|supp
False lashes|Adds length and volume to lashes|make
Hair brush and comb|Detangles and styles hair|gen
Pain and fever relief (paracetamol)|Relieves mild to moderate pain and fever|otc
Hair serum|Smooths and protects hair lengths|hair
Make-up remover|Removes make-up and sunscreen|face
Hair colour|Colours hair and covers grey|dye
Eye drops and lubricants|Relieves dry or irritated eyes|otc
Asthma and respiratory medicines|Treatment and control of breathing problems|rx
Lip liner|Defines lips and holds lipstick in place|make
Cosmetics|Make-up product|make
Make-up brushes|Applies and blends make-up|gen
Brow products|Shapes and fills brows|make
Setting powder|Sets make-up and reduces shine|make
Lipstick|Lip colour|make
Joint health supplement|Supports joints and cartilage|supp
Zinc|Supports immunity and skin when zinc is low|supp
Pregnancy and breastfeeding supplement|Supplies folic acid and key nutrients|supp
Toothbrush|Removes plaque from teeth|oral
Mouthwash|Supports gum health and fresh breath|oral
Acne and oily skin care|Helps clear and prevent spots|act
Tanning product|Gives skin a tanned look|face
Eye cream|Care for the skin around the eyes|face
Hair oil|Nourishes lengths and reduces frizz|hair
Conditioner|Softens and detangles after shampoo|hair
Blush|Adds colour to the cheeks|make
Lip care|General lip care|face
Lip balm|Protects and moisturises dry lips|face
Lip gloss|Adds shine to lips|make
Eyeshadow|Eye colour|make
Mascara|Lengthens and thickens lashes|make
Concealer|Covers dark circles and marks|make
Perfume|Fragrance|gen
Eyeliner|Defines the eyes|make
Setting spray|Makes make-up last longer|make
Nail polish|Nail colour|nail
Nail strengthener|Strengthens weak or brittle nails|nail
Face wash|Cleans the face|bath
Feminine hygiene|Protection during periods|int
Face mask|Intensive short-contact skin care|face
Body wash|Cleans the body|bath
Soap|Cleans the skin|bath
Shaving products|Easier shaving with less irritation|gen
Deodorant|Reduces sweat and odour|bath
Dandruff treatment|Controls flakes and scalp itch|hair
Body mist|Light body fragrance|gen
Digestive enzyme supplement|Supports digestion|supp
Skin repair ointment|Moisturises and helps skin repair|top
Foot care|Softens and cares for feet|top
Baby skin care|Protects and soothes baby skin|baby
Vitamin D|Prevents and corrects vitamin D deficiency|supp
Calcium|Supports bones and teeth|supp
Vitamin C|Supports immunity and iron absorption|supp
Children’s supplement|Nutritional support for children|supp
Multivitamin|Covers daily vitamin and mineral needs|supp
Primer|Smooths skin and helps make-up last|make
Omega 3|Supports heart health and triglycerides|supp
Liver health supplement|Supports liver function|supp
Weight-loss supplement|Supports a diet and exercise plan|supp
Pregnancy test|Detects pregnancy from urine|dev
Rehydration solution|Replaces fluids and salts|otc
Antiseptic, burn and wound care|Cleans and protects minor burns and wounds|top
Hair loss treatment|Helps reduce hair loss|hair
General product|General use|gen
Personal care|Daily personal care|gen
Teeth whitening|Reduces surface stains on teeth|oral
Dental floss|Cleans between the teeth|oral
Diabetic supplies|Supports diabetes monitoring and care|dev
Hair removal|Removes unwanted hair|bath
Health care supplies|General health care use|gen
Pain and inflammation relief (NSAID)|Relieves pain and inflammation|otc
Antibiotic (prescription)|Treats bacterial infection|rx
Collagen|Supports skin elasticity|supp
Urinary health supplement|Supports urinary tract health|supp
Snacks|Light food|food
Probiotic and gut health|Supports gut flora balance|supp
Dizziness and nausea medicines|Relieves nausea, vomiting or vertigo|otc
Topical muscle and joint relief|Relieves local muscle and joint pain|top
Stretch mark and scar care|Improves the look of scars and marks|top
Hand cream|Moisturises dry hands|face
Mother and baby supplies|Everyday mother and baby needs|baby
Wet wipes|Quick cleaning of the skin|gen
B vitamins for nerves|Supports nerves when B vitamins are low|supp
Heartburn and acid reflux treatment|Relieves heartburn and reflux|otc
Nasal spray and solution|Relieves nasal congestion or dryness|otc
Expectorant and cough treatment|Relieves cough and loosens phlegm|otc
Local anaesthetic|Numbs the skin or mucosa|top
Blood pressure and temperature device|Home measurement|dev
Ginseng and natural energisers|Supports energy|supp
Contour and bronzer|Adds definition and warmth|make
Magnesium|Supports muscles and nerves|supp
Accessories and jewellery|Accessories|gen
Breath freshener|Freshens breath|oral
Cosmetic contact lenses|Changes eye colour|lens
Medicine|Medicinal product|otc
Chest vapour rub|Eases the feeling of congestion|top
Protein and sports supplement|Supports muscle and recovery|supp
Condom|Contraception and protection from infection|gen
Water-based lubricant|Reduces dryness and friction|int
Contact lenses|Vision correction|lens
Intimate wash|Gentle external intimate cleansing|int
Urinary and prostate medicines|Treats urinary and prostate symptoms|rx
Heart and blood pressure medicines|Treats blood pressure and heart disease|rx
Diabetes medicines|Controls blood sugar|rx
Laxative and constipation relief|Relieves constipation|otc
Cholesterol-lowering medicines|Lowers cholesterol and fats|rx
Bath sponge and loofah|Cleans and exfoliates the body|gen
Tissues|Everyday hygiene|gen
Nail polish remover|Removes nail polish|nail
Nail tools|Trims and files nails|gen
Antifungal and skin inflammation cream|Treats fungal skin infection with inflammation|top
Infant milk|Infant nutrition|baby
Baby diapers|Keeps baby dry|baby
Baby bottles and accessories|Infant feeding|baby
Baby food|Complementary feeding|baby
Throat lozenges|Soothes mild sore throat|otc
Gum and mints|Freshens breath|food
Food and drinks|Food|food
Honey and natural products|Natural food|food
Men’s health and fertility supplement|Supports men’s health|supp
Mouth ulcer and oral medicines|Relieves mouth ulcers and pain|otc
Men’s sexual health medicines|Treats erectile dysfunction or premature ejaculation|rx
Press-on nails|Decorative nails|nail
Denture products|Cleans or fixes dentures|oral
Injectable anticoagulant|Prevents and treats clots|rx
Antihistamine for allergy|Relieves sneezing, itching and hives|otc
Cotton supplies|Cleaning and care|gen
Tongue cleaner|Cleans the tongue and freshens breath|oral
Dressings and plasters|Covers and protects wounds|gen
Medical mask|Reduces droplet spread|gen
Smoking cessation products|Helps you quit smoking|otc
Weight-loss medicines|Treats obesity|rx
Topical antiviral|Treats cold sores|top
Ear drops and care|Ear wax and ear symptoms|otc
Low-dose aspirin|Prevents clots when prescribed|rx
Antifungal|Treats fungal infection|otc
Rheumatism and gout medicines|Treats gout and rheumatism|rx
Baby wash|Gentle cleansing for babies|baby
Digestive and bloating medicines|Relieves gas and indigestion|otc
Hand sanitiser|Kills germs on hands|gen
Cramps and IBS medicines|Relieves abdominal cramps|otc
Hormones and contraceptives|Contraception and hormonal treatment|rx
Epilepsy and nerve medicines|Treats seizures and nerve pain|rx
Hot and cold packs|Relieves pain and swelling|gen
Topical corticosteroid|Treats eczema and psoriasis|top
Haemorrhoid treatment|Relieves haemorrhoid symptoms|top
Antiviral|Treats viral infection|rx
Medical support|Supports a joint or muscle|gen
Travel supplies|Travel needs|gen
Migraine medicines|Treats migraine attacks|rx
Household supplies|Home use|gen
Sedatives and antidepressants (prescription)|Treats depression and anxiety|rx
Thyroid medicines|Treats thyroid disorders|rx
Antipsychotic (prescription)|Treats psychosis|rx`.split('\n').map(l=>l.split('|'));
/* المواد الفعالة: المفتاح|الاستعمال|التنبيه — الرموز: @bp ضغط، @p ممنوع في الحمل… */
const S={'@bp':'High blood pressure','@np':'Contraindicated in pregnancy','@npe':'Contraindicated in pregnancy; monitor electrolytes','@dm':'Type 2 diabetes','@hy':'Risk of low blood sugar','@bac':'Bacterial infections, on prescription','@pen':'Contraindicated in penicillin allergy','@penc':'Caution in penicillin allergy','@ulc':'After food; avoid with stomach ulcer or kidney impairment','@bl':'Bleeding risk; do not stop without the doctor','@gl':'Glaucoma','@acne':'Acne','@dep':'Depression and anxiety','@ns':'Do not stop suddenly','@rx':'Under medical supervision','@tip':'Do not touch the bottle tip'};
const IN=`paracetamol|Mild to moderate pain and fever|Healthy adult maximum 4 g a day from all sources; caution in liver disease; do not combine with another paracetamol product
paracetamol+caffeine|Headache and moderate pain|Contains caffeine: avoid near bedtime, with insomnia or palpitations; do not combine with another paracetamol product
paracetamol-cold|Cold, flu and sinus symptoms|The decongestant may raise blood pressure; ask a doctor with hypertension, heart disease, glaucoma or prostate problems
paracetamol+codeine|Pain not relieved by simple painkillers|Codeine: dependence and drowsiness; not under 12 years; avoid when breastfeeding
ibuprofen|Pain, inflammation, fever and period pain|After food; avoid with stomach ulcer, kidney impairment, anticoagulants and late pregnancy
diclofenac|Joint and muscle pain and inflammation|After food; contraindicated in ischaemic heart disease, active ulcer and late pregnancy
diclofenac+omeprazole|Arthritis in people at risk of stomach ulcer|Same heart and kidney warnings as other NSAIDs
mefenamic|Period pain and acute pain|After food and short term; avoid with ulcer or kidney impairment
ketoprofen|Arthritis and pain|@ulc
naproxen|Arthritis and period pain|@ulc
celecoxib|Arthritis|Contraindicated in sulfa allergy and ischaemic heart disease
etoricoxib|Arthritis and acute gout|Avoid with uncontrolled blood pressure and heart disease
meloxicam|Arthritis|Avoid with stomach ulcer or kidney impairment
loxoprofen|Pain and inflammation|@ulc
lornoxicam|Acute pain and arthritis|Avoid with stomach ulcer or kidney impairment
aspirin|Clot prevention (low dose) as prescribed|Bleeding risk; not under 16 years; do not stop without the doctor
desloratadine|Allergic rhinitis and hives, usually non-drowsy|Adjust the dose in severe kidney impairment
loratadine|Allergic rhinitis and hives, usually non-drowsy|Caution in severe liver impairment
loratadine+pse|Allergic rhinitis with congestion|Contains pseudoephedrine: avoid with hypertension, heart disease or glaucoma
cetirizine|Allergic rhinitis, hives and itching|May cause drowsiness; adjust the dose in kidney impairment
levocetirizine|Allergic rhinitis and hives|May cause drowsiness; adjust the dose in kidney impairment
fexofenadine|Allergic rhinitis and hives, non-drowsy|Do not take with fruit juice
bilastine|Allergic rhinitis and hives|On an empty stomach and away from juice
chlorphenamine|Allergy and runny nose|Causes drowsiness: no driving; caution with prostate problems and glaucoma
dimetindene|Itching and allergy|May cause drowsiness
diphenhydramine|Allergy and allergic cough|Marked drowsiness; not for infants
montelukast|Prevention of asthma and allergic rhinitis|Watch for mood and sleep changes; not for acute attacks
esomeprazole|Heartburn, reflux and stomach ulcer|Half an hour before food; see a doctor if needed beyond two weeks
omeprazole|Heartburn, reflux and stomach ulcer|Half an hour before food; interacts with clopidogrel
omeprazole+bicarb|Fast-acting relief of heartburn and reflux|High sodium: caution with hypertension and heart failure
pantoprazole|Heartburn and reflux|Before food; see a doctor for long-term use
lansoprazole|Heartburn and reflux|Half an hour before food
famotidine|Heartburn|Adjust the dose in kidney impairment
alginate|Heartburn and reflux after meals|Contains sodium; separate from other medicines by 2 hours
antacid|Occasional heartburn|Separate from antibiotics and iron by 2 hours
domperidone|Nausea and vomiting|Heart-rhythm risk; use for the shortest time
metoclopramide|Nausea and vomiting|Maximum 5 days; may cause involuntary movements, especially in the young
dimenhydrinate|Motion sickness and nausea|Causes drowsiness: no driving
betahistine|Vertigo and Ménière’s disease|Caution with asthma and stomach ulcer
meclizine|Nausea and vertigo|May cause drowsiness
hyoscine|Abdominal colic and cramps|Avoid with glaucoma and urinary retention
mebeverine|Irritable bowel syndrome|20 minutes before food
pinaverium|Irritable bowel syndrome|With a full glass of water during a meal; do not lie down afterwards
mesalazine|Ulcerative colitis|Monitor kidney function; not for irritable bowel
lactulose|Constipation|Takes 2–3 days; avoid with bowel obstruction
bisacodyl|Short-term constipation|No longer than a week; not with milk or antacids
macrogol|Chronic constipation|Dissolve in water; contraindicated in bowel obstruction
senna|Occasional constipation|Short term; ask first in pregnancy
docusate+senna|Constipation|Short term
castor oil|Occasional constipation|@np
na phosphate|Constipation and bowel preparation|Avoid with kidney or heart failure
loperamide|Acute diarrhoea in adults|Not with blood in stool or fever, nor under 12 years
nifuroxazide|Bacterial diarrhoea|Replace fluids; see a doctor after 3 days
bacillus clausii|Gut flora imbalance and alongside antibiotics|Separate from the antibiotic by 2 hours
probiotic|Gut flora imbalance and alongside antibiotics|Separate from the antibiotic by 2 hours
simethicone|Gas and bloating|See a doctor if symptoms persist
ors|Fluid and salt replacement in diarrhoea and vomiting|Prepare with exactly the stated volume of water
amlodipine|High blood pressure and angina|May cause ankle swelling; do not stop without the doctor
nifedipine|High blood pressure and angina|Do not break extended-release tablets
valsartan|High blood pressure and heart failure|Contraindicated in pregnancy; monitor potassium
valsartan+hct|@bp|@npe
amlodipine+valsartan|@bp|@np
amlodipine+valsartan+hct|@bp|@npe
candesartan|High blood pressure and heart failure|@np
candesartan+hct|@bp|@npe
irbesartan|High blood pressure and diabetic kidney disease|@np
irbesartan+hct|@bp|@np
losartan|@bp|@np
losartan+hct|@bp|@npe
telmisartan|@bp|@np
telmisartan+hct|@bp|@np
olmesartan|@bp|@np
olmesartan+hct|@bp|@np
olmesartan+amlodipine|@bp|@np
perindopril|High blood pressure and heart failure|Contraindicated in pregnancy; may cause a dry cough
perindopril+amlodipine|@bp|@np
perindopril+indapamide|@bp|@np
indapamide|@bp|In the morning; monitor electrolytes
hydrochlorothiazide|High blood pressure and fluid retention|Monitor electrolytes
bisoprolol|High blood pressure, angina and heart failure|Do not stop suddenly; caution with asthma
propranolol|Blood pressure, tremor and migraine prevention|Contraindicated in asthma; do not stop suddenly
spironolactone|Fluid retention and heart failure|Risk of high potassium
furosemide|Fluid retention|Monitor electrolytes and kidney function
diltiazem|Angina and high blood pressure|Not with beta-blockers without the doctor
clopidogrel|Clot prevention|@bl
apixaban|Prevention and treatment of clots|Bleeding risk; do not miss doses
rivaroxaban|Prevention and treatment of clots|Bleeding risk; take 15 and 20 mg with food
ticagrelor|Acute coronary syndrome|Bleeding risk and breathlessness
enoxaparin|Prevention and treatment of clots by injection|Bleeding risk; adjust the dose in kidney impairment
trimetazidine|Angina|Contraindicated in Parkinson’s disease
pentoxifylline|Poor peripheral circulation|Bleeding risk
isosorbide|Angina prevention|Never with sildenafil, tadalafil or vardenafil
doxazosin|Blood pressure and enlarged prostate|Dizziness on standing, especially the first dose
atorvastatin|High cholesterol|Report muscle pain; contraindicated in pregnancy
rosuvastatin|High cholesterol|Report muscle pain; contraindicated in pregnancy
simvastatin|High cholesterol|In the evening; not with clarithromycin or in pregnancy
ezetimibe|High cholesterol|Often used with a statin
fenofibrate|High triglycerides|Avoid with gallbladder or kidney disease
gemfibrozil|High triglycerides|Not with statins
metformin|@dm|With food; stop for contrast scans and severe kidney impairment
glimepiride|@dm|@hy
gliclazide|@dm|@hy
glibenclamide|@dm|Risk of low blood sugar, especially in older people
glibenclamide+metformin|@dm|@hy
repaglinide|@dm|Before meals; skip the dose if you skip the meal
pioglitazone|@dm|Contraindicated in heart failure
sitagliptin|@dm|See a doctor for severe abdominal pain
sitagliptin+metformin|@dm|With food; caution in kidney impairment
vildagliptin|@dm|Monitor liver enzymes
vildagliptin+metformin|@dm|With food; monitor liver and kidneys
linagliptin|@dm|See a doctor for severe abdominal pain
empagliflozin|Type 2 diabetes and heart failure|Genital infections and dehydration; stop before surgery
dapagliflozin|Type 2 diabetes and heart failure|Genital infections and dehydration; stop before surgery
dapagliflozin+metformin|@dm|Dehydration and genital infections
semaglutide-dm|@dm|Nausea; contraindicated with a history of medullary thyroid cancer
semaglutide-wt|Obesity and overweight|Nausea; do not swap with Ozempic without the doctor because doses differ
liraglutide-dm|@dm|Nausea; daily injection
liraglutide-wt|Obesity and overweight|Nausea; daily injection
tirzepatide|Type 2 diabetes and weight loss|Nausea; makes the contraceptive pill less effective when starting
orlistat|Weight loss with a diet|With fatty meals; take a multivitamin at bedtime
insulin glargine|Long-acting insulin|Do not switch pen types without the doctor; risk of low blood sugar
insulin detemir|Long-acting insulin|@hy
insulin degludec|Long-acting insulin|@hy
insulin degludec+aspart|Mixed insulin|@hy
insulin aspart|Rapid-acting insulin|Immediately before food; risk of low blood sugar
insulin aspart mix|Mixed insulin|Immediately before food
insulin regular|Short-acting insulin|Half an hour before food
insulin nph|Intermediate-acting insulin|Mix gently before injecting
insulin mix 30|Mixed insulin|Half an hour before food
amoxicillin+clavulanate|@bac|Contraindicated in penicillin allergy; complete the course
amoxicillin|@bac|@pen
cefuroxime|@bac|After food; caution in penicillin allergy
cefalexin|@bac|@penc
cefixime|@bac|@penc
cefdinir|@bac|Separate from iron by 2 hours; caution in penicillin allergy
ciprofloxacin|@bac|Tendon risk; separate from iron and calcium
levofloxacin|@bac|Tendon and heart-rhythm risk
azithromycin|@bac|Caution with heart-rhythm disorders
clarithromycin|Bacterial infections and H. pylori|Many interactions, especially with statins
doxycycline|Bacterial infections and acne|Not in pregnancy or under 8 years; sun sensitivity
metronidazole|Anaerobic and parasitic infections|No alcohol during treatment
cotrimoxazole|Bacterial infections|Contraindicated in sulfa allergy
clindamycin|@bac|Stop if severe diarrhoea occurs
clindamycin-topical|Inflammatory acne|External use; best combined with benzoyl peroxide
nitrofurantoin|Bacterial bladder infection|With food; contraindicated in kidney impairment
fusidic acid|Bacterial skin infections|No longer than 7–10 days
fusidic+hydrocortisone|Infected eczema|Short term; caution on the face and in children
fusidic+betamethasone|Infected eczema|Strong steroid: not on the face
fluconazole|Fungal and vaginal thrush infections|Drug interactions; avoid in pregnancy
terbinafine|Fungal skin and nail infections|Tablets need liver monitoring
clotrimazole|Skin and vaginal fungal infections|Complete the course even after improvement
miconazole|Skin, oral and vaginal fungal infections|Interacts with warfarin, even as oral gel
miconazole+hydrocortisone|Inflamed fungal skin infection|No longer than 7 days without a doctor
nystatin|Oral thrush|Hold in the mouth before swallowing
ketoconazole|Dandruff and fungal skin infection|External use; leave the shampoo on for 3–5 minutes
aciclovir|Cold sores and shingles|Start at the first signs; tablets need a prescription
oseltamivir|Influenza|Start within 48 hours
sildenafil|Erectile dysfunction|Never with nitrates; caution in heart disease
tadalafil|Erectile dysfunction|Never with nitrates; lasts up to 36 hours
vardenafil|Erectile dysfunction|Never with nitrates
dapoxetine|Premature ejaculation|Not for erectile dysfunction; not with antidepressants
tamsulosin|Enlarged prostate|Dizziness; tell the eye surgeon before cataract surgery
alfuzosin|Enlarged prostate|After food; dizziness
dutasteride|Enlarged prostate|Pregnant women must not handle it
finasteride|Enlarged prostate|Pregnant women must not handle broken tablets
solifenacin|Overactive bladder|Dry mouth and constipation; contraindicated in urinary retention
mirabegron|Overactive bladder|Monitor blood pressure
k-na citrate|Uric acid stones|Monitor urine pH and potassium
allopurinol|Gout prevention|Stop at once if a rash appears
febuxostat|Gout prevention|Caution in heart disease
salbutamol|Rescue relief of asthma and breathlessness|Frequent need means asthma is not controlled
fluticasone-inh|Asthma prevention|Rinse the mouth after use; not for rescue
fluticasone+salmeterol|Asthma and COPD control|Rinse the mouth; not for rescue
budesonide+formoterol|Asthma and COPD control|Rinse the mouth after use
fluticasone+vilanterol|Asthma control|Once daily; rinse the mouth
budesonide-neb|Asthma prevention|Rinse the mouth and wash the face
tiotropium|Chronic obstructive pulmonary disease|Dry mouth; capsule is inhaled, not swallowed
xylometazoline|Nasal congestion|No longer than 5–7 days, to avoid rebound congestion
mometasone-nasal|Allergic rhinitis|Takes several days for full effect
fluticasone-nasal|Allergic rhinitis|Takes several days for full effect
budesonide-nasal|Allergic rhinitis|Takes several days for full effect
saline|Nasal rinsing and moisturising|Safe for repeated use
ambroxol|Productive cough|Over 2 years; drink enough water
carbocisteine|Productive cough|Avoid with stomach ulcer and under 2 years
acetylcysteine|Loosens phlegm|Caution with asthma
guaifenesin|Productive cough|Drink enough water
ivy leaf|Productive cough|May upset the stomach
dextromethorphan|Dry cough|Not with antidepressants; not for a productive cough
amylmetacresol|Mild sore throat|Over 6 years
adapalene|@acne|At night; sunscreen by day; avoid in pregnancy
adapalene+bpo|@acne|Bleaches fabric; avoid in pregnancy
trifarotene|Facial and truncal acne|Sunscreen; avoid in pregnancy
benzoyl peroxide|@acne|Bleaches fabric; dryness and irritation
azelaic acid|Acne, dark spots and rosacea|Mild stinging at first
tretinoin|@acne|Contraindicated in pregnancy; at night with daytime sunscreen
betamethasone|Eczema and psoriasis|Strong steroid: not on the face or long term
clobetasol|Psoriasis and severe eczema|Strongest steroid class: no longer than 2 weeks
mometasone-topical|Eczema and psoriasis|Once daily for a limited time
mometasone+salicylic|Scaly psoriasis|Limited areas only
hydrocortisone butyrate|Eczema|Limited time
calcipotriol+betamethasone|Psoriasis|No longer than 4 weeks; not on the face
betamethasone+salicylic|Scaly psoriasis|Limited areas only
prednisolone|Inflammation and severe allergy, on prescription|In the morning after food; do not stop suddenly after long use
tacrolimus|Atopic eczema|Temporary burning; avoid sun
pimecrolimus|Mild facial eczema|Temporary burning; avoid sun
dexpanthenol|Skin moisturising and repair; nappy rash|External use
paraffin|Protects and moisturises dry skin|Flammable on fabric
urea|Dry, cracked skin|Stings on cracked skin
zinc oxide|Nappy rash|Thin layer on dry skin
titanium|Nappy rash|Thin layer on dry skin
silver sulfadiazine|Burns|Not in sulfa allergy, late pregnancy or newborns
povidone iodine|Wound disinfection|Avoid in thyroid disease and infants
beta-sitosterol|Superficial burns and wounds|Deep burns need a doctor
lidocaine+prilocaine|Surface skin numbing before procedures|Small area; caution in infants
minoxidil|Hereditary hair loss|Temporary shedding in the first weeks; 5% mostly for men; avoid in pregnancy
hyaluronate-eye|Dry eyes|Remove contact lenses if it contains a preservative
carmellose|Dry eyes|@tip
peg/pg-eye|Dry eyes|@tip
latanoprost|@gl|In the evening; may change iris colour
latanoprost+timolol|@gl|Contraindicated in asthma
bimatoprost|@gl|In the evening; redness
brimonidine|@gl|Drowsiness; not for infants
brimonidine-low|Temporary eye redness|Not for glaucoma
brimonidine+timolol|@gl|Contraindicated in asthma
tobramycin|Bacterial eye infection|Prescription; no contact lenses during treatment
tobramycin+dexa|Eye inflammation with infection risk|Steroid: only under an eye doctor
neo+poly+dexa|Eye inflammation with infection risk|Steroid: only under an eye doctor
olopatadine|Eye allergy|Remove contact lenses before the drops
levocabastine|Eye allergy|Remove contact lenses
prednisolone-eye|Eye inflammation|Steroid: monitor eye pressure
ciclosporin-eye|Chronic dry eye|Takes weeks to work
ofloxacin-eye|Bacterial eye infection|Prescription only
moxifloxacin-eye|Bacterial eye infection|Prescription only
escitalopram|@dep|@ns
fluoxetine|Depression and OCD|In the morning; do not stop without the doctor
paroxetine|@dep|Do not stop suddenly; avoid in pregnancy
sertraline|@dep|@ns
fluvoxamine|OCD and depression|Many drug interactions
venlafaxine|@dep|Monitor blood pressure; do not stop suddenly
vortioxetine|Depression|Nausea
mirtazapine|Depression|Drowsiness and weight gain
quetiapine|Psychosis and bipolar disorder|Drowsiness; monitor blood sugar and weight
olanzapine|Psychosis and bipolar disorder|Weight and blood sugar gain
risperidone|Psychosis|@rx
sulpiride|Psychosis and somatic anxiety|Raised prolactin
amisulpride|Psychosis|Monitor heart rhythm
levetiracetam|Epilepsy|Do not stop or switch without the doctor
lamotrigine|Epilepsy and bipolar disorder|Stop at once if a rash appears
valproate|Epilepsy|@np
carbamazepine|Epilepsy and trigeminal neuralgia|Many interactions; rash
lacosamide|Epilepsy|Monitor heart rhythm
baclofen|Neurological muscle spasm|@ns
tizanidine|Muscle spasm|Drowsiness; not with ciprofloxacin
chlorzoxazone+paracetamol|Painful muscle spasm|Drowsiness; do not combine with another paracetamol product
memantine|Alzheimer’s disease|Adjust the dose in kidney impairment
sumatriptan|Migraine attack|Contraindicated in heart disease; no more than 10 days a month
eletriptan|Migraine attack|Contraindicated in heart disease
levothyroxine|Underactive thyroid|On an empty stomach in the morning; do not switch brand without blood tests
carbimazole|Overactive thyroid|Seek care at once for sore throat and fever
ee+desogestrel|Contraception|Not for smokers over 35 or with a history of clots
desogestrel|Contraception while breastfeeding|Same time every day
levonorgestrel-ec|Emergency contraception|Within 72 hours; not a regular method
ee+drospirenone|Contraception|Clot risk; caution with high potassium
norethisterone|Menstrual disorders|Not a contraceptive at this dose
dydrogesterone|Menstrual disorders and pregnancy support|@rx
progesterone|Pregnancy support|@rx
clomifene|Ovulation induction|@rx
cabergoline|High prolactin|Dizziness when starting
varenicline|Smoking cessation|Nausea and mood changes
nicotine|Smoking cessation|Do not smoke with the patch on
thioctic acid|Diabetic neuropathy|On an empty stomach; may lower blood sugar
diosmin|Haemorrhoids and weak veins|See a doctor if bleeding persists
mebendazole|Intestinal worms|Avoid in pregnancy; treat the household`;
const ING_EN={};for(const l of IN.split('\n')){const[k,u,w]=l.split('|');ING_EN[k]={use:S[u]||u,warn:S[w]||w}}
self.EN={TY,G,ING:ING_EN,UI:{}};
})();
/* عبارات الواجهة */
EN.UI={
"المكمّلات": "Supplements",
"بحث": "Search",
"النقاط": "Points",
"المساعد": "Assist",
"فرعي": "Branch",
"التدقيق": "Review",
"التحديث": "Update",
"مساحة الجهاز لا تكفي": "Not enough storage on this device",
"التحديث غير موجود": "Update not found",
"جزء ناقص من التحديث": "Part of the update is missing",
"الاتصال بطيء، نعيد المحاولة…": "Slow connection, retrying…",
"تدقيق الاستخدامات والبدائل…": "Checking uses and alternatives…",
"جارٍ التحميل…": "Loading…",
"جارٍ تجهيز دليل النقاط": "Preparing the points guide",
"تحميل الأصناف…": "Loading products…",
"نقطة": "pts",
"خرج": "Left",
"خارج القائمة": "Not listed",
"ابحث عن المنتج، واعرف نقاطه وبديله الصحيح": "Find a product, its points and the right alternative",
"الاسم أو الكود أو الباركود أو الاستخدام": "Name, code, barcode or use",
"باركود": "Barcode",
"صداع": "Headache",
"حساسية": "Allergy",
"حموضة": "Heartburn",
"سعال": "Cough",
"حب الشباب": "Acne",
"تساقط الشعر": "Hair loss",
"الأعلى نقاطاً في كل براند": "Top points in each brand",
"أول 60 نتيجة": "First 60 results",
"نتيجة": "results",
"لا توجد نتيجة لـ «": "No results for “",
"». جرّب كلمة أقصر، أو كود الصنف.": "”. Try a shorter word or the item code.",
"الأصناف والبراندات بالنقاط": "Products and brands by points",
"كل الفئات": "All categories",
"البراند": "Brand",
"عرض": "Show",
"كل ما له نقاط": "Everything with points",
"Star List فقط": "Star List only",
"أصناف المسابقات فقط": "Contest items only",
"الأصناف التي خرجت": "Items that left the list",
"كل البراندات": "All brands",
"— حتى": "— up to",
"نقطة،": "pts,",
"صنف": "items",
"عرض المزيد": "Show more",
"اختر فرعك": "Choose your branch",
"الفرع": "Branch",
"اختر الفرع": "Choose a branch",
"بعد الاختيار تظهر أهداف Star List والمسابقات والبريميوم للفرع، ويُحفظ الاختيار على هذا الجهاز.": "After you choose, the branch’s Star List, contest and premium targets appear. The choice is saved on this device.",
"هدف Star List (ريال)": "Star List target (SAR)",
"الحافز (ريال)": "Incentive (SAR)",
"مدير المنطقة": "Area manager",
"أهداف المسابقات": "Contest targets",
"المسابقة": "Contest",
"الهدف": "Target",
"النسبة": "Rate",
"تنتهي": "Ends",
"قطعة": "pcs",
"ريال": "SAR",
"لا توجد أهداف مسابقات لهذا الفرع.": "No contest targets for this branch.",
"أهداف البريميوم": "Premium targets",
"الصنف": "Product",
"مسابقة Inner Beauty": "Inner Beauty contest",
"عند تحقيق": "On reaching",
"هذا الكود غير موجود في الدليل.": "This code is not in the guide.",
"العودة للبحث": "Back to search",
"→ البحث": "Back to search",
"كود": "Code",
"النقاط الأساسية": "Basic points",
"نقاط إضافية": "Extra points",
"نعم": "Yes",
"لا": "No",
"خرج من برنامج النقاط": "Left the points programme",
"حسب ورقة Item Out. اعرض أحد البدائل أدناه.": "according to the Item Out sheet. Offer one of the alternatives below.",
"غير موجود في «": "Not found in “",
"، لذلك لا تُحتسب له نقاط": ", so it earns no points",
". النسخة القديمة كانت تعرض": ". The old version showed",
"نقطة، وهي غير مؤكدة": "pts, which is unconfirmed",
"هدف": "Target for",
"حتى": "until",
"بريميوم لهذا الصنف —": "Premium for this product —",
"تدقيق واقتراح بالذكاء الاصطناعي": "AI review and suggestions",
"تأكد عبر ChatGPT ↗": "Check with ChatGPT ↗",
"تعديل يدوي": "Edit manually",
"صور المنتج": "Product images",
"صور المنتج في Google": "Product images on Google",
"البدائل": "Alternatives",
"لنتيجة أفضل وأسرع": "For a better, faster result",
"لا تغيّر الجرعة الموصوفة لتسريع النتيجة.": "Do not change the prescribed dose to speed up the result.",
"دواء بوصفة: تبديل الاسم التجاري أو التركيز يكون وفق الوصفة وبموافقة الطبيب.": "Prescription medicine: changing brand or strength must follow the prescription and the doctor’s approval.",
"المادة الفعالة غير مؤكدة لهذا الدواء، فلا أعرض بديلاً حتى لا يكون خاطئاً. اضغط «تدقيق واقتراح بالذكاء الاصطناعي».": "The active ingredient of this medicine is not confirmed, so no alternative is shown in case it is wrong. Use “AI review and suggestions”.",
"الأصناف ذات النقاط فقط": "Only products with points",
"نوع هذا المنتج عام في الملف، فلا يمكن تأكيد بديل له آلياً. استعمل التدقيق بالذكاء الاصطناعي.": "This product’s type is too general in the file to confirm an alternative automatically. Use the AI review.",
"لا يوجد في الدليل صنف مطابق في الاستخدام.": "No product in the guide matches this use.",
"بدائل استُبعدت بعد التدقيق": "Alternatives rejected after review",
"من الفئة العلاجية نفسها": "From the same therapeutic class",
"مواد فعالة مختلفة": "Different active ingredients",
". ليست بديلاً يصرفه الصيدلي دون الطبيب": ". Not a substitute a pharmacist can dispense without the doctor",
". تحقق من مناسبتها للمريض": ". Check that they suit the patient",
"الاستخدام": "Use",
"بوصفة طبية": "Prescription only",
"طريقة الاستخدام": "How to use",
"راجع النشرة الداخلية.": "See the leaflet.",
"التحذيرات": "Warnings",
"راجعه": "Reviewed by",
"الذكاء الاصطناعي واعتمده الفريق": "AI and approved by the team",
"الفريق يدوياً": "the team manually",
"في": "on",
"مبني على المادة الفعالة للصنف.": "Based on the product’s active ingredient.",
"نص عام لنوع المنتج، لم يُراجع لهذا الصنف تحديداً.": "General text for this product type, not reviewed for this exact product.",
"لا يوجد بديل مطابق له نقاط حالياً. ألغِ الخيار أعلاه لعرض بقية البدائل.": "No matching alternative has points now. Clear the option above to see the rest.",
"لا تكتب اسم مريض أو بياناته.": "Do not enter patient names or details.",
"مسودة الذكاء الاصطناعي، راجعها قبل الاعتماد": "AI draft: review before approving",
"المصادر:": "Sources:",
"اعتماد وحفظ": "Approve and save",
"للجميع": "for everyone",
"على هذا الجهاز": "on this device",
"إلغاء": "Cancel",
"تم الحفظ": "Saved",
"هذه الميزة غير مفعّلة لحسابك في هذا العرض.": "This feature is not enabled for your account in this view.",
"طلبات كثيرة الآن. انتظر دقيقة ثم أعد المحاولة.": "Too many requests. Wait a minute and try again.",
"لا تملك صلاحية الحفظ. اطلب من المالك صلاحية التعديل.": "You cannot save. Ask the owner for edit access.",
"امتلأت مساحة البيانات. احذف تحديثات قديمة.": "Data storage is full. Delete old updates.",
"انقطع الاتصال بالبيانات. أعد فتح الصفحة.": "Connection to the data was lost. Reopen the page.",
"الخدمة لا تستجيب الآن. أعد المحاولة.": "The service is not responding. Try again.",
"تعذّر التنفيذ": "That did not work",
"لم يصل رد صالح. أعد المحاولة.": "No valid answer arrived. Try again.",
"وصل رد غير مكتمل. أعد المحاولة.": "The answer was incomplete. Try again.",
"الذكاء الاصطناعي يعمل عند فتح المنصة من رابط Claude وأنت مسجّل الدخول. البحث والبدائل المدققة تعمل هنا دون ذلك.": "The Claude review works when you open the platform from its Claude link while signed in. Search and checked alternatives work here without it.",
"يراجع المادة الفعالة والاستخدام وكل بديل… قد يستغرق دقيقة.": "Checking the ingredient, the use and each alternative… this can take a minute.",
"غير مناسب": "Not suitable",
"بحذر:": "With caution:",
"مؤكد:": "Confirmed:",
"عالية": "High",
"متوسطة": "Medium",
"منخفضة": "Low",
"غير محددة": "Not stated",
"الثقة:": "Confidence:",
"· دون بحث في الويب": "· without web search",
"تصحيح:": "Correction:",
"تصنيف النظام صحيح.": "The system’s classification is correct.",
"عند الاعتماد يتغير التصنيف إلى:": "On approval the classification changes to:",
"حكم البدائل": "Verdict on alternatives",
"مناسب": "Suitable",
"مستبعد": "Rejected",
"بحذر": "Caution",
"صنفاً صُحّح استخدامه عن الملف القديم": "products had their use corrected from the old file",
"صنف في الدليل": "products in the guide",
"من": "of",
"دواء بمادة فعالة محددة": "medicines with a known ingredient",
"دواء ينتظر التدقيق": "medicines awaiting review",
"صنف له نقاط ونوعه عام": "products with points but a general type",
"ملاحظات على ملف الإكسل": "Notes on the Excel file",
"تدقيق الأدوية بالذكاء الاصطناعي": "AI medicine review",
"يراجع 12 دواءً في كل مرة، ثم تعتمد ما تراه صحيحاً. الأدوية غير المؤكدة لا يظهر لها بديل قبل ذلك.": "It reviews 12 medicines at a time, then you approve what is right. Unconfirmed medicines show no alternatives until then.",
"دقّق الدفعة التالية": "Review the next batch",
"أدوية تنتظر التدقيق": "Medicines awaiting review",
"لا يوجد.": "None.",
"أمثلة على التصحيحات": "Examples of corrections",
"الملف القديم": "Old file",
"بعد التصحيح": "Corrected",
"جارٍ التدقيق… قد يستغرق دقيقة.": "Reviewing… this can take a minute.",
"راجع ثم اعتمد": "Review, then approve",
"لم يتأكد": "Not confirmed",
"اعتماد المحدد": "Approve selected",
"لم تحدد أي صنف": "No product selected",
"تم الاعتماد": "Approved",
"تعذّر تحميل قارئ الملفات. تحقق من الإنترنت.": "Could not load the file reader. Check the internet connection.",
"ارفع ملف الإكسل، ويتحدث الدليل": "Upload the Excel file to update the guide",
"عند كل الفروع": "for all branches",
"البيانات الحالية:": "Current data:",
"صنف في القائمة ·": "listed products ·",
"خارجها.": "removed.",
"حسابك للعرض فقط. اطلب من المالك صلاحية التعديل لرفع الملف.": "Your account is view-only. Ask the owner for edit access to upload.",
"اختر ملف Star Reward List": "Choose a Star Reward List file",
"بنفس تنسيق Dec Star Reward List (‎.xlsx)، أو اسحبه إلى هنا": "Same format as Dec Star Reward List (.xlsx), or drop it here",
"التحديثات السابقة": "Previous updates",
"هذه النسخة غير متصلة بقاعدة مشتركة: التحديث يُحفظ على هذا الجهاز فقط.": "This copy has no shared database: updates are saved on this device only.",
"الحالي": "Current",
"استعادة": "Restore",
"قائمة ديسمبر 2026": "December 2026 list",
"النسخة الأصلية المرفقة مع المنصة": "Original list that came with the platform",
"تمت الاستعادة": "Restored",
"جارٍ قراءة الملف والتحقق منه…": "Reading and checking the file…",
": لا يوجد": ": none",
"صنف ·": "products ·",
"خرجت ·": "removed ·",
"فرع ·": "branches ·",
"مسابقة ·": "contests ·",
"صنف بريميوم ·": "premium products ·",
"صنف جديد على الدليل": "products new to the guide",
"أصناف دخلت": "Products added",
"ارتفعت نقاطها": "Points increased",
"انخفضت نقاطها": "Points decreased",
"خرجت من القائمة": "Left the list",
"أكثر من 30% من الأصناف ستخرج. تأكد أن الملف كامل قبل النشر.": "More than 30% of products would leave. Check that the file is complete before publishing.",
"ملاحظات على الملف": "Notes on the file",
"اسم التحديث": "Update name",
"نشر لكل الفروع": "Publish to all branches",
"حفظ على هذا الجهاز": "Save on this device",
"تم نشر التحديث": "Update published",
"الباركود": "Barcode",
"غير موجود في الدليل": "is not in the guide",
"الكاميرا المباشرة غير متاحة هنا. استعمل «التقاط صورة للباركود».": "The live camera is not available here. Use “Take a barcode photo”.",
"لم أقرأ الباركود. قرّب الصورة وتأكد من الإضاءة، ثم أعد المحاولة.": "Could not read the barcode. Move closer, check the light and try again.",
"تحدثت البيانات:": "Data updated:",
"تعذّر تحميل آخر تحديث، وتظهر البيانات السابقة": "Could not load the latest update; showing the previous data",
"تعذّر تحميل البيانات": "Could not load the data",
". تحقق من الإنترنت ثم أعد فتح الصفحة.": ". Check the internet connection and reopen the page.",
"لم أجد ورقة النقاط الأساسية (أعمدة SAP Code و Final Star List و Basic Reward Points).": "The basic points sheet was not found (columns SAP Code, Final Star List and Basic Reward Points).",
"أعمدة النقاط (Basic Reward Points / Reward Points + Basic) غير موجودة في ورقة": "Points columns (Basic Reward Points / Reward Points + Basic) are missing in sheet",
": الإجمالي": ": total",
"أقل من الأساسي": "is below basic",
"— اعتُمد الأساسي": "— basic used",
"أكواد مكررة في ورقة": "Duplicate codes in sheet",
"— اعتُمد الظهور الأول": "— first entry used",
": موجود في القائمة وفي Item Out معاً — اعتُمدت القائمة": ": is in both the list and Item Out — the list was used",
"مسابقة": "Contest",
": تاريخ الانتهاء": ": end date",
"قبل تاريخ البدء": "is before start date",
"— صحّح الملف": "— correct the file",
"ورقة": "Sheet",
"غير موجودة في الملف": "is missing from the file",
"الأقسام": "Sections",
"الاقتراحات أداة مساعدة، والقرار النهائي للصيدلي.": "Suggestions are an aid; the final decision is the pharmacist’s.",
"التطبيق": "App",
"سياسة الخصوصية": "Privacy policy",
"المادة الفعالة غير مؤكدة لهذا الدواء، فلا أعرض بديلاً حتى لا يكون خاطئاً. استعمل «تأكد عبر ChatGPT».": "The active ingredient of this medicine is not confirmed, so no alternative is shown in case it is wrong. Use “Check with ChatGPT”.",
"نوع هذا المنتج عام في الملف، فلا يمكن تأكيد بديل له آلياً. استعمل «تأكد عبر ChatGPT».": "This product’s type is too general in the file to confirm an alternative automatically. Use “Check with ChatGPT”.",
"مسح الباركود": "Scan barcode",
"التقاط صورة للباركود": "Take a barcode photo",
"فتح الكاميرا المباشرة": "Open live camera",
"إغلاق": "Close",
"تركيبة مشابهة للغرض نفسه — قارن المكونات والجرعة": "Similar formula for the same purpose — compare ingredients and dose",
"المادة الفعالة نفسها لكن الشكل مختلف:": "Same ingredient, different form:",
"المادة الفعالة نفسها لكن الشكل غير واضح من اسم الصنف": "Same ingredient, but the form is unclear from the name",
"المادة نفسها لكن الفئة العمرية مختلفة": "Same ingredient, different age group",
"المادة نفسها لكن سرعة الإطلاق مختلفة": "Same ingredient, different release rate",
"المادة الفعالة نفسها بتركيز مختلف": "Same ingredient, different strength",
"المادة الفعالة والشكل والتركيز نفسها": "Same ingredient, form and strength",
"المادة الفعالة والشكل نفسها": "Same ingredient and form",
"— راجع التركيز": "— check the strength",
"حماية SPF متقاربة": "similar SPF protection",
"حماية SPF مختلفة": "different SPF protection",
"للغرض نفسه:": "For the same purpose:",
"يحتوي": "contains",
"النوع نفسه:": "Same type:",
"تطابق قوي": "Strong match",
"تطابق جيد": "Good match",
"يحتاج مراجعة": "Needs review",
"الثيم": "Theme",
"الإضاءة": "Brightness",
"حسب الجهاز": "Match device",
"نهاري": "Light",
"ليلي": "Dark",
"فيروزي": "Teal",
"أزرق": "Blue",
"بنفسجي": "Violet",
"وردي": "Rose",
"رمادي وأصفر": "Grey and yellow"
};
EN.CAT={'MAKE UP':'Make-up','SKIN CARE':'Skin care','PERSONAL CARE':'Personal care','HAIR CARE':'Hair care','MEDICINE':'Medicines','MOTHER & BABY':'Mother and baby','INNER BEAUTY':'Supplements','HEALTH CARE':'Health care','ANESTHESIA':'Anesthesia lenses','FOODS & BEVERAGES':'Food and drinks','TRAVEL':'Travel','SPORTS':'Sports','HOME':'Home','GENERAL':'General'};
EN.CON=['oily skin and acne','sensitivity','dryness and hydration','signs of ageing','dark spots and brightening','dandruff','hair loss','curly hair','coloured hair','damaged hair','gums','eczema'];
EN.ACT=['retinol','niacinamide','hyaluronic acid','salicylic acid','AHA acids','vitamin C','ceramides','azelaic acid','panthenol','argan oil','keratin','centella','urea','chlorhexidine','collagen','PDRN','charcoal','omega 3'];
EN.FORM={eye:'eye',ear:'ear',nasal:'nasal',vag:'vaginal',supp:'rectal',oralgel:'oral gel',inh:'inhaled',inj:'injection',patch:'patch',liquid:'syrup/liquid',top:'topical',loz:'lozenge',solid:'tablets/capsules'};
