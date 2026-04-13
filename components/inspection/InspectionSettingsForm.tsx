import { useFormContext } from "react-hook-form";
import Label from "@/components/ui/Label";
import Input from "@/components/ui/Input";
import DropDownSelect from "@/components/common/DropDownSelect";

const TYPE_OPTIONS = [
  { value: "planned", label: "Төлөвлөгөөт" },
  { value: "unplanned", label: "Төлөвлөгөөт бус" },
  { value: "preventive", label: "Урьдчилан сэргийлэх" },
  { value: "performance", label: "Гүйцэтгэлийн" },
];

export default function InspectionSettingsForm() {
  const { register, setValue, watch, formState: { errors } } = useFormContext();

  return (
    <div className="space-y-4">
      <div>
        <Label required>Шалгагдагч байгууллага, нэгж</Label>
        <Input {...register("inspectedOrg")} error={errors.inspectedOrg?.message as string} />
      </div>
      <div>
        <Label required>Шалгалтын төрөл</Label>
        <DropDownSelect
          options={TYPE_OPTIONS}
          value={watch("type") ?? ""}
          onChange={(v) => setValue("type", v)}
          placeholder="Төрөл сонгох"
        />
      </div>
      <div>
        <Label required>Шалгалтын сэдэв</Label>
        <Input {...register("subject")} error={errors.subject?.message as string} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label required>Эхэлсэн огноо</Label>
          <Input type="date" {...register("startDate")} />
        </div>
        <div>
          <Label required>Дууссан огноо</Label>
          <Input type="date" {...register("endDate")} />
        </div>
      </div>
      <div>
        <Label required>Ажлын хэсгийн ахлагч</Label>
        <Input {...register("teamLeader")} />
      </div>
      <div>
        <Label>Гишүүд (таслалаар тусгаарлах)</Label>
        <Input {...register("membersRaw")} placeholder="Нэр1, Нэр2, ..." />
      </div>
      <div>
        <Label>Нарийн бичгийн дарга</Label>
        <Input {...register("secretary")} />
      </div>
      <div>
        <Label>Шийдвэрлэлт</Label>
        <textarea
          {...register("resolution")}
          rows={2}
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );
}
