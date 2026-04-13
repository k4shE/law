export interface ViolationRecord {
  id: string;
  inspectedOrg: string;
  orgId: string;
  offenderPosition: string;
  offenderName: string;
  summary: string;
  amount: number;
  violatedLaw: string;
  article: string;
  orgComment: string;
  proposedAction: string;
  teamComment: string;
  inspectionId?: string;
  year: number;
}

export const MOCK_VIOLATIONS: ViolationRecord[] = [
  {
    id: "v-1",
    inspectedOrg: "Цагдаагийн ерөнхий газар",
    orgId: "2",
    offenderPosition: "Дарга",
    offenderName: "Д. Болдбаатар",
    summary: "Тендер шалгаруулалтыг журмын дагуу явуулаагүй, гэрээ байгуулсан",
    amount: 12_500_000,
    violatedLaw: "Төрийн болон орон нутгийн өмчийн хөрөнгөөр бараа, ажил, үйлчилгээ худалдан авах тухай хууль",
    article: "Зүйл 45, хэсэг 3",
    orgComment: "Яаралтай шаардлагатай байсан тул журмыг чанд дагаж мөрдөх боломжгүй байсан",
    proposedAction: "Торгууль ногдуулж, дахин тендер зарлах",
    teamComment: "Үндэслэл хангалтгүй. Зохих журмыг дагах боломжтой байсан.",
    inspectionId: "ins-1",
    year: 2026,
  },
  {
    id: "v-2",
    inspectedOrg: "Цагдаагийн ерөнхий газар",
    orgId: "2",
    offenderPosition: "Санхүүгийн дарга",
    offenderName: "Г. Энхтуяа",
    summary: "Урьдчилгаа төлбөрийг тайлагнаагүй, актлагдаагүй зардал",
    amount: 4_200_000,
    violatedLaw: "Нягтлан бодох бүртгэлийн тухай хууль",
    article: "Зүйл 12, хэсэг 1",
    orgComment: "Тайлагнах хугацаанд ажилтан чөлөөтэй байсан",
    proposedAction: "Тайлагнах, нөхөн төлүүлэх",
    teamComment: "Хариуцлага тооцохыг зөвлөж байна.",
    inspectionId: "ins-1",
    year: 2026,
  },
  {
    id: "v-3",
    inspectedOrg: "Хил хамгаалах ерөнхий газар",
    orgId: "3",
    offenderPosition: "Байгууллагын дарга",
    offenderName: "Б. Мөнхбат",
    summary: "Хилийн боомтын тоног төхөөрөмжийг хугацаанд нь засвар үйлчилгээ хийлгээгүй",
    amount: 8_750_000,
    violatedLaw: "Хил хамгаалах тухай хууль",
    article: "Зүйл 28, хэсэг 2",
    orgComment: "Нийлүүлэгч компани хугацаа хойшлуулсан",
    proposedAction: "Нийлүүлэгчид торгууль ногдуулж, яаралтай засвар хийлгэх",
    teamComment: "Гэрээнд хариуцлагын заалт тусгаагүй байсан нь дутагдалтай.",
    inspectionId: "ins-2",
    year: 2026,
  },
  {
    id: "v-4",
    inspectedOrg: "Улсын бүртгэлийн ерөнхий газар",
    orgId: "5",
    offenderPosition: "Мэдээллийн технологийн мэргэжилтэн",
    offenderName: "О. Ганбаяр",
    summary: "Иргэний бүртгэлийн системийн нэвтрэх эрхийг зөвшөөрөлгүй хуваалцсан",
    amount: 0,
    violatedLaw: "Кибер аюулгүй байдлын тухай хууль",
    article: "Зүйл 19, хэсэг 4",
    orgComment: "Техникийн яаралтай нөхцөл байдлаас болж хуваалцах шаардлага гарсан",
    proposedAction: "Сахилгын шийтгэл, эрхийн тохиргоог шинэчлэх",
    teamComment: "Нарийн процедур зөрчигдсөн. Хариуцлага тооцохыг шаардана.",
    year: 2026,
  },
  {
    id: "v-5",
    inspectedOrg: "Шүүхийн шийдвэр гүйцэтгэх ерөнхий газар",
    orgId: "4",
    offenderPosition: "Нягтлан бодогч",
    offenderName: "Н. Сүрэнхорлоо",
    summary: "Ажилтнуудын цалин хөлс тооцоход алдаа гарч, илүү олгосон",
    amount: 3_600_000,
    violatedLaw: "Нягтлан бодох бүртгэлийн тухай хууль",
    article: "Зүйл 15, хэсэг 2",
    orgComment: "Программ хангамжийн алдааны улмаас гарсан",
    proposedAction: "Илүү олгосон дүнг буцаан нөхөн авах",
    teamComment: "Хянах систем байгуулах шаардлагатай.",
    year: 2025,
  },
  {
    id: "v-6",
    inspectedOrg: "Дотоод хэргийн их сургууль",
    orgId: "9",
    offenderPosition: "Тэнхимийн эрхлэгч",
    offenderName: "Д. Отгонбаяр",
    summary: "Сургалтын хөтөлбөрийг зөвшөөрөлгүй өөрчилсөн",
    amount: 0,
    violatedLaw: "Боловсролын тухай хууль",
    article: "Зүйл 33, хэсэг 1",
    orgComment: "Практик хэрэгцээнд нийцүүлэн өөрчилсөн",
    proposedAction: "Зөвшөөрлийн дагуу дахин батлуулах",
    teamComment: "Журмын дагуу баталгаажуулах шаардлагатай.",
    year: 2025,
  },
];
