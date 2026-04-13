export interface InspectionPlanRecord {
  id: string;
  number: string;
  category: "planned" | "unplanned" | "preventive" | "performance";
  subject: string;
  scope: string;
  startDate: string;
  endDate: string;
  responsibleUnit: string;
  note?: string;
  orgId: string;
  year: number;
  completionPct: number;
}

export const MOCK_INSPECTION_PLANS: InspectionPlanRecord[] = [
  {
    id: "ip-1", number: "1.1", category: "planned",
    subject: "Нийтийн хэг дэг журмын хяналт",
    scope: "Цагдаагийн ерөнхий газарт харьяалагдах нэгжүүдийн үйл ажиллагаа",
    startDate: "2026-02-01", endDate: "2026-02-28",
    responsibleUnit: "Хяналт шалгалтын хэлтэс",
    orgId: "2", year: 2026, completionPct: 100,
  },
  {
    id: "ip-2", number: "1.2", category: "planned",
    subject: "Санхүүгийн зарцуулалтын хяналт",
    scope: "Хил хамгаалах ерөнхий газрын санхүүгийн үйл ажиллагаа, тайлан",
    startDate: "2026-03-01", endDate: "2026-03-31",
    responsibleUnit: "Санхүүгийн хяналтын хэлтэс",
    orgId: "3", year: 2026, completionPct: 75,
  },
  {
    id: "ip-3", number: "1.3", category: "planned",
    subject: "Хүний нөөцийн бодлого хэрэгжилт",
    scope: "Шүүхийн шийдвэр гүйцэтгэх ерөнхий газрын кадрын бодлого",
    startDate: "2026-04-01", endDate: "2026-04-30",
    responsibleUnit: "Хяналт шалгалтын хэлтэс",
    orgId: "4", year: 2026, completionPct: 0,
  },
  {
    id: "ip-4", number: "2.1", category: "preventive",
    subject: "Авлига, ашиг сонирхлын зөрчлөөс урьдчилан сэргийлэх",
    scope: "Улсын бүртгэлийн ерөнхий газрын нэгж, ажилтнуудын дунд хийх сургалт, үнэлгээ",
    startDate: "2026-01-15", endDate: "2026-01-31",
    responsibleUnit: "Авлигын эсрэг нэгж",
    note: "Авлигатай тэмцэх газрын зөвлөмжийн дагуу",
    orgId: "5", year: 2026, completionPct: 100,
  },
  {
    id: "ip-5", number: "2.2", category: "preventive",
    subject: "Мэдээллийн аюулгүй байдлын хяналт",
    scope: "Гадаадын иргэн, харьяатын газрын мэдээллийн сангийн аюулгүй байдал",
    startDate: "2026-05-01", endDate: "2026-05-31",
    responsibleUnit: "Мэдээллийн технологийн хэлтэс",
    orgId: "6", year: 2026, completionPct: 0,
  },
  {
    id: "ip-6", number: "3.1", category: "performance",
    subject: "Гүйцэтгэлийн үнэлгээний хяналт",
    scope: "Шүүхийн шинжилгээний ерөнхий газрын жилийн гүйцэтгэлийн тайланд хяналт",
    startDate: "2026-03-15", endDate: "2026-04-15",
    responsibleUnit: "Гүйцэтгэлийн үнэлгээний нэгж",
    orgId: "7", year: 2026, completionPct: 50,
  },
  {
    id: "ip-7", number: "3.2", category: "performance",
    subject: "Архивын үйл ажиллагааны үнэлгээ",
    scope: "Архивын ерөнхий газрын баримт бичгийн хадгалалт, хамгаалалт",
    startDate: "2026-06-01", endDate: "2026-06-30",
    responsibleUnit: "Хяналт шалгалтын хэлтэс",
    orgId: "8", year: 2026, completionPct: 0,
  },
  {
    id: "ip-8", number: "1.1", category: "planned",
    subject: "Сургалтын чанарын хяналт",
    scope: "Дотоод хэргийн их сургуулийн боловсролын стандарт хэрэгжилт",
    startDate: "2025-10-01", endDate: "2025-10-31",
    responsibleUnit: "Хяналт шалгалтын хэлтэс",
    orgId: "9", year: 2025, completionPct: 100,
  },
  {
    id: "ip-9", number: "1.2", category: "planned",
    subject: "Эмнэлгийн үйлчилгээний хяналт",
    scope: "Нэгдсэн эмнэлгийн тусламж, үйлчилгээний чанар, хүртээмж",
    startDate: "2025-09-01", endDate: "2025-09-30",
    responsibleUnit: "Эрүүл мэндийн хяналтын нэгж",
    orgId: "10", year: 2025, completionPct: 100,
  },
];
