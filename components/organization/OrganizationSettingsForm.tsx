import { useFormContext } from "react-hook-form";
import Label from "@/components/ui/Label";
import Input from "@/components/ui/Input";
import ActiveStatusSwitch from "@/components/common/ActiveStatusSwitch";

export default function OrganizationSettingsForm() {
  const { register, setValue, watch, formState: { errors } } = useFormContext();

  return (
    <div className="space-y-4">
      <div>
        <Label required>Байгууллагын нэр</Label>
        <Input {...register("name")} error={errors.name?.message as string} />
      </div>
      <div>
        <Label required>Код</Label>
        <Input {...register("code")} error={errors.code?.message as string} />
      </div>
      <div>
        <Label>Байгууллагын төрөл</Label>
        <Input {...register("type")} />
      </div>
      <div>
        <Label>Холбоо барих и-мэйл</Label>
        <Input type="email" {...register("contactEmail")} />
      </div>
      <div className="flex items-center gap-3">
        <ActiveStatusSwitch
          active={watch("active") ?? true}
          onChange={(v) => setValue("active", v)}
        />
        <span className="text-sm text-gray-700">Идэвхтэй</span>
      </div>
    </div>
  );
}
