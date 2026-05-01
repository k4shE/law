import { useFormContext } from "react-hook-form";
import Label from "@/components/ui/Label";
import Input from "@/components/ui/Input";
import ActiveStatusSwitch from "@/components/common/ActiveStatusSwitch";
import FormSection, { FormGrid } from "@/components/common/FormSection";

export default function OrganizationSettingsForm() {
  const { register, setValue, watch, formState: { errors } } = useFormContext();

  return (
    <>
      <FormSection title="Үндсэн мэдээлэл" first>
        <FormGrid>
          <div>
            <Label required>Байгууллагын нэр</Label>
            <Input
              {...register("name")}
              error={errors.name?.message as string}
              placeholder="Байгууллагын нэр"
            />
          </div>
          <div>
            <Label required>Код</Label>
            <Input
              {...register("code")}
              error={errors.code?.message as string}
              placeholder="Код"
            />
          </div>
        </FormGrid>

        <FormGrid>
          <div>
            <Label>Байгууллагын төрөл</Label>
            <Input {...register("type")} placeholder="Төрөл" />
          </div>
          <div>
            <Label>Холбоо барих и-мэйл</Label>
            <Input type="email" {...register("contactEmail")} placeholder="email@example.mn" />
          </div>
        </FormGrid>
      </FormSection>

      <FormSection title="Төлөв">
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <ActiveStatusSwitch
            active={watch("active") ?? true}
            onChange={(v) => setValue("active", v)}
          />
          <span style={{ fontSize: 13.5, fontWeight: 500, color: "var(--text1)" }}>
            Идэвхтэй
          </span>
        </div>
      </FormSection>
    </>
  );
}
