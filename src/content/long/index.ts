import { EXPANDED } from "./expanded";
import L0 from "./amity-toshkent";
import L1 from "./cefr-sertifikat";
import L2 from "./common-app-essay";
import L3 from "./common-app";
import L4 from "./duolingo-english-test";
import L5 from "./early-decision-early-action";
import L6 from "./el-yurt-umidi";
import L7 from "./extracurricular";
import L8 from "./grant-scholarship-financial-aid-farqi";
import L9 from "./green-card-dv-lottery";
import L10 from "./green-card-natijalari";
import L11 from "./green-card-yutgandan-keyin";
import L12 from "./harvard-ga-kirish";
import L13 from "./idp-va-british-council-ielts";
import L14 from "./ielts-listening";
import L15 from "./ielts-necha-ball-kerak";
import L16 from "./ielts-tayyorgarlik-rejasi";
import L17 from "./ielts-toefl-duolingo-farqi";
import L18 from "./ielts-writing-task-1";
import L19 from "./inha-universiteti";
import L20 from "./magistratura-grant";
import L21 from "./mdis-toshkent";
import L22 from "./milliy-sertifikat";
import L23 from "./mit-ga-kirish";
import L24 from "./multilevel-imtihon";
import L25 from "./oxford-ga-kirish";
import L26 from "./past-gpa-bilan-kuchli-universitet";
import L27 from "./qs-ranking";
import L28 from "./sat-ball-qancha-kerak";
import L29 from "./toefl-ibt";
import L30 from "./topik";
import L31 from "./turkiye-burslari";
import L32 from "./ucas";
import L33 from "./ucl-ga-kirish";
import L34 from "./universitet-grantlari";
import L35 from "./universitet-intervyusi";
import L36 from "./universitet-tanlash-reach-target-safe";
import L37 from "./webster-toshkent";
import L38 from "./westminster-toshkent";
import L39 from "./yonsei-universiteti";

export type Long = {
  upd: string;
  uz: { t?: string; d?: string; b: string };
  ru: { t?: string; d?: string; b: string };
};

const BASE_LONG: Record<string, Long> = {
  "amity-toshkent": L0,
  "cefr-sertifikat": L1,
  "common-app-essay": L2,
  "common-app": L3,
  "duolingo-english-test": L4,
  "early-decision-early-action": L5,
  "el-yurt-umidi": L6,
  "extracurricular": L7,
  "grant-scholarship-financial-aid-farqi": L8,
  "green-card-dv-lottery": L9,
  "green-card-natijalari": L10,
  "green-card-yutgandan-keyin": L11,
  "harvard-ga-kirish": L12,
  "idp-va-british-council-ielts": L13,
  "ielts-listening": L14,
  "ielts-necha-ball-kerak": L15,
  "ielts-tayyorgarlik-rejasi": L16,
  "ielts-toefl-duolingo-farqi": L17,
  "ielts-writing-task-1": L18,
  "inha-universiteti": L19,
  "magistratura-grant": L20,
  "mdis-toshkent": L21,
  "milliy-sertifikat": L22,
  "mit-ga-kirish": L23,
  "multilevel-imtihon": L24,
  "oxford-ga-kirish": L25,
  "past-gpa-bilan-kuchli-universitet": L26,
  "qs-ranking": L27,
  "sat-ball-qancha-kerak": L28,
  "toefl-ibt": L29,
  "topik": L30,
  "turkiye-burslari": L31,
  "ucas": L32,
  "ucl-ga-kirish": L33,
  "universitet-grantlari": L34,
  "universitet-intervyusi": L35,
  "universitet-tanlash-reach-target-safe": L36,
  "webster-toshkent": L37,
  "westminster-toshkent": L38,
  "yonsei-universiteti": L39,
};

export const LONG: Record<string, Long> = { ...BASE_LONG, ...EXPANDED };
