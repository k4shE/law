import { useFormContext } from "react-hook-form";
import Label from "@/components/ui/Label";
import Input from "@/components/ui/Input";

export default function ViolationSettingsForm() {
  const { register, formState: { errors } } = useFormContext();

  return (
    <div className="space-y-4">
      <div>
        <Label required>Шалгагдагч байгууллага, нэгж</Label>
        <Input {...register("inspectedOrg")} error={errors.inspectedOrg?.message as string} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label required>Албан тушаал</Label>
          <Input {...register("offenderPosition")} />
        </div>
        <div>
          <Label required>Овог нэр</Label>
          <Input {...register("offenderName")} />
        </div>
      </div>
      <div>
        <Label required>Алдаа, зөрчлийн товч агуулга</Label>
        <textarea
          {...register("summary")}
          rows={3}
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div>
        <Label required>Мөнгөн дүн (₮)</Label>
        <Input type="number" {...register("amount", { valueAsNumber: true })} />
      </div>
      <div>
        <Label required>Зөрчигдсэн хууль тогтоомж, эрх зүйн актын нэр</Label>
        <Input {...register("violatedLaw")} />
      </div>
      <div>
        <Label>Зүйл, хэсэг, заалт</Label>
        <Input {...register("article")} />
      </div>
      <div>
        <Label>Шалгагдагч байгууллагын санал, тайлбар</Label>
        <textarea
          {...register("orgComment")}
          rows={2}
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div>
        <Label>Шийдвэрлэх арга хэмжээний санал</Label>
        <textarea
          {...register("proposedAction")}
          rows={2}
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );
}
