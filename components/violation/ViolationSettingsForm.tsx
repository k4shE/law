import { useFormContext } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import Label from "@/components/ui/Label";
import Input from "@/components/ui/Input";
import { listOrganizations } from "@/lib/services/organization.service";
import { YEAR_OPTIONS } from "@/lib/filter-store";

export default function ViolationSettingsForm() {
  const { register, formState: { errors } } = useFormContext();

  const { data: orgs = [] } = useQuery({
    queryKey: ["organizations"],
    queryFn: () => listOrganizations(),
    staleTime: Infinity,
  });

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label required>Байгууллага</Label>
          <select
            {...register("orgId", { required: true })}
            className="w-full h-10 px-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">— сонгох —</option>
            {orgs.map((o) => (
              <option key={o.id} value={o.id}>{o.name}</option>
            ))}
          </select>
          {errors.orgId && <p className="text-xs text-red-500 mt-1">Байгууллага сонгоно уу</p>}
        </div>
        <div>
          <Label required>Он</Label>
          <select
            {...register("year", { required: true, valueAsNumber: true })}
            className="w-full h-10 px-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">— сонгох —</option>
            {YEAR_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          {errors.year && <p className="text-xs text-red-500 mt-1">Он сонгоно уу</p>}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label required>Албан тушаал</Label>
          <Input {...register("offenderPosition", { required: true })} error={errors.offenderPosition?.message as string} />
        </div>
        <div>
          <Label required>Овог нэр</Label>
          <Input {...register("offenderName", { required: true })} error={errors.offenderName?.message as string} />
        </div>
      </div>
      <div>
        <Label required>Алдаа, зөрчлийн товч агуулга</Label>
        <textarea
          {...register("summary", { required: true })}
          rows={3}
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.summary && <p className="text-xs text-red-500 mt-1">Агуулга оруулна уу</p>}
      </div>
      <div>
        <Label>Мөнгөн дүн (₮)</Label>
        <Input type="number" {...register("amount", { valueAsNumber: true })} />
      </div>
      <div>
        <Label required>Зөрчигдсөн хууль тогтоомж, эрх зүйн актын нэр</Label>
        <Input {...register("violatedLaw", { required: true })} error={errors.violatedLaw?.message as string} />
      </div>
      <div>
        <Label required>Зүйл, хэсэг, заалт</Label>
        <Input {...register("article", { required: true })} error={errors.article?.message as string} />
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
