import type { TranslationDictionary } from "./translations";

type Translator = (key: keyof TranslationDictionary) => string;

const roleKeys: Record<string, keyof TranslationDictionary> = {
  HOMEOWNER: "roleHomeowner",
  OWNER: "roleOwner",
  RENTER: "roleRenter",
  BUILDING_ADMIN: "roleBuildingAdmin",
  B2B_SUPERVISOR: "buildingSupervisor",
  B2B_ADMIN: "roleB2bAdmin",
  SYSTEM_ADMIN: "roleSystemAdmin",
};

const deviceStateKeys: Record<string, keyof TranslationDictionary> = {
  ONLINE: "stateOnline",
  OFFLINE: "stateOffline",
  NORMAL: "statusNormal",
  ALERT: "deviceStatusAlert",
  SLEEPING: "deviceStatusSleeping",
  LOCKED: "lockLocked",
  UNLOCKED: "lockUnlocked",
  ON: "lightOn",
  OFF: "lightOff",
};

const subscriptionStatusKeys: Record<string, keyof TranslationDictionary> = {
  ACTIVE: "subscriptionActive",
  CANCELLED: "subscriptionCancelled",
  EXPIRED: "subscriptionExpired",
  PENDING: "subscriptionPending",
};

export function translateUserRole(role: string | undefined, t: Translator) {
  if (!role) return t("roleHomeowner");
  return roleKeys[role] ? t(roleKeys[role]) : role;
}

export function translateDeviceState(state: string | undefined, t: Translator) {
  if (!state) return "--";
  return deviceStateKeys[state] ? t(deviceStateKeys[state]) : state;
}

export function translateSubscriptionStatus(
  status: string | undefined,
  t: Translator,
) {
  if (!status) return "--";
  return subscriptionStatusKeys[status]
    ? t(subscriptionStatusKeys[status])
    : status;
}
