import { useFormContext } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import Label from "@/components/ui/Label";
import Input from "@/components/ui/Input";
import PasswordInput from "@/components/ui/PasswordInput";
import DropDownSelect from "@/components/common/DropDownSelect";
import ActiveStatusSwitch from "@/components/common/ActiveStatusSwitch";
import FormSection, { FormGrid } from "@/components/common/FormSection";
import { listOrganizations } from "@/lib/services/organization.service";
import { listRoles } from "@/lib/services/permission.service";
import { useAuthStore } from "@/lib/auth-store";
import { isOrgScoped, isSysadmin } from "@/lib/admin-access";

interface Props {
  /** When editing, hide the password field unless user toggles "change password". */
  isEdit?: boolean;
}

export default function UserSettingsForm({ isEdit = false }: Props) {
  const { register, setValue, watch, formState: { errors } } = useFormContext();
  const me = useAuthStore((s) => s.user);
  const orgScoped = isOrgScoped(me);
  const sysadmin = isSysadmin(me);

  const { data: orgs = [] } = useQuery({
    queryKey: ["organizations"],
    queryFn: () => listOrganizations(),
    staleTime: Infinity,
    enabled: sysadmin,
  });

  const { data: roles = [] } = useQuery({
    queryKey: ["roles"],
    queryFn: listRoles,
    staleTime: Infinity,
  });

  // Org admins cannot grant sysadmin/inspector roles.
  const assignableRoles = roles.filter((r) =>
    sysadmin ? true : r.code !== "sysadmin" && r.code !== "inspector"
  );

  const role = watch("role") ?? "";
  const password = watch("password") ?? "";

  return (
    <>
      <FormSection title="Үндсэн мэдээлэл" first>
        <FormGrid>
          <div>
            <Label required>Нэвтрэх нэр</Label>
            <Input
              {...register("username", { required: "Нэвтрэх нэрээ оруулна уу" })}
              error={errors.username?.message as string}
              placeholder="username"
              autoComplete="off"
            />
          </div>
           <div>
            <Label>И-мэйл</Label>
            <Input
              type="email"
              autoComplete="email"
              {...register("email", {
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "И-мэйл хаяг буруу байна",
                },
              })}
              error={errors.email?.message as string}
              placeholder="user@example.mn"
            />
          </div>
        </FormGrid>

        <FormGrid>
          <div>
            <Label>Овог</Label>
            <Input
              {...register("lastName")}
              error={errors.lastName?.message as string}
              placeholder="Овог (эсвэл патронимикийн үсэг, ж.нь Б.)"
            />
          </div>
          <div>
            <Label required>Нэр</Label>
            <Input
              {...register("firstName", { required: "Нэрээ оруулна уу" })}
              error={errors.firstName?.message as string}
              placeholder="Нэр"
            />
          </div>
          <div />
        </FormGrid>


        <FormGrid>
          <div>
            <Label required={!isEdit}>{isEdit ? "Нууц үг (өөрчлөх бол)" : "Нууц үг"}</Label>
            <PasswordInput
              autoComplete="new-password"
              {...register("password", isEdit
                ? {
                    // Optional in edit mode; only enforce length when the user typed something.
                    validate: (v: string) =>
                      !v || v.length >= 6 || "Хамгийн багадаа 6 тэмдэгт",
                  }
                : {
                    required: "Нууц үг оруулна уу",
                    minLength: { value: 6, message: "Хамгийн багадаа 6 тэмдэгт" },
                  })}
              error={errors.password?.message as string}
              placeholder={isEdit ? "Хоосон үлдээвэл өөрчлөгдөхгүй" : "••••••••"}
            />
          </div>
          <div>
            <Label required={!isEdit && !!password}>Нууц үгээ давтах</Label>
            <PasswordInput
              autoComplete="new-password"
              {...register("passwordConfirm", {
                validate: (v: string) =>
                  // only enforce match when a password was actually entered
                  !password || v === password || "Нууц үг таарахгүй байна",
              })}
              error={errors.passwordConfirm?.message as string}
              placeholder="••••••••"
            />
          </div>
        </FormGrid>

        {sysadmin && (
          <FormGrid>
            <div>
              <Label>Байгууллага</Label>
              <DropDownSelect
                value={watch("organizationId") ?? ""}
                onChange={(v) => setValue("organizationId", v)}
                placeholder="Байгууллага сонгох"
                options={orgs.map((o) => ({ value: o.id, label: `${o.code} — ${o.name}` }))}
              />
            </div>
             <div>
            <Label required>Эрх</Label>
            <DropDownSelect
              value={role}
              onChange={(v) => setValue("role", v, { shouldValidate: true })}
              placeholder="Эрх сонгох"
              options={assignableRoles.map((r) => ({ value: r.code, label: r.label }))}
            />
            <input type="hidden" {...register("role", { required: "Эрх сонгоно уу" })} />
            {errors.role?.message && (
              <p style={{ marginTop: 4, fontSize: 12, color: "var(--color-danger)" }}>
                {errors.role.message as string}
              </p>
            )}
          </div>
            
          </FormGrid>
        )}

        {orgScoped && !isEdit && (
          <p style={{ fontSize: 12, color: "var(--text3)", marginTop: -4 }}>
            Шинэ хэрэглэгч таны байгууллагад нэмэгдэнэ.
          </p>
        )}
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
