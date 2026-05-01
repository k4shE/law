import { useFormContext } from "react-hook-form";
import Label from "@/components/ui/Label";
import Input from "@/components/ui/Input";
import DropDownSelect from "@/components/common/DropDownSelect";
import FormSection, { FormGrid } from "@/components/common/FormSection";

const CATEGORY_OPTIONS = [
  { value: "planned", label: "Төлөвлөгөөт" },
  { value: "unplanned", label: "Төлөвлөгөөт бус" },
  { value: "preventive", label: "Урьдчилан сэргийлэх" },
  { value: "performance", label: "Гүйцэтгэлийн" },
];

export default function InspectionPlanSettingsForm() {
  const { register, setValue, watch, formState: { errors } } = useFormContext();

  return (
    <>
      <FormSection title="Үндсэн мэдээлэл" first>
        <FormGrid>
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
            <Label required>Хариуцах нэгж</Label>
            <Input
              {...register("responsibleUnit")}
              error={errors.responsibleUnit?.message as string}
              placeholder="Нэгжийн нэр"
            />
          </div>
        </FormGrid>

        <div>
          <Label required>Сэдвийн нэр</Label>
          <Input
            {...register("subject")}
            error={errors.subject?.message as string}
            placeholder="Сэдвийн нэр оруулах"
          />
        </div>

        <div>
          <Label required>Хамрах хүрээ</Label>
          <textarea
            {...register("scope")}
            rows={3}
            className="field-textarea"
            placeholder="Хамрах хүрээ тайлбарлах"
          />
        </div>
      </FormSection>

      <FormSection title="Хугацаа">
        <FormGrid>
          <div>
            <Label required>Эхлэх огноо</Label>
            <Input type="date" {...register("startDate")} />
          </div>
          <div>
            <Label required>Дуусах огноо</Label>
            <Input type="date" {...register("endDate")} />
          </div>
        </FormGrid>
      </FormSection>

      <FormSection title="Нэмэлт">
        <div>
          <Label>Тайлбар, үндэслэл</Label>
          <textarea {...register("note")} rows={3} className="field-textarea" />
        </div>
      </FormSection>
    </>
  );
}
