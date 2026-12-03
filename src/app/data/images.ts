import type { L } from './types';

/**
 * Documentary photographs. Every entry was checked on its Wikimedia Commons file page
 * (licence, author, original source) — fields are copied from that page, never invented.
 * Files are re-encoded to WebP at 800 and 1600 px wide in /public/images.
 */
export interface Photo {
  /** file stem in /public/images: `${file}-800.webp`, `${file}-1600.webp` */
  file: string;
  w: number;
  h: number;
  alt: L;
  /** author / photographer exactly as stated on the file page */
  author: string;
  licence: string;
  licenceUrl: string | null;
  /** Wikimedia Commons file page */
  page: string;
  /** original publisher when stated (NASA, ESO, CERN…) */
  via?: string;
}

export const PHOTOS: Record<string, Photo> = {
  'iphone': {
    file: 'iphone', w: 1600, h: 1071,
    alt: { fr: 'Steve Jobs sur scène devant l’écran « iPhone » lors de la présentation de 2007', en: 'Steve Jobs on stage in front of the “iPhone” screen at the 2007 presentation' },
    author: 'Blake Patterson',
    licence: 'CC BY 2.0', licenceUrl: 'https://creativecommons.org/licenses/by/2.0/',
    page: 'https://commons.wikimedia.org/wiki/File:Steve_Jobs_presents_iPhone.jpg',
  },
  'mpesa': {
    file: 'mpesa', w: 1600, h: 1067,
    alt: { fr: 'Une boutique d’agent M-Pesa aux couleurs vives à Nairobi, au Kenya', en: 'A brightly painted M-Pesa agent shop in Nairobi, Kenya' },
    author: 'Fiona Graham',
    licence: 'CC BY-SA 2.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    page: 'https://commons.wikimedia.org/wiki/File:M-PESA_mobile_money_and_Equity_agent,_Nairobi,_Kenya.jpg',
  },
  'crispr': {
    file: 'crispr', w: 1280, h: 1280,
    alt: { fr: 'Structure cristalline de la protéine Cas9 liée à son ARN guide et à l’ADN cible', en: 'Crystal structure of the Cas9 protein bound to its guide RNA and target DNA' },
    author: 'Hiroshi Nishimasu, F. Ann Ran, Patrick D. Hsu, Silvana Konermann, Soraya I. Shehata, Naoshi Dohmae, Ryuichiro Ishitani, Feng Zhang, Osamu Nureki', via: 'Cell (2014)',
    licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    page: 'https://commons.wikimedia.org/wiki/File:Crystal_Structure_of_Cas9_in_Complex_with_Guide_RNA_and_Target_DNA.jpg',
  },
  'mrna': {
    file: 'mrna', w: 1600, h: 1200,
    alt: { fr: 'Deux flacons du vaccin à ARNm Pfizer-BioNTech contre la COVID-19 posés sur une table', en: 'Two vials of the Pfizer-BioNTech COVID-19 mRNA vaccine on a table' },
    author: 'Kalman Slater',
    licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    page: 'https://commons.wikimedia.org/wiki/File:Pfizer_COVID-19_vaccine_for_ages_5_to_11_years.jpg',
  },
  'casgevy': {
    file: 'casgevy', w: 1280, h: 853,
    alt: { fr: 'Frottis sanguin au microscope montrant des globules rouges déformés par la drépanocytose', en: 'Blood smear under the microscope showing red cells deformed by sickle cell disease' },
    author: 'Ed Uthman',
    licence: 'CC BY 2.0', licenceUrl: 'https://creativecommons.org/licenses/by/2.0/',
    page: 'https://commons.wikimedia.org/wiki/File:Sickle_Cell_Anemia_(5610746554).jpg',
  },
  'higgs': {
    file: 'higgs', w: 1600, h: 1024,
    alt: { fr: 'Collision proton-proton enregistrée par le détecteur CMS du CERN en 2012, candidate à un boson de Higgs', en: 'Proton–proton collision recorded by CERN’s CMS detector in 2012, a Higgs boson candidate' },
    author: 'CMS Collaboration; Thomas McCauley; Lucas Taylor', via: 'CERN',
    licence: 'CC BY 4.0', licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
    page: 'https://commons.wikimedia.org/wiki/File:CMS-PHO-EVENTS-2012-007-1.png',
  },
  'gravitational-waves': {
    file: 'gravitational-waves', w: 1600, h: 1067,
    alt: { fr: 'Vue aérienne de l’observatoire LIGO de Hanford et de ses longs bras dans le désert', en: 'Aerial view of the LIGO Hanford observatory and its long arms in the desert' },
    author: 'LIGO Laboratory',
    licence: 'Public domain', licenceUrl: null,
    page: 'https://commons.wikimedia.org/wiki/File:LIGO_Hanford_aerial_05.jpg',
  },
  'black-hole-image': {
    file: 'black-hole-image', w: 1600, h: 1600,
    alt: { fr: 'Première image d’un trou noir : un anneau orange lumineux autour d’une ombre sombre, au cœur de la galaxie M87', en: 'First image of a black hole: a bright orange ring around a dark shadow at the centre of galaxy M87' },
    author: 'Event Horizon Telescope', via: 'ESO',
    licence: 'CC BY 4.0', licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
    page: 'https://commons.wikimedia.org/wiki/File:Black_hole_-_Messier_87_crop_max_res.jpg',
  },
  'ingenuity': {
    file: 'ingenuity', w: 1600, h: 1192,
    alt: { fr: 'L’hélicoptère Ingenuity posé sur le sol rocheux de Mars, photographié par le rover Perseverance', en: 'The Ingenuity helicopter standing on the rocky ground of Mars, photographed by the Perseverance rover' },
    author: 'NASA/JPL-Caltech/ASU/Simeon Schmauß',
    licence: 'CC BY 2.0', licenceUrl: 'https://creativecommons.org/licenses/by/2.0/',
    page: 'https://commons.wikimedia.org/wiki/File:NASA%27s_Ingenuity_helicopter_on_Mars_by_Perseverance_Mastcam-Z,_Sol_768_(53475637956).jpg',
  },
  'webb': {
    file: 'webb', w: 1600, h: 1065,
    alt: { fr: 'Segments dorés du miroir principal du télescope James Webb dans une chambre d’essai de la NASA', en: 'Gold segments of the James Webb telescope’s primary mirror in a NASA test chamber' },
    author: 'NASA/MSFC/David Higginbotham',
    licence: 'Public domain', licenceUrl: null,
    page: 'https://commons.wikimedia.org/wiki/File:James_Webb_Primary_Mirror.jpg',
  },
  'dart': {
    file: 'dart', w: 1280, h: 1284,
    alt: { fr: 'La surface rocailleuse de l’astéroïde Dimorphos, vue par la sonde DART quelques secondes avant l’impact', en: 'The boulder-strewn surface of asteroid Dimorphos, seen by the DART spacecraft seconds before impact' },
    author: 'NASA/Johns Hopkins APL',
    licence: 'Public domain', licenceUrl: null,
    page: 'https://commons.wikimedia.org/wiki/File:Dimorphos_from_DART_aprox._3_sec_before_impact.jpg',
  },
  'chandrayaan-3': {
    file: 'chandrayaan-3', w: 1280, h: 899,
    alt: { fr: 'L’atterrisseur Vikram de Chandrayaan-3 posé sur le sol lunaire près du pôle Sud', en: 'Chandrayaan-3’s Vikram lander on the lunar surface near the south pole' },
    author: 'ISRO/Simeon Schmauß',
    licence: 'CC BY 2.0', licenceUrl: 'https://creativecommons.org/licenses/by/2.0/',
    page: 'https://commons.wikimedia.org/wiki/File:Chandrayaan_3_Vikram_lander_stereo_(53167467822)_crop.png',
  },
  'artemis-ii': {
    file: 'artemis-ii', w: 1600, h: 979,
    alt: { fr: 'Décollage de la fusée SLS de la mission Artemis II depuis le centre spatial Kennedy', en: 'Launch of the Artemis II SLS rocket from Kennedy Space Center' },
    author: 'NASA HQ Photo', via: 'NASA',
    licence: 'Public domain', licenceUrl: null,
    page: 'https://commons.wikimedia.org/wiki/File:Artemis_II_Launch_(NHQ202604010307).jpg',
  },
  'perovskite': {
    file: 'perovskite', w: 1600, h: 1349,
    alt: { fr: 'Une main gantée tient une cellule solaire en pérovskite au laboratoire NREL', en: 'A gloved hand holds a perovskite solar cell at the NREL laboratory' },
    author: 'Dennis Schroeder / National Renewable Energy Laboratory',
    licence: 'Public domain', licenceUrl: null,
    page: 'https://commons.wikimedia.org/wiki/File:Perovskite_solar_cell.jpg',
  },
  'fusion-ignition': {
    file: 'fusion-ignition', w: 1600, h: 1065,
    alt: { fr: 'Intérieur de la chambre d’expérience du National Ignition Facility, où convergent les lasers', en: 'Inside the National Ignition Facility’s target chamber, where the lasers converge' },
    author: 'Lawrence Livermore National Security',
    licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    page: 'https://commons.wikimedia.org/wiki/File:National_Ignition_Facility%27s_target_chamber.jpg',
  },
};
