import { format } from "date-fns";
import { inspectionTypeLabel } from "@/lib/status";
import type { Inspection } from "@/components/inspection/InspectionList";

interface StepOverviewProps {
  inspection: Inspection;
}

export default function StepOverview({ inspection }: StepOverviewProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-sm">
        <div>
          <dt className="text-gray-500">Шалгагдагч байгууллага</dt>
          <dd className="mt-1 font-medium text-gray-900">{inspection.inspectedOrg}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Шалгалтын төрөл</dt>
          <dd className="mt-1">
            <span className="px-2 py-0.5 rounded-full text-xs bg-indigo-50 text-indigo-700">
              {inspectionTypeLabel(inspection.type)}
            </span>
          </dd>
        </div>
        <div>
          <dt className="text-gray-500">Шалгалтын сэдэв</dt>
          <dd className="mt-1 text-gray-900">{inspection.subject}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Хугацаа</dt>
          <dd className="mt-1 text-gray-900">
            {format(new Date(inspection.startDate), "yyyy.MM.dd")} –{" "}
            {format(new Date(inspection.endDate), "yyyy.MM.dd")}
          </dd>
        </div>
        <div>
          <dt className="text-gray-500">Ажлын хэсгийн ахлагч</dt>
          <dd className="mt-1 text-gray-900">{inspection.teamLeader}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Нарийн бичгийн дарга</dt>
          <dd className="mt-1 text-gray-900">{inspection.secretary}</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-gray-500">Гишүүд</dt>
          <dd className="mt-1 text-gray-900">{inspection.members.join(", ")}</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-gray-500">Шийдвэрлэлт</dt>
          <dd className="mt-1 text-gray-900">{inspection.resolution}</dd>
        </div>
      </div>
    </div>
  );
}
