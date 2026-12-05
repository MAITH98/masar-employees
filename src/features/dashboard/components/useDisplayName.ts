// The dev admin's "name" is just its role label: show it in the current
// language. Real users keep their own name.
import { ar } from "@/lib/i18n/ar";
import { en } from "@/lib/i18n/en";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type { SessionUser } from "@/types/user";

export function isRoleName(user: SessionUser) {
  return [ar.demo.roles[user.role], en.demo.roles[user.role]].includes(user.fullName);
}

export function useDisplayName(user: SessionUser) {
  const { t } = useI18n();
  return isRoleName(user) ? t.demo.roles[user.role] : user.fullName;
}
