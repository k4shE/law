import { useFormContext } from "react-hook-form";
import Label from "@/components/ui/Label";
import Input from "@/components/ui/Input";
import DropDownSelect from "@/components/common/DropDownSelect";

const CATEGORY_OPTIONS = [
  { value: "planned", label: "Төлөвлөгөөт" },
  { value: "unplanned", label: "Төлөвлөгөөт бус" },
  { value: "preventive", label: "Урьдчилан сэргийлэх" },
  { value: "performance", label: "Гүйцэтгэлийн" },
];

export default function InspectionPlanSettingsForm() {
  const { register, setValue, watch, formState: { errors } } = useFormContext();

  return (
    <div className="space-y-4">
      <div>
        <Label required>Ангилал</Label>
        <DropDownSelect
          options={CATEGORY_OPTIONS}
          value={watch("category") ?? ""}
          onChange={(v) => setValue("category", v)}
          placeholder="Ангилал сонгох"
        />
      </div>
      <div>
        <Label required>Сэдвийн нэр</Label>
        <Input {...register("subject")} error={errors.subject?.message as string} />
      </div>
      <div>
        <Label required>Хамрах хүрээ</Label>
        <textarea
          {...register("scope")}
          rows={3}
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label required>Эхлэх огноо</Label>
          <Input type="date" {...register("startDate")} />
        </div>
        <div>
          <Label required>Дуусах огноо</Label>
          <Input type="date" {...register("endDate")} />
        </div>
      </div>
      <div>
        <Label required>Хариуцах нэгж</Label>
        <Input {...register("responsibleUnit")} error={errors.responsibleUnit?.message as string} />
      </div>
      <div>
        <Label>Тайлбар, үндэслэл</Label>
        <textarea
          {...register("note")}
          rows={2}
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );
}
