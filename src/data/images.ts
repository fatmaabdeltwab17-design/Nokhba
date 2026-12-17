import type { GalleryAngle, ImageRecord } from '../types';
import { VEHICLES } from './cars';

/**
 * Complete photorealistic studio & hospitality assets generated via generate_image
 * and stored locally inside src/assets/images/ (copied to dist/src/assets/ on build).
 */
export const GENERATED_ASSETS = {
  heroCar: '/src/assets/images/hero_flagship_sedan_1797458087403.jpg',
  heroVideoPoster: '/src/assets/images/exhibition_hall_trio_1797458088196.jpg',
  car01: '/src/assets/images/hero_flagship_sedan_1797458087403.jpg',
  car01Front: '/src/assets/images/car_01_front_view_1797460461712.jpg',
  car01Side: '/src/assets/images/car_01_side_view_1797460464426.jpg',
  car01RearThreeQuarter: '/src/assets/images/car_01_rear_three_quarter_1797460462576.jpg',
  car01Rear: '/src/assets/images/car_01_rear_view_1797460463213.jpg',
  car01Interior: '/src/assets/images/car_01_interior_view_1797460466621.jpg',
  car01Detail: '/src/assets/images/car_01_detail_shot_1797460464982.jpg',
  car02: '/src/assets/images/car_02_range_rover_1797458089912.jpg',
  car03: '/src/assets/images/car_01_mercedes_s_1797458087924.jpg',
  car04: '/src/assets/images/car_04_porsche_panamera_1797458871230.jpg',
  car05: '/src/assets/images/car_05_bmw_760i_1797458872109.jpg',
  car06: '/src/assets/images/car_06_bmw_xm_1797459605897.jpg',
  car07: '/src/assets/images/car_07_lexus_ls500h_1797458872271.jpg',
  car07Front: '/src/assets/images/car_07_front_view_1797460122009.jpg',
  car07Side: '/src/assets/images/car_07_side_view_1797460123420.jpg',
  car07RearThreeQuarter: '/src/assets/images/car_07_rear_three_quarter_1797460123342.jpg',
  car07Rear: '/src/assets/images/car_07_rear_view_1797460126456.jpg',
  car07Interior: '/src/assets/images/car_07_interior_view_1797460127233.jpg',
  car07Detail: '/src/assets/images/car_07_detail_shot_1797460124605.jpg',
  car08: '/src/assets/images/car_08_genesis_g90_1797459608196.jpg',
  car09: '/src/assets/images/car_09_amg_gt53_1797459609659.jpg',
  car10: '/src/assets/images/car_10_byd_seal_06_gt_1797459609451.jpg',
  car11: '/src/assets/images/car_11_exeed_vx_1797459609090.jpg',
  car12: '/src/assets/images/car_12_jetour_t2_idm_1797459608614.jpg',
  coupeSuite: '/src/assets/images/car_03_porsche_coupe_1797458088948.jpg',
  vipLounge: '/src/assets/images/vip_client_lounge_1797458089790.jpg',
  vipConsultation: '/src/assets/images/vip_consultation_suite_1797458873585.jpg',
  clientHandover: '/src/assets/images/client_handover_suite_1797458874927.jpg',
  easyDriveCockpit: '/src/assets/images/easy_drive_cockpit_1797458874463.jpg',
} as const;

export const BRAND_IMAGES: Record<string, ImageRecord> = {
  'hero-car': {
    id: 'brand-hero-car',
    slot: 'hero-car',
    vehicleId: null,
    category: 'brand',
    angle: 'editorial',
    src: GENERATED_ASSETS.heroCar,
    status: 'generated',
    aspectRatio: '21:9',
    alt: {
      en: 'Graphite flagship luxury sedan centered beneath dramatic architectural spotlights on a glossy black floor at Nokhbat Alasema.',
      ar: 'سيارة سيدان فاخرة بلون جرافيتي تتوسط قاعة عرض معتمة تحت أضواء كاشفة عمودية وانعكاسات أرضية لامعة في نخبة العاصمة.',
    },
    prompt:
      'Graphite metallic flagship luxury sedan centered in a dark private exhibition suite, multiple dramatic overhead spotlights, gold-silver rim lighting, mirror-like floor reflections.',
  },
  'hero-video-poster': {
    id: 'brand-hero-video-poster',
    slot: 'hero-video-poster',
    vehicleId: null,
    category: 'brand',
    angle: 'editorial',
    src: GENERATED_ASSETS.heroVideoPoster,
    status: 'generated',
    aspectRatio: '16:9',
    alt: {
      en: 'Wide architectural private exhibition hall featuring three luxury vehicles illuminated by overhead spotlights against a burgundy wall.',
      ar: 'قاعة عرض خاصة واسعة تضم ثلاث سيارات فاخرة تحت إضاءة كاشفة مستقلة أمام جدار معماري بلون البرغندي.',
    },
    prompt:
      'Wide luxury exhibition hall, three different vehicles each under its own spotlight, marble floor and burgundy architectural feature wall.',
  },
  'suite-suv': {
    id: 'brand-suite-suv',
    slot: 'suite-suv',
    vehicleId: null,
    category: 'brand',
    angle: 'editorial',
    src: GENERATED_ASSETS.car02,
    status: 'generated',
    aspectRatio: '3:2',
    alt: {
      en: 'Pearl-white luxury SUV displayed under a luminous circular studio halo on a reflective dark exhibition floor.',
      ar: 'سيارة دفع رباعي فاخرة باللون الأبيض اللؤلؤي معروضة داخل جناح خاص بإضاءة هالة دائرية وأرضية عاكسة.',
    },
    prompt:
      'Pearl-white luxury SUV in an elegant dark display suite with dramatic circular halo spotlight and mirror floor reflections.',
  },
  'suite-coupe': {
    id: 'brand-suite-coupe',
    slot: 'suite-coupe',
    vehicleId: null,
    category: 'brand',
    angle: 'editorial',
    src: GENERATED_ASSETS.coupeSuite,
    status: 'generated',
    aspectRatio: '3:2',
    alt: {
      en: 'Deep burgundy luxury grand touring coupe photographed from a low angle under dramatic overhead spotlights.',
      ar: 'سيارة كوبيه فاخرة باللون البرغندي العميق مصورة بزاوية سينمائية منخفضة تحت إضاءة كاشفة.',
    },
    prompt:
      'Deep burgundy luxury coupe, low cinematic angle, dramatic overhead spotlight and restrained champagne gold rim lighting.',
  },
  'suite-ev': {
    id: 'brand-suite-ev',
    slot: 'suite-ev',
    vehicleId: null,
    category: 'brand',
    angle: 'editorial',
    src: GENERATED_ASSETS.car10,
    status: 'generated',
    aspectRatio: '3:2',
    alt: {
      en: 'Champagne electric luxury model displayed inside a dark exhibition hall with reflective marble flooring.',
      ar: 'مركبة كهربائية فاخرة باللون الشامبين معروضة في بيئة عرض معمارية داكنة ذات أرضية عاكسة.',
    },
    prompt:
      'Champagne electric grand tourer in an elegant dark exhibition environment with glossy black reflective floor.',
  },
  'suite-hybrid': {
    id: 'brand-suite-hybrid',
    slot: 'suite-hybrid',
    vehicleId: null,
    category: 'brand',
    angle: 'editorial',
    src: GENERATED_ASSETS.car06,
    status: 'generated',
    aspectRatio: '3:2',
    alt: {
      en: 'Black luxury hybrid SUV presented under architectural overhead lighting and subtle atmospheric studio haze.',
      ar: 'سيارة دفع رباعي هجينة فاخرة باللون الأسود مع إضاءة معمارية وضباب ضوئي هادئ.',
    },
    prompt:
      'Black premium hybrid SUV with dramatic architectural lighting and subtle atmospheric haze.',
  },
  handover: {
    id: 'brand-handover',
    slot: 'handover',
    vehicleId: null,
    category: 'brand',
    angle: 'editorial',
    src: GENERATED_ASSETS.clientHandover,
    status: 'generated',
    aspectRatio: '3:2',
    alt: {
      en: 'Automotive consultant handing a presentation key box to an Egyptian client beside a dark luxury sedan in the handover suite.',
      ar: 'مستشار المعرض يقدم علبة المفاتيح الجلدية لعميل مصري بابتسامة ترحيبية بجوار سيارة فاخرة في جناح التسليم.',
    },
    prompt:
      'Smiling professional consultant handing car keys to a young Egyptian client in a premium luxury showroom with warm natural hospitality.',
  },
  consultation: {
    id: 'brand-consultation',
    slot: 'consultation',
    vehicleId: null,
    category: 'brand',
    angle: 'editorial',
    src: GENERATED_ASSETS.vipConsultation,
    status: 'generated',
    aspectRatio: '3:2',
    alt: {
      en: 'Soundproof VIP consultation suite with marble table and an older Egyptian couple reviewing leather swatches with an advisor.',
      ar: 'جناح استشارات كبار الشخصيات المعزول صوتياً بطاولة رخامية وزوجين يستعرضان عينات الجلود مع المستشار.',
    },
    prompt:
      'Soundproof VIP consultation suite with premium seating, marble table, and an older couple meeting calmly with an automotive consultant.',
  },
  lounge: {
    id: 'brand-lounge',
    slot: 'lounge',
    vehicleId: null,
    category: 'brand',
    angle: 'editorial',
    src: GENERATED_ASSETS.vipLounge,
    status: 'generated',
    aspectRatio: '3:2',
    alt: {
      en: 'Exclusive private client lounge with cream leather sofas, brass accents, Arabic coffee dallah, and dates overlooking the gallery.',
      ar: 'صالة كبار العملاء الخاصة بأرائك جلدية كريمية وتفاصيل نحاسية وضيافة القهوة العربية والتمور الفاخرة.',
    },
    prompt:
      'Exclusive client lounge with cream sofas, brass details, Arabic coffee dallah, dates, and refreshments.',
  },
  interior: {
    id: 'brand-interior',
    slot: 'interior',
    vehicleId: null,
    category: 'brand',
    angle: 'editorial',
    src: GENERATED_ASSETS.easyDriveCockpit,
    status: 'generated',
    aspectRatio: '4:5',
    alt: {
      en: 'Tailored cream leather cockpit with ergonomic steering wheel and clear digital display guidance.',
      ar: 'مقصورة جلدية كريمية فاخرة بمقود مريح وشاشة رقمية واضحة القراءة.',
    },
    prompt:
      'Cream leather interior with burgundy stitching, brushed metal trim, hand on steering wheel, and soft ambient lighting.',
  },
  'easy-drive': {
    id: 'brand-easy-drive',
    slot: 'easy-drive',
    vehicleId: null,
    category: 'brand',
    angle: 'editorial',
    src: GENERATED_ASSETS.easyDriveCockpit,
    status: 'generated',
    aspectRatio: '3:2',
    alt: {
      en: 'Senior Egyptian driver smiling comfortably inside a cream leather cabin alongside an Easy-Drive specialist.',
      ar: 'سائق من كبار العملاء يبتسم بارتياح داخل مقصورة جلدية كريمية برفقة مستشارة القيادة الميسرة.',
    },
    prompt:
      'Senior driver smiling comfortably inside a premium vehicle with an attentive consultant beside them during a calm test drive.',
  },
  'wheel-detail': {
    id: 'brand-wheel-detail',
    slot: 'wheel-detail',
    vehicleId: null,
    category: 'brand',
    angle: 'editorial',
    src: GENERATED_ASSETS.car09,
    status: 'generated',
    aspectRatio: '16:9',
    alt: {
      en: 'Sculpted alloy wheel and exterior bodywork detail illuminated inside the dark private showroom.',
      ar: 'تفاصيل العجلات المصقولة والهيكل الخارجي تحت الإضاءة الكاشفة داخل المعرض.',
    },
    prompt:
      'Close-up of a premium polished forged alloy wheel under dramatic cool-white lighting with crisp metallic reflections.',
  },
  'about-team': {
    id: 'brand-about-team',
    slot: 'about-team',
    vehicleId: null,
    category: 'brand',
    angle: 'editorial',
    src: GENERATED_ASSETS.vipLounge,
    status: 'generated',
    aspectRatio: '3:2',
    alt: {
      en: 'Nokhbat Alasema private hospitality lounge prepared for client advisory sessions.',
      ar: 'صالة الضيافة الرئيسية في نخبة العاصمة المجهزة لجلسات استشارات العملاء.',
    },
    prompt:
      'Four professional automotive consultants standing together in the luxury cream and burgundy lounge with natural welcoming expressions.',
  },
};

export const ANGLE_META: Array<{
  angle: GalleryAngle;
  labelEn: string;
  labelAr: string;
  shortEn: string;
  shortAr: string;
  aspectRatio: string;
  promptSuffix: string;
}> = [
  {
    angle: 'main-hero',
    labelEn: 'Main Hero',
    labelAr: 'الصورة الرئيسية',
    shortEn: 'Main Hero',
    shortAr: 'الرئيسية',
    aspectRatio: '16:9',
    promptSuffix:
      'low cinematic front three-quarter view centered under cool-white overhead spotlights, glossy black reflective marble floor, silver and subtle champagne gold rim lighting.',
  },
  {
    angle: 'front-view',
    labelEn: 'Front View',
    labelAr: 'الواجهة الأمامية',
    shortEn: 'Front View',
    shortAr: 'أمامي',
    aspectRatio: '16:9',
    promptSuffix:
      'direct symmetrical front view showing signature headlights and grille under dramatic overhead light beams and floor reflections.',
  },
  {
    angle: 'side-view',
    labelEn: 'Side View',
    labelAr: 'المقطع الجانبي',
    shortEn: 'Side View',
    shortAr: 'جانبي',
    aspectRatio: '16:9',
    promptSuffix:
      'complete side profile silhouette showing full wheelbase proportions and alloy wheels on a glossy dark reflective exhibition floor.',
  },
  {
    angle: 'rear-three-quarter',
    labelEn: 'Rear Three-Quarter View',
    labelAr: 'الزاوية الخلفية الثلاثية',
    shortEn: 'Rear 3/4',
    shortAr: 'خلفي مائل',
    aspectRatio: '16:9',
    promptSuffix:
      'rear three-quarter perspective highlighting taillight signature and sculpted rear haunches in a dark charcoal studio.',
  },
  {
    angle: 'rear-view',
    labelEn: 'Rear View',
    labelAr: 'الواجهة الخلفية',
    shortEn: 'Rear View',
    shortAr: 'خلفي',
    aspectRatio: '16:9',
    promptSuffix:
      'direct rear elevation centered beneath a glowing halo spotlight with crisp mirror-like floor reflection.',
  },
  {
    angle: 'interior-view',
    labelEn: 'Interior View',
    labelAr: 'المقصورة الداخلية',
    shortEn: 'Interior',
    shortAr: 'المقصورة',
    aspectRatio: '16:9',
    promptSuffix:
      'interior cockpit view showing dashboard, steering wheel, quilted luxury leather seats, and ambient lighting.',
  },
  {
    angle: 'detail-shot',
    labelEn: 'Detail Shot',
    labelAr: 'لقطة تفصيلية',
    shortEn: 'Detail Shot',
    shortAr: 'تفاصيل',
    aspectRatio: '16:9',
    promptSuffix:
      'macro architectural detail shot of forged alloy wheel, brake caliper, and precision LED headlamp.',
  },
];

// Dedicated per-vehicle gallery photo map (car-01 and car-07 have all 7 angles; all 12 vehicles have main-hero)
const VEHICLE_PHOTO_SETS: Record<string, Partial<Record<GalleryAngle, string>>> = {
  'car-01': {
    'main-hero': GENERATED_ASSETS.car01,
    'front-view': GENERATED_ASSETS.car01Front,
    'side-view': GENERATED_ASSETS.car01Side,
    'rear-three-quarter': GENERATED_ASSETS.car01RearThreeQuarter,
    'rear-view': GENERATED_ASSETS.car01Rear,
    'interior-view': GENERATED_ASSETS.car01Interior,
    'detail-shot': GENERATED_ASSETS.car01Detail,
  },
  'car-02': { 'main-hero': GENERATED_ASSETS.car02 },
  'car-03': { 'main-hero': GENERATED_ASSETS.car03 },
  'car-04': { 'main-hero': GENERATED_ASSETS.car04 },
  'car-05': { 'main-hero': GENERATED_ASSETS.car05 },
  'car-06': { 'main-hero': GENERATED_ASSETS.car06 },
  'car-07': {
    'main-hero': GENERATED_ASSETS.car07,
    'front-view': GENERATED_ASSETS.car07Front,
    'side-view': GENERATED_ASSETS.car07Side,
    'rear-three-quarter': GENERATED_ASSETS.car07RearThreeQuarter,
    'rear-view': GENERATED_ASSETS.car07Rear,
    'interior-view': GENERATED_ASSETS.car07Interior,
    'detail-shot': GENERATED_ASSETS.car07Detail,
  },
  'car-08': { 'main-hero': GENERATED_ASSETS.car08 },
  'car-09': { 'main-hero': GENERATED_ASSETS.car09 },
  'car-10': { 'main-hero': GENERATED_ASSETS.car10 },
  'car-11': { 'main-hero': GENERATED_ASSETS.car11 },
  'car-12': { 'main-hero': GENERATED_ASSETS.car12 },
};

export const VEHICLE_IMAGE_GALLERIES: Record<string, ImageRecord[]> = Object.fromEntries(
  VEHICLES.map((vehicle) => {
    const photoSet = VEHICLE_PHOTO_SETS[vehicle.id] || {};
    const records: ImageRecord[] = ANGLE_META.map((meta) => {
      const src = photoSet[meta.angle] || null;
      return {
        id: `${vehicle.id}-${meta.angle}`,
        slot: `${vehicle.id}-${meta.angle}`,
        vehicleId: vehicle.id,
        category: 'vehicle',
        angle: meta.angle,
        src,
        status: src ? 'generated' : 'studio-plate',
        aspectRatio: meta.aspectRatio,
        alt: {
          en: `${vehicle.year} ${vehicle.model.en} in ${vehicle.specs.exteriorColor.en} — ${meta.labelEn}`,
          ar: `${vehicle.model.ar} ${vehicle.year} باللون ${vehicle.specs.exteriorColor.ar} — ${meta.labelAr}`,
        },
        prompt: `${vehicle.year} ${vehicle.model.en} painted in ${vehicle.specs.exteriorColor.en}, ${meta.promptSuffix} No text, blank plate.`,
      };
    });
    return [vehicle.id, records];
  })
);

export function getVehicleMainImage(vehicleId: string): ImageRecord {
  return VEHICLE_IMAGE_GALLERIES[vehicleId][0];
}

export function getVehicleGallery(vehicleId: string): ImageRecord[] {
  return VEHICLE_IMAGE_GALLERIES[vehicleId] || [];
}

export function getVehiclePhotographedGallery(vehicleId: string): ImageRecord[] {
  const all = VEHICLE_IMAGE_GALLERIES[vehicleId] || [];
  const photos = all.filter((item) => Boolean(item.src));
  return photos.length > 0 ? photos : all.slice(0, 1);
}
