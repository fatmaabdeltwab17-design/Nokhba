export type Language = 'ar' | 'en';
export type Theme = 'dark' | 'light';

export type BodyType = 'Sedan' | 'SUV' | 'Coupe' | 'Hatchback';
export type FuelType = 'Petrol' | 'Hybrid' | 'Electric';
export type TransmissionType = 'Automatic' | 'Dual-Clutch' | 'Single-Speed EV';
export type ExhibitStatus = 'New' | 'Certified' | 'Reserved';
export type EasyDriveFeature = 'auto-park' | 'voice-commands' | 'adaptive-controls';

export type GalleryAngle =
  | 'main-hero'
  | 'front-view'
  | 'side-view'
  | 'rear-three-quarter'
  | 'rear-view'
  | 'interior-view'
  | 'detail-shot';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface VehicleSpecifications {
  engine: LocalizedText;
  horsepower: number;
  transmission: LocalizedText;
  transmissionType: TransmissionType;
  fuel: LocalizedText;
  fuelType: FuelType;
  mileageKm: number;
  exteriorColor: LocalizedText;
  exteriorColorHex: string;
  interiorTrim: LocalizedText;
}

export interface VehicleFeatures {
  safety: { ar: string[]; en: string[] };
  comfort: { ar: string[]; en: string[] };
  smartAssist: { ar: string[]; en: string[] };
  exterior: { ar: string[]; en: string[] };
}

export interface Vehicle {
  id: string;
  slug: string;
  marque: string;
  model: LocalizedText;
  year: 2026 | 2027;
  bodyType: BodyType;
  priceEgp: number;
  status: ExhibitStatus;
  featuredOnHome: boolean;
  shortDescription: LocalizedText;
  curatorialNote: LocalizedText;
  easyDriveFeatures: EasyDriveFeature[];
  specs: VehicleSpecifications;
  features: VehicleFeatures;
}

export interface ImageRecord {
  id: string;
  slot: string;
  vehicleId: string | null;
  category: 'brand' | 'vehicle';
  angle: GalleryAngle | 'editorial';
  src: string | null;
  status: 'generated' | 'studio-plate';
  aspectRatio: string;
  alt: LocalizedText;
  prompt: string;
}

export interface MarqueInfo {
  id: string;
  name: string;
  arabicName: string;
  origin: LocalizedText;
  wordmarkStyle: 'serif' | 'sans' | 'geometric';
  description: LocalizedText;
}
