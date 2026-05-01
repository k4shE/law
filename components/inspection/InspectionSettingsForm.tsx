import { useFormContext } from "react-hook-form";
import Label from "@/components/ui/Label";
import Input from "@/components/ui/Input";
import DropDownSelect from "@/components/common/DropDownSelect";
import FormSection, { FormGrid } from "@/components/common/FormSection";

const TYPE_OPTIONS = [
  { value: "planned", label: "Төлөвлөгөөт" },
  { value: "unplanned", label: "Төлөвлөгөөт бус" },
  { value: "preventive", label: "Урьдчилан сэргийлэх" },
  { value: "performance", label: "Гүйцэтгэлийн" },
];

export default function InspectionSettingsForm() {
  const { register, setValue, watch, formState: { errors } } = useFormContext();

  return (
    <>
      <FormSection title="Үндсэн мэдээлэл" first>
        <FormGrid>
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
            <Label required>Шалгагдагч байгууллага, нэгж</Label>
            <Input
              {...register("inspectedOrg")}
              error={errors.inspectedOrg?.message as string}
              placeholder="Байгууллагын нэр"
            />
          </div>
        </FormGrid>

        <div>
          <Label required>Шалгалтын сэдэв</Label>
          <Input
            {...register("subject")}
            error={errors.subject?.message as string}
            placeholder="Сэдвийн нэр"
          />
        </div>
      </FormSection>

      <FormSection title="Хугацаа">
        <FormGrid>
          <div>
            <Label required>Эхэлсэн огноо</Label>
            <Input type="date" {...register("startDate")} />
          </div>
          <div>
            <Label required>Дууссан огноо</Label>
            <Input type="date" {...register("endDate")} />
          </div>
        </FormGrid>
      </FormSection>

      <FormSection title="Хүн хүчин">
        <FormGrid>
          <div>
            <Label required>Ажлын хэсгийн ахлагч</Label>
            <Input {...register("teamLeader")} placeholder="Овог нэр" />
          </div>
          <div>
            <Label>Нарийн бичгийн дарга</Label>
            <Input {...register("secretary")} placeholder="Овог нэр" />
          </div>
        </FormGrid>
        <div>
          <Label>Гишүүд (таслалаар тусгаарлах)</Label>
          <Input {...register("membersRaw")} placeholder="Нэр1, Нэр2, ..." />
        </div>
      </FormSection>

      <FormSection title="Нэмэлт">
        <div>
          <Label>Шийдвэрлэлт</Label>
          <textarea {...register("resolution")} rows={3} className="field-textarea" />
        </div>
      </FormSection>
    </>
  );
}
