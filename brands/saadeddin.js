// SAADEDDIN (سعد الدين) — QR menü konsepti (v2). Gerçek zincir, resmi bağlantı yok.
// Ürün adı, açıklama ve fiyat kaynağı: Ninja teslimat menüsü (23.12.2026). Uydurma fiyat yok.
// Telefon, adres, saat ve puan: Google Maps (26.12.2026), Riyad'da en çok yorumu olan şube.
// Logo, renk ve font: brands/saadeddin/site/ (markanın kendi sitesinden doğrulandı). Ürün görselleri: Google Flow, referans markanın kendi ürün fotoğrafları.
// Düzen: sq/ = 600 px, sq/t/ = 320 px, hepsi aynı zemin + daire. QR menü: qr.html?b=saadeddin (sadece Arapça)
// Ürün: [ad, fiyat, null, görsel, açıklama, kalori]
document.documentElement.dataset.hcase = "normal";
document.head.insertAdjacentHTML("beforeend", '<link rel="stylesheet" href="brands/saadeddin/qr-fonts.css"><link rel="icon" href="brands/saadeddin/sq/t/cloud.webp">');
document.querySelector('meta[name="theme-color"]')?.setAttribute("content", "#234745");
window.BRAND = {
  name: "سعد الدين",
  langs: ["ar"], defaultLang: "ar", baseLang: "ar",
  currency: { ar: "ر.س", symbol: "sar", decimals: 2 },
  colors: {"bg": "#fbf6ec", "fg": "#1d1d1b", "ink": "#1d1d1b", "muted": "#6b625a", "accent": "#234745", "accent2": "#fbf4e6", "line": "rgba(29,29,27,.1)"},
  fonts: {},
  contact: {"instagram": "saadeddinpastry", "phone": "+966 9200 17070", "address": {"ar": "طريق الأمير سلطان بن عبدالعزيز، السليمانية، الرياض 12343"}, "mapsUrl": "https://maps.google.com/?cid=965526298841060731", "rating": {"score": "4.3", "count": 3539}, "hours": {"ar": [["كل الأيام", "7:00 ص – 1:00 ص"]]}},
  menu: {
    "c0": [
      ["قطعة كلاود كيك شوكولا", 25.9, null, "cloud.webp", {"ar": "سبونج شوكولا، كريمة برالين بندق مع الشوكولا، كريمة فانيليا"}],
      ["قطعة مانجو", 22, null, "mango.webp", {"ar": "داكواز جوز الهند، جوليه فواكه طازجة، حشوة مانجو، سبونج مانجو، فانيليا مع جلي شفاف"}],
      ["قطعة تشيز توت ازرق", 22, null, "blueberry.webp", {"ar": "كريمة التشيز مع بسكويت دايجستيف وسبنج كيك مع صوص التوت الأزرق الطازج"}],
      ["تشيز كيك بيكان كراميل قطعة", 22, null, "pecan.webp", {"ar": "تشيز كيك بالبيكان مع الكراميل المملح"}],
      ["قطعة رد فالفت", 22, null, "velvet.webp", {"ar": "سبونج ريد فالفت مع كريمة التشيز وحشوة الفراولة"}],
      ["ترافل موكا كيك", 22, null, "truffle.webp", {"ar": "سبونج فانيليا، موس تيراميسو، رشات شوكولاتة، جلي شوكولاتة"}],
      ["قطعة سنيكرز", 22, null, "snickers.webp", {"ar": "موس سنيكرز مع سبونج فانيلا وبراونيز شوكلاته مع الكراميل"}],
      ["قطعة كيك تراميسو", 22, null, "tiramisu.webp", {"ar": "سبونج شوكولاتة - تراميسو - بسكويت - سيروب قهوة - جلي"}],
      ["قطعة رافيلو", 22, null, "raffaello.webp", {"ar": "تذوق الطعم الذي لا يقاوم لكيكة الرفائيلو الشهية و المكونة من طبقة هشة من الفيونتين مع البرالين وموس الفانيلا الرائع. افضل خيار واشهى طعم لك ولكل افراد العائلة"}]
    ],
    "c1": [
      ["قالب كيك فراولة كبير", 240, null, "cstraw.webp", {"ar": "كيك اسفنجي بالفانيلا والكريمة الطازجة مع الفراولة الطازجة مضاف لها اللوز على جانب القالب الحجم:كبير يكفي ١٢ أشخاص"}],
      ["تشيز كيك توت ازرق كبير", 213, null, "cblue.webp", {"ar": "كريمة التشيز مع بسكويت دايجستيف وسبنج كيك مع صوص التوت الأزرق الطازج الحجم:كبير يكفي١٢شخص"}],
      ["تشيز كيك مانجو كبير", 189.9, null, "cmango.webp", {"ar": "طبقة بسكوت دايجستف والتشيز مع سبونج الفانيليا مغطاة بصوص المنجا الحجم: كبير يكفي ١٢ اشخاص"}],
      ["قالب ريد فالفت صغير", 156, null, "wvelvet.webp", {"ar": "سبونج ريد فالفت مع كريمة التشيز وحشوة الفراولة الحجم:صغير يكفي ٧ أشخاص"}],
      ["قالب كيك بلاك فورست كبير", 186, null, "wforest.webp", {"ar": "كيك اسفنجي بالشوكولا والكريمة الطازجة مع الفواكة الطازجة المغطاة بالشكولاة الداكنة المبروشة الحجم:الكبير يكفي ١٢ أشخاص"}],
      ["قالب كيك تراميسو", 161, null, "wtiramisu.webp", null],
      ["بندوقينو كيك", 215, null, "bunduqino.webp", {"ar": "سبونج البندق اللذيذ مع كرانشي فيوتين البندق و موس بندوقينو و جناش البندق مع طبقة شوكولا ناعمة (تكفي من ٨ إلى ١٠ أشخاص)"}]
    ],
    "c2": [
      ["اصابع كنافة قشطة", 89.9, null, "kunafaf.webp", null],
      ["بلح الشام", 58, null, "balah.webp", {"ar": "بلح الشام طازج"}],
      ["لقيمات", 54.9, null, "luqaimat.webp", {"ar": "لقيمات القاضي الطازجة"}],
      ["بسبوسة بالكراميل صحن وسط", 56, null, "basboush.webp", {"ar": "بسبوسة بالكراميل، وزن المنتج: ٦٥٠ جرام"}],
      ["مدلوقة بالقشطة والمكسرات ١/٢ك", 50, null, "madlouka.webp", null],
      ["عش البلبل توت أحمر ١ك", 119, null, "nest.webp", {"ar": "إختراع سعد الدين: كنافة شعر محشية بكريمة التشيز ومزينة بالتوت الأحمر (من ٣٠الى ٣٥قطعة) ١ك"}],
      ["حلاوة الجبنة بالقشطة ١/٤ ك", 25, null, "halawa.webp", {"ar": "الحلو العربي الأصلي: عجينة حلاوة الجبن محشية قشطة ومزينة بالفستق١/٤ ك"}],
      ["بسبوسة بالقشطة ١ك", 99, null, "basbousa.webp", {"ar": "الحلو العربي الأصلي: بسبوسة باردة محشية قشطة ١ك"}],
      ["فخارية ام علي صغير", 19.9, null, "umali.webp", {"ar": "طبقات من عجين الملفاي المقرمش، مع حليب دافئ، مكسرات، وجوز الهند!"}]
    ],
    "c3": [
      ["علبة معمول مشكل صغير", 81.9, null, "baklava.webp", {"ar": "معمول مشكل (تمر، جوز، فستق). الوزن: ٤٨٠ جرام"}],
      ["علبة معمول فستق - تنك", 85, null, "maamoulp.webp", {"ar": "بوزن٣٦٠ جرام ١٢حبة من معمول الفستق مغلفة ومسحوب منها الهواء بعلبة تنك انيقة"}],
      ["كوكيز براونيز نوتيلا", 54.9, null, "brownies.webp", {"ar": "تحتوي العلبه على ٨ قطع من كوكيز البراونيز المزدوج بينها طبقه شوكولا نوتيلا"}]
    ],
    "c4": [
      ["كرواسان شوكولاتة", 7.9, null, "croissant.webp", {"ar": "كرواسان زبدة هش بنكهة الشوكولاتة"}],
      ["كوكيز فانيلا برقائق الشوكولاتة", 9.9, null, "cookies.webp", {"ar": "كوكيز فانيلا برقائق شوكولاتة الحليب"}]
    ]
  },
  qr: {
    theme: "clean", feedback: {}, defaultView: "list", hideCount: true,
    imgDir: "sq/", thumbDir: "sq/t/",
    cover: "cover-qr.webp", coverRatio: "1/1",
    logo: "site/logo.svg",
    title: {"ar": "سعد الدين"},
    subtitle: {"ar": "حلويات منذ 1919"},
    note: {"ar": "الأسعار كما ظهرت في تطبيق نينجا للتوصيل، ديسمبر 2026، وقد تختلف في الفروع. · العنوان والتقييم من خرائط Google لأحد فروع الرياض. · تصميم تجريبي غير رسمي · الصور مولّدة بالذكاء الاصطناعي"},
    cats: [
      {"ar": "قطع الكيك", "from": ["c0"], "icon": "cloud.webp"},
      {"ar": "كيك كامل", "from": ["c1"], "icon": "cstraw.webp"},
      {"ar": "حلويات عربية", "from": ["c2"], "icon": "kunafaf.webp"},
      {"ar": "المعمول والعلب", "from": ["c3"], "icon": "baklava.webp"},
      {"ar": "المخبوزات", "from": ["c4"], "icon": "croissant.webp"}
    ]
  },
  footerNote: "Konsept çalışma — markayla resmi bağlantısı yoktur."
};
