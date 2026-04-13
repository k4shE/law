export interface InspectionRecord {
  id: string;
  inspectedOrg: string;
  orgId: string;
  type: "planned" | "unplanned" | "preventive" | "performance";
  subject: string;
  startDate: string;
  endDate: string;
  teamLeader: string;
  members: string[];
  secretary: string;
  violationCount: number;
  violationAmount: number;
  resolution: string;
  year: number;
}

export const MOCK_INSPECTIONS: InspectionRecord[] = [
  {
    id: "ins-1",
    inspectedOrg: "Цагдаагийн ерөнхий газар",
    orgId: "2",
    type: "planned",
    subject: "Санхүүгийн үйл ажиллагааны дотоод хяналт шалгалт",
    startDate: "2026-02-03",
    endDate: "2026-02-21",
    teamLeader: "Б. Цэрэндорж",
    members: ["Г. Наранцэцэг", "О. Батбаяр"],
    secretary: "Т. Мөнхзул",
    violationCount: 2,
    violationAmount: 16_700_000,
    resolution: "Зөрчлийг арилгах тухай актыг бичиж, хариуцлага тооцохыг тус байгууллагад даалгасан.",
    year: 2026,
  },
  {
    id: "ins-2",
    inspectedOrg: "Хил хамгаалах ерөнхий газар",
    orgId: "3",
    type: "planned",
    subject: "Тоног төхөөрөмжийн засвар үйлчилгээний хяналт",
    startDate: "2026-03-05",
    endDate: "2026-03-19",
    teamLeader: "Д. Энхбаяр",
    members: ["Т. Ариунаа", "Н. Батсуурь"],
    secretary: "С. Уянга",
    violationCount: 1,
    violationAmount: 8_750_000,
    resolution: "Зөрчлийг тогтоож, гэрээний нөхцлийг шинэчлэхийг даалгасан.",
    year: 2026,
  },
  {
    id: "ins-3",
    inspectedOrg: "Улсын бүртгэлийн ерөнхий газар",
    orgId: "5",
    type: "preventive",
    subject: "Авлигаас урьдчилан сэргийлэх сургалт, үнэлгээ",
    startDate: "2026-01-17",
    endDate: "2026-01-28",
    teamLeader: "Б. Цэрэндорж",
    members: ["Д. Номин"],
    secretary: "Т. Мөнхзул",
    violationCount: 1,
    violationAmount: 0,
    resolution: "Ажилтнуудын мэдлэг мэдээллийг дээшлүүлэх сургалт зохион байгуулахыг даалгасан.",
    year: 2026,
  },
  {
    id: "ins-4",
    inspectedOrg: "Шүүхийн шийдвэр гүйцэтгэх ерөнхий газар",
    orgId: "4",
    type: "planned",
    subject: "Цалин хөлсний тооцооны хяналт",
    startDate: "2025-11-03",
    endDate: "2025-11-14",
    teamLeader: "Г. Наранцэцэг",
    members: ["О. Батбаяр", "Т. Ариунаа"],
    secretary: "Н. Сансар",
    violationCount: 1,
    violationAmount: 3_600_000,
    resolution: "Илүү олгосон дүнг нөхөн авч, нягтлан бодох систем сайжруулахыг даалгасан.",
    year: 2025,
  },
  {
    id: "ins-5",
    inspectedOrg: "Дотоод хэргийн их сургууль",
    orgId: "9",
    type: "performance",
    subject: "Сургалтын чанарын гүйцэтгэлийн үнэлгээ",
    startDate: "2025-10-06",
    endDate: "2025-10-24",
    teamLeader: "Д. Энхбаяр",
    members: ["Б. Дэлгэрмаа", "О. Батбаяр"],
    secretary: "С. Уянга",
    violationCount: 1,
    violationAmount: 0,
    resolution: "Хөтөлбөрийг зохих журмын дагуу баталгаажуулахыг даалгасан.",
    year: 2025,
  },
];
