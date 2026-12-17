import type { Vehicle } from '../types';

/**
 * Illustrative vehicle exhibition catalog for NOKHBAT ALASEMA.
 * All specifications, mileage figures, and EGP prices are illustrative mock data
 * provided for gallery presentation until confirmed on-site by a private client consultant.
 */
export const VEHICLES: Vehicle[] = [
  {
    id: 'car-01',
    slug: 'mercedes-benz-s580-4matic',
    marque: 'Mercedes-Benz',
    model: {
      en: 'Mercedes-Benz S 580 4MATIC Long',
      ar: 'مرسيدس-بنز S 580 4MATIC الطويلة',
    },
    year: 2027,
    bodyType: 'Sedan',
    priceEgp: 14850000,
    status: 'New',
    featuredOnHome: true,
    shortDescription: {
      en: 'Graphite metallic flagship executive saloon with MBUX Rear Suite and active air suspension.',
      ar: 'صالون تنفيذي رائد باللون الجرافيتي المعدني مع مقصورة خلفية فاخرة ونظام تعليق هوائي متكيف.',
    },
    curatorialNote: {
      en: 'Configured in Graphite Metallic over Macchiato Beige Nappa leather, featuring acoustic laminated glass and rear-axle steering calibrated for effortless urban manoeuvring.',
      ar: 'مجهزة بطلاء جرافيتي معدني مع جلد نابا بيج دافئ، وزجاج عازل للصوت وتوجيه للعجلات الخلفية لسهولة المناورة داخل المدينة.',
    },
    easyDriveFeatures: ['auto-park', 'voice-commands', 'adaptive-controls'],
    specs: {
      engine: { en: '4.0L V8 Biturbo Mild-Hybrid', ar: 'محرك V8 سعة 4.0 لتر توربو مزدوج هجين خفيف' },
      horsepower: 496,
      transmission: { en: '9G-TRONIC Automatic', ar: 'ناقل حركة أوتوماتيكي 9 سرعات' },
      transmissionType: 'Automatic',
      fuel: { en: 'Petrol / Mild-Hybrid', ar: 'بنزين / هجين خفيف' },
      fuelType: 'Petrol',
      mileageKm: 18,
      exteriorColor: { en: 'Graphite Metallic', ar: 'جرافيتي معدني' },
      exteriorColorHex: '#464A51',
      interiorTrim: { en: 'Cream Nappa Leather & Open-Pore Walnut', ar: 'جلد نابا كريمي وخشب الجوز الطبيعي' },
    },
    features: {
      safety: {
        en: ['PRE-SAFE Impulse Side Protection', 'Active Distance Assist DISTRONIC', '360° Sovereign Surround Camera', 'Digital Light Projection Headlamps'],
        ar: ['نظام حماية الجوانب الاستباقي PRE-SAFE', 'مثبت سرعة تفاعلي متكيف', 'كاميرا محيطية 360 درجة عالية الدقة', 'مصابيح أمامية رقمية ذكية'],
      },
      comfort: {
        en: ['Executive Rear Lounge Seating (43.5° recline)', 'Energizing Comfort Multi-Contour Massage', 'Four-Zone Thermotronic Climate Control', 'Burmester 4D Surround Sound'],
        ar: ['مقاعد خلفية تنفيذية قابلة للإمالة', 'تدليك مريح متعدد النقاط للمقاعد', 'تكييف رباعي المناطق مستقل', 'نظام صوتي محيطي Burmester 4D'],
      },
      smartAssist: {
        en: ['Active Parking Assist with Memory Park', 'Natural Arabic & English Voice Dialogue', 'Adaptive Steering & Pedal Sensitivity', 'Augmented Reality Head-Up Display'],
        ar: ['مساعد الركن الذاتي مع ذاكرة المواقف', 'أوامر صوتية طبيعية بالعربية والإنجليزية', 'ضبط متكيف لحساسية المقود والدواسات', 'شاشة عرض أمامية بالواقع المعزز'],
      },
      exterior: {
        en: ['21-Inch Multi-Spoke Forged Alloy Wheels', 'Flush Seamless Door Handles', 'Panoramic Sliding Glass Sunroof', 'Soft-Close Power Doors'],
        ar: ['عجلات قياس 21 بوصة متعددة الأضلاع', 'مقابض أبواب مخفية تبرز تلقائياً', 'سقف بانورامي زجاجي منزلق', 'أبواب كهربائية الإغلاق بهدوء'],
      },
    },
  },
  {
    id: 'car-02',
    slug: 'range-rover-autobiography-lwb',
    marque: 'Range Rover',
    model: {
      en: 'Range Rover Autobiography LWB',
      ar: 'رينج روفر أوتوبيوغرافي قاعدة العجلات الطويلة',
    },
    year: 2027,
    bodyType: 'SUV',
    priceEgp: 16200000,
    status: 'New',
    featuredOnHome: true,
    shortDescription: {
      en: 'Pearl white long-wheelbase flagship SUV offering commanding presence and quiet hybrid serenity.',
      ar: 'سيارة دفع رباعي رائدة باللون الأبيض اللؤلؤي بقاعدة عجلات طويلة وحضور مهيب وهدوء هجين.',
    },
    curatorialNote: {
      en: 'Finished in Ostuni Pearl White with deployable side steps and a bespoke burgundy-and-perlino leather cabin tailored for serene long-distance travel.',
      ar: 'مطلية بالأبيض اللؤلؤي مع عتبات جانبية كهربائية ومقصورة جلدية ثنائية اللون مصممة للرحلات الطويلة بهدوء تام.',
    },
    easyDriveFeatures: ['auto-park', 'voice-commands', 'adaptive-controls'],
    specs: {
      engine: { en: '4.4L Twin-Turbo V8 Plug-In Hybrid', ar: 'محرك V8 سعة 4.4 لتر هجين قابل للشحن' },
      horsepower: 523,
      transmission: { en: '8-Speed ZF Automatic AWD', ar: 'ناقل حركة أوتوماتيكي 8 سرعات دفع كلي' },
      transmissionType: 'Automatic',
      fuel: { en: 'Hybrid', ar: 'هجين' },
      fuelType: 'Hybrid',
      mileageKm: 24,
      exteriorColor: { en: 'Ostuni Pearl White', ar: 'أبيض لؤلؤي أوستوني' },
      exteriorColorHex: '#EAE7E0',
      interiorTrim: { en: 'Perlino Semi-Aniline Leather & Gloss Veneer', ar: 'جلد بيرلينو فاخر وتطعيمات خشبية مصقولة' },
    },
    features: {
      safety: {
        en: ['All-Wheel Steering with Electronic Air Suspension', 'ClearSight Interior Rear View Mirror', 'Blind Spot Assist & Rear Traffic Monitor', 'Terrain Response 2 Auto Calibration'],
        ar: ['توجيه للعجلات الأربع وتعليق هوائي إلكتروني', 'مرآة خلفية رقمية واضحة الرؤية', 'مساعد النقطة العمياء ومراقبة الخلف', 'نظام الاستجابة التلقائي للتضاريس'],
      },
      comfort: {
        en: ['Executive Class Comfort Plus Rear Seats', 'Active Noise Cancellation Cabin', 'Deployable Power Side Steps for Easy Entry', 'Refrigerated Front Center Console'],
        ar: ['مقاعد خلفية تنفيذية فائقة الراحة', 'عزل صوتي نشط لمقصورة هادئة', 'عتبات جانبية كهربائية لسهولة الصعود والنزول', 'مبرد مدمج في الكونسول الوسطي'],
      },
      smartAssist: {
        en: ['Remote & Automated Park Assist', 'Pivi Pro Voice Concierge Controls', 'Gentle Entry Height Lowering Suspension', '3D Surround Camera with Wade Sensing'],
        ar: ['ركن آلي تلقائي وعن بُعد', 'تحكم صوتي متطور عبر نظام Pivi Pro', 'خفض تلقائي لارتفاع السيارة لتسهيل الدخول', 'كاميرا محيطية ثلاثية الأبعاد'],
      },
      exterior: {
        en: ['22-Inch Satin Dark Grey Diamond Turned Wheels', 'Digital LED Headlights with Signature DRL', 'Shadow Exterior Pack Trim', 'Powered Tailgate Event Suite'],
        ar: ['عجلات 22 بوصة مصقولة باللون الرمادي الداكن', 'مصابيح LED رقمية بإضاءة نهارية مميزة', 'حزمة لمسات خارجية داكنة أنيقة', 'باب خلفي كهربائي متعدد الوضعيات'],
      },
    },
  },
  {
    id: 'car-03',
    slug: 'audi-a8-l-horch-edition',
    marque: 'Audi',
    model: {
      en: 'Audi A8 L Horch Executive',
      ar: 'أودي A8 L هورش التنفيذية',
    },
    year: 2026,
    bodyType: 'Sedan',
    priceEgp: 11400000,
    status: 'Certified',
    featuredOnHome: true,
    shortDescription: {
      en: 'Obsidian black extended-wheelbase saloon uniting predictive air suspension with serene rear comfort.',
      ar: 'سيدان تنفيذية سوداء بقاعدة عجلات ممتدة تجمع التعليق الهوائي الاستباقي مع راحة المقصورة الخلفية.',
    },
    curatorialNote: {
      en: 'Selected for our certified archival line in Mythos Black Metallic, featuring diamond-quilted rear lounge seating and HD Matrix LED illumination.',
      ar: 'مختارة لقسمنا المعتمد باللون الأسود الميثوسي، مع مقاعد خلفية مبطنة بنقشة ماسية وإضاءة ماتريكس رقمية عالية الدقة.',
    },
    easyDriveFeatures: ['auto-park', 'voice-commands'],
    specs: {
      engine: { en: '3.0L V6 TFSI quattro', ar: 'محرك V6 سعة 3.0 لتر توربو كواترو' },
      horsepower: 335,
      transmission: { en: '8-Speed Tiptronic Automatic', ar: 'ناقل حركة تيبترونيك 8 سرعات' },
      transmissionType: 'Automatic',
      fuel: { en: 'Petrol', ar: 'بنزين' },
      fuelType: 'Petrol',
      mileageKm: 1200,
      exteriorColor: { en: 'Mythos Black Metallic', ar: 'أسود ميثوسي معدني' },
      exteriorColorHex: '#181A1F',
      interiorTrim: { en: 'Cognac Valcona Quilted Leather', ar: 'جلد فالكونا المبطن بلون الكونياك' },
    },
    features: {
      safety: {
        en: ['Predictive Active Suspension', 'Night Vision Thermal Assistant', 'Adaptive Cruise Assist with Lane Guidance', 'Pre-Sense 360 Protection'],
        ar: ['نظام تعليق نشط يستشعر الطريق مسبقاً', 'نظام الرؤية الليلية الحرارية', 'مساعد القيادة والبقاء في المسار', 'حماية محيطية شاملة 360 درجة'],
      },
      comfort: {
        en: ['Rear Footrest with Heated Massage Function', 'Bang & Olufsen 3D Advanced Sound', 'Acoustic Dual-Pane Privacy Glass', 'Ambient Contour Lighting'],
        ar: ['مسند قدم خلفي مع تدفئة وتدليك', 'نظام صوتي Bang & Olufsen ثلاثي الأبعاد', 'زجاج خصوصية مزدوج عازل للضوضاء', 'إضاءة محيطية متدرجة'],
      },
      smartAssist: {
        en: ['Remote Park Assist Plus', 'Natural Voice MMI Navigation', 'Dual Haptic Touchscreens', 'Dynamic All-Wheel Steering'],
        ar: ['نظام الركن الآلي بلس', 'أوامر صوتية ذكية للملاحة والتحكم', 'شاشتان بلمس استجابي واضح', 'توجيه ديناميكي للعجلات الأربع'],
      },
      exterior: {
        en: ['20-Inch Aero Polished Wheels', 'HD Matrix LED with Audi Laser Light', 'OLED Rear Taillight Signatures', 'Chrome Horizon Grille'],
        ar: ['عجلات 20 بوصة مصقولة ديناميكية', 'مصابيح أمامية ليزرية HD Matrix', 'إضاءة خلفية OLED متعددة الأنماط', 'شبكة أمامية بلمسات كرومية'],
      },
    },
  },
  {
    id: 'car-04',
    slug: 'porsche-panamera-4-e-hybrid',
    marque: 'Porsche',
    model: {
      en: 'Porsche Panamera 4 E-Hybrid',
      ar: 'بورش باناميرا 4 إي-هايبرد',
    },
    year: 2027,
    bodyType: 'Coupe',
    priceEgp: 13650000,
    status: 'New',
    featuredOnHome: true,
    shortDescription: {
      en: 'Sculpted four-door grand touring coupe balancing athletic poise with silent electric city gliding.',
      ar: 'كوبيه جراند تورينغ رباعية الأبواب تجمع الرشاقة الرياضية مع انسيابية القيادة الكهربائية الهادئة.',
    },
    curatorialNote: {
      en: 'Presented in Carmine Burgundy Metallic with Porsche Active Ride suspension, delivering cornering neutrality and grand-touring composure.',
      ar: 'معروضة بلون برغندي معدني عميق مع نظام تعليق بورش النشط لتحكم فائق وراحة مثالية في السفر.',
    },
    easyDriveFeatures: ['auto-park', 'voice-commands'],
    specs: {
      engine: { en: '2.9L Twin-Turbo V6 + E-Motor', ar: 'محرك V6 سعة 2.9 لتر توربو مزدوج + محرك كهربائي' },
      horsepower: 463,
      transmission: { en: '8-Speed PDK Dual-Clutch', ar: 'ناقل حركة PDK مزدوج القابض 8 سرعات' },
      transmissionType: 'Dual-Clutch',
      fuel: { en: 'Hybrid', ar: 'هجين' },
      fuelType: 'Hybrid',
      mileageKm: 12,
      exteriorColor: { en: 'Burgundy Metallic', ar: 'برغندي معدني عميق' },
      exteriorColorHex: '#4A1525',
      interiorTrim: { en: 'Chalk & Black Club Leather', ar: 'جلد نادي فاخر باللون الطباشيري والأسود' },
    },
    features: {
      safety: {
        en: ['Porsche InnoDrive with Adaptive Cruise', 'HD-Matrix LED Headlights', 'Lane Change & Intersection Assist', 'Ceramic Composite Braking Option'],
        ar: ['نظام بورش إنودرايف التفاعلي للقيادة', 'مصابيح HD-Matrix فائقة الوضوح', 'مساعد تغيير المسار والتقاطعات', 'منظومة مكابح عالية الكفاءة'],
      },
      comfort: {
        en: ['18-Way Adaptive Sport Comfort Seats', 'Four-Zone Automatic Climate', 'BOSE Surround Sound System', 'Soft-Close Doors & Acoustic Glass'],
        ar: ['مقاعد رياضية مريحة قابلة للتعديل في 18 وضعية', 'تكييف أوتوماتيكي رباعي المناطق', 'نظام صوتي BOSE محيطي', 'أبواب هادئة الإغلاق وزجاج عازل'],
      },
      smartAssist: {
        en: ['ParkAssist with Remote Park Control', 'Voice Pilot Cabin Commands', 'Curved Driver Display Telemetry', 'Passenger Interactive Display'],
        ar: ['نظام مساعد الركن الذاتي عن بُعد', 'مساعد صوتي للتحكم في وظائف المقصورة', 'شاشة سائق منحنية واضحة القراءة', 'شاشة تفاعلية للراكب الأمامي'],
      },
      exterior: {
        en: ['21-Inch Panamera Exclusive Design Wheels', 'Active Adaptive Rear Spoiler', 'Panoramic Roof System', 'Brushed Champagne Accent Trim'],
        ar: ['عجلات 21 بوصة بتصميم بورش الحصري', 'جناح خلفي نشط متكيف', 'سقف بانورامي متكامل', 'تطعيمات خارجية معدنية مصقولة'],
      },
    },
  },
  {
    id: 'car-05',
    slug: 'bmw-760i-xdrive',
    marque: 'BMW',
    model: {
      en: 'BMW 760i xDrive Excellence',
      ar: 'بي إم دبليو 760i xDrive إكسلنس',
    },
    year: 2027,
    bodyType: 'Sedan',
    priceEgp: 13900000,
    status: 'New',
    featuredOnHome: true,
    shortDescription: {
      en: 'Architectural executive flagship featuring crystal-faceted lighting and panoramic rear lounge cinema.',
      ar: 'سيدان تنفيذية رائدة تتميز بإضاءة كريستالية أمامية وشاشة سينما خلفية بانورامية.',
    },
    curatorialNote: {
      en: 'Adorned in Tanzanite Charcoal with Cashmere Wool & Merino upholstery, engineered for whisper-quiet highway poise.',
      ar: 'تأتي باللون الرمادي التنزاني مع مقصورة صوف الكشمير وجلد ميرينو لقيادة صامتة ومريحة.',
    },
    easyDriveFeatures: ['auto-park', 'voice-commands', 'adaptive-controls'],
    specs: {
      engine: { en: '4.4L TwinPower Turbo V8', ar: 'محرك V8 سعة 4.4 لتر توين باور توربو' },
      horsepower: 536,
      transmission: { en: '8-Speed Steptronic Automatic', ar: 'ناقل حركة ستيبترونيك 8 سرعات' },
      transmissionType: 'Automatic',
      fuel: { en: 'Petrol', ar: 'بنزين' },
      fuelType: 'Petrol',
      mileageKm: 15,
      exteriorColor: { en: 'Tanzanite Charcoal', ar: 'فحمي تنزاني معدني' },
      exteriorColorHex: '#2E3136',
      interiorTrim: { en: 'Smoke White Merino & Cashmere Wool', ar: 'جلد ميرينو وصوف الكشمير الفاتح' },
    },
    features: {
      safety: {
        en: ['Highway Assistant & Active Lane Change', 'Evasion Aid & Cross-Traffic Warning', 'Two-Axle Self-Leveling Air Suspension', 'Integral Active Steering'],
        ar: ['مساعد الطرق السريعة وتغيير المسار الذكي', 'نظام تفادي المخاطر وتنبيه التقاطعات', 'تعليق هوائي ذاتي التوازن على المحورين', 'توجيه نشط متكامل للعجلات'],
      },
      comfort: {
        en: ['Automatic Power-Opening Comfort Doors', '31.3-Inch BMW Theatre Screen', 'Bowers & Wilkins Diamond Surround', 'Executive Lounge Footrest Seating'],
        ar: ['أبواب تفتح وتغلق كهربائياً بلمسة زر', 'شاشة سينما خلفية قياس 31.3 بوصة', 'نظام صوتي Bowers & Wilkins دايموند', 'مقاعد تنفيذية مع مسند استرخاء'],
      },
      smartAssist: {
        en: ['Parking Assistant Professional with 200m Memory', 'BMW Intelligent Personal Assistant', 'Ergonomic Interaction Bar Controls', 'My Modes Calm Driver Presets'],
        ar: ['مساعد ركن احترافي يحفظ حتى 200 متر', 'مساعد بي إم دبليو الصوتي الشخصي', 'شريط تفاعل ذكي سهل الاستخدام', 'وضعيات قيادة هادئة ومخصصة'],
      },
      exterior: {
        en: ['21-Inch Aerodynamic Bicolour Wheels', 'Swarovski Crystal Iconic Glow Grille', 'Sky Lounge Panoramic Roof', 'Chrome-Line Exterior Framing'],
        ar: ['عجلات 21 بوصة ثنائية اللون ديناميكية', 'شبكة مضيئة بتفاصيل كريستالية', 'سقف بانورامي مضاء Sky Lounge', 'إطارات كرومية خارجية أنيقة'],
      },
    },
  },
  {
    id: 'car-06',
    slug: 'bmw-xm-label-hybrid',
    marque: 'BMW',
    model: {
      en: 'BMW XM Hybrid Atelier',
      ar: 'بي إم دبليو XM أتيلييه الهجينة',
    },
    year: 2026,
    bodyType: 'SUV',
    priceEgp: 15200000,
    status: 'Reserved',
    featuredOnHome: false,
    shortDescription: {
      en: 'High-output electrified performance SUV crafted with sculpted geometry and champagne-gold exterior framing.',
      ar: 'سيارة دفع رباعي هجينة عالية الأداء بتصميم منحوت وإطارات خارجية بلمسة ذهبية خفيفة.',
    },
    curatorialNote: {
      en: 'Finished in Carbon Black with subtle champagne-gold side-window accents and a vintage coffee-brown Merino cabin.',
      ar: 'باللون الأسود الكربوني مع لمسات جانبية ذهبية خفيفة ومقصورة ميرينو بلون القهوة المعتق.',
    },
    easyDriveFeatures: ['auto-park', 'voice-commands'],
    specs: {
      engine: { en: '4.4L V8 Plug-In Hybrid', ar: 'محرك V8 سعة 4.4 لتر هجين قابل للشحن' },
      horsepower: 644,
      transmission: { en: '8-Speed M Steptronic', ar: 'ناقل حركة أوتوماتيكي 8 سرعات' },
      transmissionType: 'Automatic',
      fuel: { en: 'Hybrid', ar: 'هجين' },
      fuelType: 'Hybrid',
      mileageKm: 40,
      exteriorColor: { en: 'Carbon Black Metallic', ar: 'أسود كربوني معدني' },
      exteriorColorHex: '#202329',
      interiorTrim: { en: 'Vintage Espresso & Black Merino Leather', ar: 'جلد ميرينو إسبريسو وأسود' },
    },
    features: {
      safety: {
        en: ['Active Roll Stabilization', 'Driving Assistant Professional', 'Surround View with Remote 3D', 'Adaptive M Differential Lock'],
        ar: ['نظام تثبيت التمايل النشط', 'حزمة مساعدة القيادة الاحترافية', 'رؤية محيطية ثلاثية الأبعاد', 'قفل تفاضلي متكيف للثبات'],
      },
      comfort: {
        en: ['Sculptural Illuminated Alcantara Headliner', 'M Lounge Rear Cushion Architecture', 'Heated & Ventilated Front Massage Seats', 'Acoustic Laminated Glazing'],
        ar: ['سقف ألكانتارا منحوت بإضاءة محيطية', 'مقاعد خلفية مصممة كصالة فاخرة', 'تدفئة وتهوية وتدليك للمقاعد الأمامية', 'زجاج مصفح عازل للصوت'],
      },
      smartAssist: {
        en: ['Reversing Assistant & Auto-Park', 'Natural Voice Controls', 'Head-Up Telemetry Projection', 'Pure Electric Urban Mode (up to 80 km)'],
        ar: ['مساعد الرجوع للخلف والركن الذاتي', 'أوامر صوتية ذكية', 'عرض المعلومات على الزجاج الأمامي', 'وضع قيادة كهربائي خالص داخل المدينة'],
      },
      exterior: {
        en: ['23-Inch Light Alloy Architectural Wheels', 'Champagne-Toned Window Surround', 'Vertical Stacked Quad Exhausts', 'Split Icon Glow Headlights'],
        ar: ['عجلات معدنية خفيفة قياس 23 بوصة', 'إطار نوافذ بلون شامبين أنيق', 'مخارج عادم رباعية مزدوجة', 'مصابيح أمامية منفصلة بإضاءة مميزة'],
      },
    },
  },
  {
    id: 'car-07',
    slug: 'lexus-ls-500h-executive',
    marque: 'Lexus',
    model: {
      en: 'Lexus LS 500h Takumi Executive',
      ar: 'لكزس LS 500h تاكومي التنفيذية',
    },
    year: 2026,
    bodyType: 'Sedan',
    priceEgp: 9850000,
    status: 'Certified',
    featuredOnHome: true,
    shortDescription: {
      en: 'Hand-pleated Kiriko glass cabin meets whisper-quiet multi-stage hybrid smoothness.',
      ar: 'مقصورة مشغولة يدوياً بزجاج كيريكو الفاخر تلتقي بهدوء المنظومة الهجينة متعددة المراحل.',
    },
    curatorialNote: {
      en: 'Curated for senior executives seeking effortless refinement, ultra-light steering calibration, and Takumi artisanal interior finishes.',
      ar: 'مختارة لمن يبحثون عن السلاسة المطلقة وسهولة التوجيه والحرفية اليابانية الدقيقة في أدق تفاصيل المقصورة.',
    },
    easyDriveFeatures: ['auto-park', 'adaptive-controls'],
    specs: {
      engine: { en: '3.5L V6 Multi-Stage Hybrid', ar: 'محرك V6 سعة 3.5 لتر هجين متعدد المراحل' },
      horsepower: 354,
      transmission: { en: '10-Speed Multi-Stage Hybrid ECVT', ar: 'ناقل حركة هجين متعدد المراحل 10 سرعات' },
      transmissionType: 'Automatic',
      fuel: { en: 'Hybrid', ar: 'هجين' },
      fuelType: 'Hybrid',
      mileageKm: 850,
      exteriorColor: { en: 'Sonic Titanium', ar: 'تيتانيوم فضي لامع' },
      exteriorColorHex: '#94989E',
      interiorTrim: { en: 'Cream Semi-Aniline & Kiriko Cut Glass', ar: 'جلد كريمي ناعم وتفاصيل زجاج كيريكو' },
    },
    features: {
      safety: {
        en: ['Lexus Safety System+ 3.0', 'Proactive Driving Assist', 'Pre-Collision Pedestrian Detection', 'Adaptive High-Beam BladeScan'],
        ar: ['منظومة أمان لكزس المتقدمة +3.0', 'مساعد قيادة استباقي هادئ', 'كشف مبكر للمشاة والعوائق', 'إضاءة عالية ذكية غير مبهرة'],
      },
      comfort: {
        en: ['28-Way Power Front Seats & Ottoman Rear', 'Shiatsu Thermal Seat Massage', 'Mark Levinson 23-Speaker Reference Audio', 'Air Suspension Access Mode'],
        ar: ['مقاعد أمامية بـ 28 وضعية ومسند قدم خلفي', 'تدليك شياتسو حراري مدمج', 'نظام صوتي Mark Levinson بـ 23 سماعة', 'وضعية خفض التعليق لسهولة الصعود'],
      },
      smartAssist: {
        en: ['Lexus Teammate Advanced Park', 'Simplified Tactile Console Shortcuts', 'Lightweight Effortless Steering Mode', 'Large-Font Digital Cluster Option'],
        ar: ['نظام الركن الذاتي المتقدم من لكزس', 'أزرار تحكم واضحة ومبسطة باللمس', 'توجيه فائق الخفة لقيادة مريحة', 'عدادات رقمية بخط كبير وواضح'],
      },
      exterior: {
        en: ['20-Inch Noise-Reducing Chrome Alloy Wheels', 'Signature Spindle Mesh Grille', 'Triple-Beam LED Headlamps', 'Hands-Free Power Trunk'],
        ar: ['عجلات 20 بوصة عازلة لضجيج الطريق', 'شبكة أمامية مغزلية مميزة', 'مصابيح ثلاثية العدسات LED', 'صندوق خلفي يفتح بحساس القدم'],
      },
    },
  },
  {
    id: 'car-08',
    slug: 'genesis-g90-prestige',
    marque: 'Genesis',
    model: {
      en: 'Genesis G90 E-Supercharger Prestige',
      ar: 'جينيسيس G90 بريستيج الفاخرة',
    },
    year: 2027,
    bodyType: 'Sedan',
    priceEgp: 9200000,
    status: 'New',
    featuredOnHome: false,
    shortDescription: {
      en: 'Serene Korean flagship limousine featuring power-closing doors and aromatic mood curation.',
      ar: 'ليموزين كورية فاخرة تتميز بأبواب كهربائية هادئة وتجربة مقصورة مهيأة للاسترخاء.',
    },
    curatorialNote: {
      en: 'Presented in Makalu Gray with burgundy Nappa accents, ergonomic Ergo-Motion seating, and intuitive easy-reach rotary dials.',
      ar: 'معروضة بالرمادي المعدني مع لمسات جلد نابا برغندي ومقاعد إرغو موشن المصممة لراحة الظهر والعمود الفقري.',
    },
    easyDriveFeatures: ['auto-park', 'voice-commands', 'adaptive-controls'],
    specs: {
      engine: { en: '3.5L Twin-Turbo V6 + 48V E-SC', ar: 'محرك V6 سعة 3.5 لتر توربو مزدوج وشاحن كهربائي' },
      horsepower: 409,
      transmission: { en: '8-Speed Automatic AWD', ar: 'ناقل حركة أوتوماتيكي 8 سرعات دفع كلي' },
      transmissionType: 'Automatic',
      fuel: { en: 'Petrol', ar: 'بنزين' },
      fuelType: 'Petrol',
      mileageKm: 10,
      exteriorColor: { en: 'Makalu Gray', ar: 'رمادي ماكالو المعدني' },
      exteriorColorHex: '#595D63',
      interiorTrim: { en: 'Bordeaux Burgundy & Cream Nappa', ar: 'جلد نابا برغندي وكريمي فاخر' },
    },
    features: {
      safety: {
        en: ['Highway Driving Assist 2', 'Forward Collision-Avoidance 2', 'Multi-Chamber Air Suspension', 'Rear Wheel Steering'],
        ar: ['مساعد القيادة على الطرق السريعة الجيل الثاني', 'تفادي التصادم الأمامي المتقدم', 'تعليق هوائي متعدد الحجرات', 'توجيه العجلات الخلفية'],
      },
      comfort: {
        en: ['Power Easy-Close Doors from Cabin', 'Mood Curator Fragrance & Lighting', 'Bang & Olufsen Virtual Venue', 'UV-C Sanitized Rear Armrest Box'],
        ar: ['إغلاق كهربائي للأبواب من داخل المقصورة', 'نظام تنسيق الإضاءة والعطور الهادئة', 'نظام صوتي محيطي Bang & Olufsen', 'صندوق تعقيم مدمج في مسند اليد الخلفي'],
      },
      smartAssist: {
        en: ['Remote Smart Parking Assist 2', 'Clear Voice Command Recognition', 'High-Contrast Ergonomic Rotary Controls', 'Fingerprint Profile Seat Recall'],
        ar: ['نظام الركن الذكي عن بُعد الجيل الثاني', 'تعرف دقيق على الأوامر الصوتية', 'أقراص تحكم بارزة سهلة القراءة واللمس', 'استرجاع وضعية المقعد ببصمة الإصبع'],
      },
      exterior: {
        en: ['21-Inch Crest Dish Alloy Wheels', 'Two-Line Micro-Lens Array Headlamps', 'Clamshell Hood Seamless Panel', 'Flush Door Handles'],
        ar: ['عجلات 21 بوصة بتصميم قرصي فاخر', 'مصابيح أمامية ثنائية الخط فائقة الدقة', 'غطاء محرك متكامل بانسيابية عالية', 'مقابض أبواب مخفية'],
      },
    },
  },
  {
    id: 'car-09',
    slug: 'mercedes-amg-gt-53-coupe',
    marque: 'Mercedes-Benz',
    model: {
      en: 'Mercedes-AMG GT 53 4-Door Coupe',
      ar: 'مرسيدس-AMG GT 53 كوبيه رباعية الأبواب',
    },
    year: 2026,
    bodyType: 'Coupe',
    priceEgp: 12150000,
    status: 'New',
    featuredOnHome: false,
    shortDescription: {
      en: 'Muscular four-door coupe proportions paired with inline-six hybrid responsiveness.',
      ar: 'خطوط كوبيه عضلية رباعية الأبواب مع استجابة هجينة سلسة لمحرك من ست أسطوانات.',
    },
    curatorialNote: {
      en: 'Finished in Obsidian Black with champagne contrast stitching, uniting grand-touring cabin space with sculpted coupe drama.',
      ar: 'بلون أسود أوبسيديان مع تطريز شامبين، تجمع رحابة السفر الطويل مع حضور الكوبيه الرياضي.',
    },
    easyDriveFeatures: ['auto-park', 'voice-commands'],
    specs: {
      engine: { en: '3.0L Inline-6 Turbo Mild-Hybrid', ar: 'محرك 6 أسطوانات سعة 3.0 لتر توربو هجين خفيف' },
      horsepower: 429,
      transmission: { en: 'AMG SPEEDSHIFT TCT 9G', ar: 'ناقل حركة رياضي 9 سرعات' },
      transmissionType: 'Automatic',
      fuel: { en: 'Petrol', ar: 'بنزين' },
      fuelType: 'Petrol',
      mileageKm: 20,
      exteriorColor: { en: 'Obsidian Black', ar: 'أسود أوبسيديان' },
      exteriorColorHex: '#15171A',
      interiorTrim: { en: 'Anthracite Nappa & Champagne Stitching', ar: 'جلد نابا أنثراسيت وتطريز شامبين' },
    },
    features: {
      safety: {
        en: ['AMG RIDE CONTROL+ Air Suspension', 'Active Brake & Blind Spot Assist', '360° Parking Camera', 'Adaptive Highbeam Assist Plus'],
        ar: ['نظام تعليق هوائي رياضي متكيف', 'مساعد المكابح النشط والنقطة العمياء', 'كاميرا ركن محيطية 360 درجة', 'إضاءة أمامية متكيفة بلس'],
      },
      comfort: {
        en: ['Active Multicontour Front Seats', 'Acoustic Comfort Package', 'Widescreen Dual Cockpit Displays', '64-Colour Ambient Lighting'],
        ar: ['مقاعد أمامية متعددة التكيف', 'حزمة العزل الصوتي المريح', 'شاشة عرض مزدوجة عريضة', 'إضاءة محيطية من 64 لوناً'],
      },
      smartAssist: {
        en: ['Active Parking Assist Parktronic', 'Hey Mercedes Voice Control', 'Steering Wheel Drive Unit Dials', 'Smartphone Wireless Integration'],
        ar: ['مساعد الركن التلقائي باركترونيك', 'تحكم صوتي ذكي متكامل', 'أزرار وضعيات القيادة على المقود', 'تكامل لاسلكي كامل للهاتف'],
      },
      exterior: {
        en: ['21-Inch AMG Cross-Spoke Forged Wheels', 'Panamericana Vertical Louver Grille', 'Retractable Rear Aero Wing', 'Frameless Coupe Doors'],
        ar: ['عجلات AMG قياس 21 بوصة مطروقة', 'شبكة أمامية عمودية مميزة', 'جناح خلفي ديناميكي متحرك', 'أبواب كوبيه بدون إطارات'],
      },
    },
  },
  {
    id: 'car-10',
    slug: 'byd-seal-06-gt-electric',
    marque: 'BYD',
    model: {
      en: 'BYD Seal 06 GT Electric',
      ar: 'بي واي دي سيل 06 GT الكهربائية',
    },
    year: 2027,
    bodyType: 'Hatchback',
    priceEgp: 3650000,
    status: 'New',
    featuredOnHome: false,
    shortDescription: {
      en: 'Sculpted all-electric grand touring hatchback delivering instant silent torque and zero-emission elegance.',
      ar: 'هاتشباك كهربائية بالكامل بتصميم منحوت وعزم فوري صامت وأناقة خالية من الانبعاثات.',
    },
    curatorialNote: {
      en: 'Presented in Champagne Mist Metallic on BYD e-Platform 3.0 Evo, tuned for effortless New Capital commuting and one-pedal urban grace.',
      ar: 'معروضة باللون الشامبين المعدني على منصة BYD الكهربائية المتطورة لقيادة سلسة وهادئة بدواسة واحدة داخل المدينة.',
    },
    easyDriveFeatures: ['auto-park', 'voice-commands', 'adaptive-controls'],
    specs: {
      engine: { en: 'Dual-Motor AWD Blade Battery EV', ar: 'محركان كهربائيان دفع كلي وبطارية بليد' },
      horsepower: 416,
      transmission: { en: 'Single-Speed Direct Drive EV', ar: 'ناقل حركة كهربائي مباشر سرعة واحدة' },
      transmissionType: 'Single-Speed EV',
      fuel: { en: 'Electric', ar: 'كهربائية' },
      fuelType: 'Electric',
      mileageKm: 8,
      exteriorColor: { en: 'Champagne Mist', ar: 'شامبين معدني هادئ' },
      exteriorColorHex: '#C5B89E',
      interiorTrim: { en: 'Alabaster & Charcoal Vegan Leather', ar: 'جلد نباتي أبيض وفحمي متباين' },
    },
    features: {
      safety: {
        en: ['Blade Battery Structural Integrity', 'DiPilot Intelligent Driving Suite', '540° Transparent Chassis View', 'Automatic Emergency Braking'],
        ar: ['بطارية بليد عالية الأمان الهيكلي', 'منظومة القيادة الذكية DiPilot', 'رؤية شفافة 540 درجة لأسفل السيارة', 'فرملة طوارئ أوتوماتيكية'],
      },
      comfort: {
        en: ['Whisper-Quiet Double Glazed Cabin', 'One-Pedal Smooth Urban Regenerative Mode', 'Rotating 15.6-Inch High-Contrast Display', 'Panoramic Glass Canopy'],
        ar: ['مقصورة هادئة بزجاج عازل مزدوج', 'قيادة مريحة بدواسة واحدة داخل المدينة', 'شاشة دوارة عالية التباين قياس 15.6 بوصة', 'سقف زجاجي بانورامي متكامل'],
      },
      smartAssist: {
        en: ['One-Touch Auto-Park Calibration', 'Bilingual Voice Cabin Controls', 'Simplified Large-Icon Accessibility View', 'Adaptive Creep & Brake Hold'],
        ar: ['ركن ذاتي بلمسة واحدة', 'تحكم صوتي مزدوج اللغة داخل المقصورة', 'واجهة مبسطة بأيقونات كبيرة واضحة', 'تثبيت تلقائي سلس عند التوقف'],
      },
      exterior: {
        en: ['19-Inch Dual-Tone Aero Alloy Wheels', 'Ocean-X Sculpted Front Fascia', 'Flush Pop-Out Door Handles', 'Full-Width Crystal LED Tail Light'],
        ar: ['عجلات 19 بوصة ثنائية اللون ديناميكية', 'واجهة أمامية منحوتة بانسيابية', 'مقابض أبواب مخفية', 'شريط إضاءة خلفي متصل LED'],
      },
    },
  },
  {
    id: 'car-11',
    slug: 'exeed-vx-flagship-awd',
    marque: 'Exeed',
    model: {
      en: 'Exeed VX Flagship 7-Seat AWD',
      ar: 'إكسيد VX الرائدة دفع كلي 7 مقاعد',
    },
    year: 2026,
    bodyType: 'SUV',
    priceEgp: 4250000,
    status: 'New',
    featuredOnHome: false,
    shortDescription: {
      en: 'Three-row luxury architectural SUV with triple-screen cockpit and Queen-seat relaxation.',
      ar: 'سيارة دفع رباعي فاخرة بثلاثة صفوف ومقصورة ثلاثية الشاشات ومقاعد استرخاء مريحة.',
    },
    curatorialNote: {
      en: 'Displayed in Deep Charcoal Metallic with quilted Nappa leather and intuitive ADAS calibration designed for comfortable family touring.',
      ar: 'معروضة بالفحمي المعدني مع جلد نابا المبطن وأنظمة مساعدة قيادة مريحة مصممة للرحلات العائلية.',
    },
    easyDriveFeatures: ['auto-park', 'voice-commands'],
    specs: {
      engine: { en: '2.0L Turbo GDI AWD', ar: 'محرك 2.0 لتر توربو حقن مباشر دفع كلي' },
      horsepower: 261,
      transmission: { en: '8-Speed Aisin Automatic', ar: 'ناقل حركة أيسين أوتوماتيكي 8 سرعات' },
      transmissionType: 'Automatic',
      fuel: { en: 'Petrol', ar: 'بنزين' },
      fuelType: 'Petrol',
      mileageKm: 15,
      exteriorColor: { en: 'Deep Charcoal Metallic', ar: 'فحمي عميق معدني' },
      exteriorColorHex: '#2E3136',
      interiorTrim: { en: 'Warm Cream Nappa Leather', ar: 'جلد نابا كريمي دافئ' },
    },
    features: {
      safety: {
        en: ['10 Airbags & High-Strength Steel Cage', '540° Surround Parking View', 'Lane Keeping & Blind-Spot Radar', 'Adaptive Cruise Control'],
        ar: ['10 وسائد هوائية وهيكل فولاذي عالي الصلابة', 'رؤية محيطية 540 درجة للركن', 'مراقبة المسار والنقطة العمياء بالرادار', 'مثبت سرعة تفاعلي متكيف'],
      },
      comfort: {
        en: ['Queen Passenger Seat with Leg Rest & Massage', 'Lion Melody 23-Speaker Audio', 'Tri-Zone Air Purification', 'Acoustic Double-Layer Glass'],
        ar: ['مقعد أمامي للراكب بمسند قدم وتدليك', 'نظام صوتي بـ 23 سماعة عالية النقاء', 'تكييف ثلاثي المناطق مع تنقية الهواء', 'زجاج مزدوج لعزل الضوضاء'],
      },
      smartAssist: {
        en: ['Full Auto-Parking Assist', 'Four-Zone Voice Recognition', 'Head-Up Display Speed Guidance', 'Easy-Entry Seat Slide Memory'],
        ar: ['نظام ركن ذاتي متكامل', 'تعرف صوتي رباعي المناطق في المقصورة', 'عرض السرعة والملاحة على الزجاج الأمامي', 'ذاكرة تحريك المقعد لتسهيل الدخول'],
      },
      exterior: {
        en: ['20-Inch Multi-Spoke Satin Wheels', 'Illuminated Vertical Waterfall Grille', 'Panoramic Sunroof', 'Hands-Free Electric Tailgate'],
        ar: ['عجلات 20 بوصة مطفية متعددة الأضلاع', 'شبكة أمامية عمودية مضيئة', 'سقف بانورامي واسع', 'باب خلفي كهربائي يفتح تلقائياً'],
      },
    },
  },
  {
    id: 'car-12',
    slug: 'jetour-t2-idm-luxury',
    marque: 'Jetour',
    model: {
      en: 'Jetour T2 i-DM Hybrid Edition',
      ar: 'جيتور T2 i-DM الهجينة الفاخرة',
    },
    year: 2027,
    bodyType: 'SUV',
    priceEgp: 3890000,
    status: 'New',
    featuredOnHome: false,
    shortDescription: {
      en: 'Architectural expedition SUV combining intelligent dual-motor hybrid efficiency with poised comfort.',
      ar: 'سيارة دفع رباعي معمارية تجمع كفاءة المنظومة الهجينة ثنائية المحرك مع راحة القيادة الهادئة.',
    },
    curatorialNote: {
      en: 'Tailored in Matte Graphite with champagne brushed accents, offering commanding elevated visibility and low-effort steering.',
      ar: 'مجهزة بالجرافيتي المطفي مع لمسات شامبين، وتمنح السائق رؤية مرتفعة واضحة ومقوداً خفيف الاستجابة.',
    },
    easyDriveFeatures: ['auto-park', 'adaptive-controls'],
    specs: {
      engine: { en: '1.5L Turbo Dual-Motor i-DM Hybrid', ar: 'محرك 1.5 لتر توربو مع محركين هجينين i-DM' },
      horsepower: 375,
      transmission: { en: '3-Speed DHT Hybrid Automatic', ar: 'ناقل حركة هجين DHT ثلاثي المراحل' },
      transmissionType: 'Automatic',
      fuel: { en: 'Hybrid', ar: 'هجين' },
      fuelType: 'Hybrid',
      mileageKm: 12,
      exteriorColor: { en: 'Matte Graphite', ar: 'جرافيتي مطفي' },
      exteriorColorHex: '#3A3E44',
      interiorTrim: { en: 'Sand Cream & Charcoal Suede', ar: 'جلد وسويد رملي وفحمي' },
    },
    features: {
      safety: {
        en: ['540° Panoramic Chassis Camera', 'Adaptive Cruise & Traffic Jam Assist', 'Hill Descent & Terrain Calibration', 'Tire Pressure & Blind-Spot Monitoring'],
        ar: ['كاميرا محيطية 540 درجة للهيكل', 'مساعد القيادة في الزحام المروري', 'نظام التحكم عند المنحدرات والتضاريس', 'مراقبة ضغط الإطارات والنقطة العمياء'],
      },
      comfort: {
        en: ['Sony 12-Speaker Cabin Sound', 'Ventilated & Heated Front Seats', 'Wide-Opening Easy-Access Doors', 'Dual-Zone Climate Filtration'],
        ar: ['نظام صوتي سوني بـ 12 سماعة', 'مقاعد أمامية مهواة ومدفأة', 'أبواب عريضة الفتح لسهولة الدخول', 'تكييف مزدوج مع تنقية الهواء'],
      },
      smartAssist: {
        en: ['Automatic Parking Calibration', 'Adaptive Light-Touch Steering Mode', '15.6-Inch High-Visibility Navigation', 'Keyless Proximity Auto-Unlock'],
        ar: ['معايرة تلقائية للركن الذكي', 'وضعية مقود خفيفة الاستجابة', 'شاشة ملاحة عالية الوضوح 15.6 بوصة', 'فتح تلقائي للأبواب عند الاقتراب'],
      },
      exterior: {
        en: ['20-Inch Architectural Matte Alloy Wheels', 'Matrix Square LED Headlights', 'Full Panoramic Roof', 'Integrated Side Steps'],
        ar: ['عجلات 20 بوصة مطفية بتصميم معماري', 'مصابيح أمامية LED مربعة مصفوفية', 'سقف بانورامي كامل', 'عتبات جانبية مدمجة'],
      },
    },
  },
];
