import type { Organization } from "@/components/organization/OrganizationList";

export const MOCK_ORGANIZATIONS: Organization[] = [
  { id: "1",  name: "Хууль зүй дотоод хэргийн яам",                    code: "ХЗДХЯ", type: "Яам",                      contactEmail: "info@mojha.gov.mn",     active: true  },
  { id: "2",  name: "Цагдаагийн ерөнхий газар",                         code: "ЦЕГ",   type: "Агентлаг",                 contactEmail: "info@police.gov.mn",    active: true  },
  { id: "3",  name: "Хил хамгаалах ерөнхий газар",                      code: "ХХЕГ",  type: "Агентлаг",                 contactEmail: "info@border.gov.mn",    active: true  },
  { id: "4",  name: "Шүүхийн шийдвэр гүйцэтгэх ерөнхий газар",         code: "ШШГЕГ", type: "Агентлаг",                 contactEmail: "info@shuuh.gov.mn",     active: true  },
  { id: "5",  name: "Улсын бүртгэлийн ерөнхий газар",                   code: "УБЕГ",  type: "Агентлаг",                 contactEmail: "info@burtgel.gov.mn",   active: true  },
  { id: "6",  name: "Гадаадын иргэн, харьяатын газар",                  code: "ГИХГ",  type: "Газар",                    contactEmail: "info@immigration.gov.mn",active: true },
  { id: "7",  name: "Шүүхийн шинжилгээний ерөнхий газар",               code: "ШШЕГ",  type: "Агентлаг",                 contactEmail: "info@forensic.gov.mn",  active: true  },
  { id: "8",  name: "Архивын ерөнхий газар",                             code: "АЕГ",   type: "Агентлаг",                 contactEmail: "info@archives.gov.mn",  active: true  },
  { id: "9",  name: "Дотоод хэргийн их сургууль",                       code: "ДХИС",  type: "Боловсролын байгууллага",  contactEmail: "info@dkhis.edu.mn",     active: true  },
  { id: "10", name: "Төрийн тусгай албан хаагчдын нэгдсэн эмнэлэг",    code: "ТТАНЭ", type: "Эмнэлэг",                  contactEmail: "info@hospital.gov.mn",  active: true  },
  { id: "11", name: "Хууль зүйн үндэсний хүрээлэн",                     code: "ХЗҮХ",  type: "Хүрээлэн",                 contactEmail: "info@lri.gov.mn",       active: true  },
  { id: "12", name: "Хууль зүйн туслалцааны төв",                       code: "ХЗТТ",  type: "Төв",                      contactEmail: "info@legalaid.gov.mn",  active: false },
];
