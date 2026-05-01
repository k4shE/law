import { useFormContext } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import Label from "@/components/ui/Label";
import Input from "@/components/ui/Input";
import { listOrganizations } from "@/lib/services/organization.service";
import { YEAR_OPTIONS } from "@/lib/filter-store";
import FormSection, { FormGrid } from "@/components/common/FormSection";

export default function ViolationSettingsForm() {
  const { register, formState: { errors } } = useFormContext();

  const { data: orgs = [] } = useQuery({
    queryKey: ["organizations"],
    queryFn: () => listOrganizations(),
    staleTime: Infinity,
  });

  return (
    <>
      <FormSection title="Үндсэн мэдээлэл" first>
        <FormGrid>
          <div>
            <Label required>Байгууллага</Label>
            <select {...register("orgId", { required: true })} className="field-select">
              <option value="">— сонгох —</option>
              {orgs.map((o) => (
                <option key={o.id} value={o.id}>{o.name}</option>
              ))}
            </select>
            {errors.orgId && (
              <p style={{ fontSize: 12, color: "var(--color-danger)", marginTop: 4 }}>
                Байгууллага сонгоно уу
              </p>
            )}
          </div>
          <div>
            <Label required>Он</Label>
            <select {...register("year", { required: true, valueAsNumber: true })} className="field-select">
              <option value="">— сонгох —</option>
              {YEAR_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            {errors.year && (
              <p style={{ fontSize: 12, color: "var(--color-danger)", marginTop: 4 }}>
                Он сонгоно уу
              </p>
            )}
          </div>
        </FormGrid>

        <FormGrid>
          <div>
            <Label required>Албан тушаал</Label>
            <Input
              {...register("offenderPosition", { required: true })}
              error={errors.offenderPosition?.message as string}
              placeholder="Албан тушаал"
            />
          </div>
          <div>
            <Label required>Овог нэр</Label>
            <Input
              {...register("offenderName", { required: true })}
              error={errors.offenderName?.message as string}
              placeholder="Овог нэр"
            />
          </div>
        </FormGrid>
      </FormSection>

      <FormSection title="Зөрчлийн агуулга">
        <div>
          <Label required>Алдаа, зөрчлийн товч агуулга</Label>
          <textarea
            {...register("summary", { required: true })}
            rows={3}
            className="field-textarea"
            placeholder="Зөрчлийн агуулга"
          />
          {errors.summary && (
            <p style={{ fontSize: 12, color: "var(--color-danger)", marginTop: 4 }}>
              Агуулга оруулна уу
            </p>
          )}
        </div>
        <div>
          <Label>Мөнгөн дүн (₮)</Label>
          <Input type="number" {...register("amount", { valueAsNumber: true })} placeholder="0" />
        </div>
      </FormSection>

      <FormSection title="Хууль зүйн үндэслэл">
        <FormGrid>
          <div>
            <Label required>Зөрчигдсөн хууль тогтоомж, эрх зүйн актын нэр</Label>
            <Input
              {...register("violatedLaw", { required: true })}
              error={errors.violatedLaw?.message as string}
              placeholder="Хуулийн нэр"
            />
          </div>
          <div>
            <Label required>Зүйл, хэсэг, заалт</Label>
            <Input
              {...register("article", { required: true })}
              error={errors.article?.message as string}
              placeholder="Зүйл, хэсэг"
            />
          </div>
        </FormGrid>
      </FormSection>

      <FormSection title="Нэмэлт">
        <div>
          <Label>Шалгагдагч байгууллагын санал, тайлбар</Label>
          <textarea {...register("orgComment")} rows={2} className="field-textarea" />
        </div>
        <div>
          <Label>Шийдвэрлэх арга хэмжээний санал</Label>
          <textarea {...register("proposedAction")} rows={2} className="field-textarea" />
        </div>
      </FormSection>
    </>
  );
}
