import { AlertTriangle, CheckCircle2, Radio, Siren } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { useI18n } from "../i18n/I18nProvider";
import { deviceService } from "../services/deviceService";
import { emergencyService } from "../services/emergencyService";
import { ApiError } from "../types/api-error";
import type { DeviceRecord } from "../types/device";
import type {
  EarthquakeEvent,
  SimulateReadingRequest,
} from "../types/emergency";

type EmergencyRow = {
  id: string;
  status: EarthquakeEvent["status"];
  severity: EarthquakeEvent["severity"];
  peakAcceleration: string;
  sms: number;
  reason?: string;
};

const initialEvents: EmergencyRow[] = [
  {
    id: "evt-1",
    status: "ACTIVE",
    severity: "CRITICAL",
    peakAcceleration: "0.88g",
    sms: 3,
  },
  {
    id: "evt-2",
    status: "DETECTED",
    severity: "HIGH",
    peakAcceleration: "0.56g",
    sms: 2,
  },
  {
    id: "evt-3",
    status: "RESOLVED",
    severity: "LOW",
    peakAcceleration: "0.12g",
    sms: 1,
  },
];

const initialReading: SimulateReadingRequest = {
  deviceCode: "",
  timestamp: new Date().toISOString().slice(0, 16),
  ax: 0.2,
  ay: 0.2,
  az: 0.2,
  freqHz: 5,
  battery: 80,
};

export function EmergenciesPage() {
  const { t } = useI18n();
  const [events, setEvents] = useState(initialEvents);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [falseAlarmReason, setFalseAlarmReason] = useState("");
  const [reading, setReading] = useState(initialReading);
  const [devices, setDevices] = useState<DeviceRecord[]>([]);
  const [isLoadingDevices, setIsLoadingDevices] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const activeEvent = events.find(
    (event) => event.status === "ACTIVE" || event.status === "DETECTED",
  );

  useEffect(() => {
    let isMounted = true;

    const loadDevices = async () => {
      try {
        const userDevices = await deviceService.list();
        if (!isMounted) return;
        setDevices(userDevices);
        setReading((current) => ({
          ...current,
          deviceCode: current.deviceCode || userDevices[0]?.deviceCode || "",
        }));
      } catch (error) {
        console.error(error);
        if (isMounted) {
          toast.error(
            error instanceof ApiError
              ? error.message
              : t("devicesLoadError"),
          );
        }
      } finally {
        if (isMounted) setIsLoadingDevices(false);
      }
    };

    void loadDevices();
    return () => {
      isMounted = false;
    };
  }, [t]);

  const simulateReading = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSimulating(true);
    try {
      const response = await emergencyService.simulateReading({
        ...reading,
        timestamp: new Date(reading.timestamp).toISOString(),
      });
      if (response)
        setEvents((current) => [
          {
            id: response.id,
            status: response.status,
            severity: response.severity,
            peakAcceleration: `${response.peakAcceleration}g`,
            sms: response.smsNotificationsSent,
          },
          ...current,
        ]);
      toast.success(t("seismicReadingSent"));
    } catch (error) {
      console.error(error);
      toast.error(
        error instanceof ApiError
          ? error.message
          : t("seismicReadingSendError"),
      );
    } finally {
      setIsSimulating(false);
    }
  };

  const markFalseAlarm = async () => {
    if (!activeEvent || !falseAlarmReason.trim()) return;
    setIsSubmitting(true);
    try {
      await emergencyService.markFalseAlarm(activeEvent.id, {
        reason: falseAlarmReason.trim(),
      });
      setEvents((current) =>
        current.map((event) =>
          event.id === activeEvent.id
            ? {
                ...event,
                status: "FALSE_ALARM",
                reason: falseAlarmReason.trim(),
              }
            : event,
        ),
      );
      setFalseAlarmReason("");
      setIsAlertOpen(false);
      toast.success(t("falseAlarmMarked"));
    } catch {
      toast.error(t("falseAlarmMarkError"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 rounded-[28px] border border-line bg-panel p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-amber">
            {t("emergencies")}
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-white">
            {t("recentSeismicEvents")}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setIsAlertOpen(true)}
          disabled={!activeEvent}
          className="inline-flex items-center gap-2 rounded-xl bg-danger px-4 py-2.5 text-sm font-medium text-white disabled:opacity-50"
        >
          <Siren className="h-4 w-4" /> {t("viewAlert")}
        </button>
      </div>

      <form
        onSubmit={simulateReading}
        className="rounded-2xl border border-line bg-canvas p-4"
      >
        <div className="flex items-center gap-2">
          <Radio className="h-5 w-5 text-amber" />
          <h2 className="font-semibold text-white">{t("simulateSeismicReading")}</h2>
        </div>
        <p className="mt-2 text-sm text-slate-400">
          {t("selectLinkedDevice")}
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="text-xs text-slate-400">
            {t("device")}
            <select
              required
              value={reading.deviceCode}
              onChange={(event) =>
                setReading({ ...reading, deviceCode: event.target.value })
              }
              disabled={isLoadingDevices || devices.length === 0}
              className="mt-1 w-full rounded-lg border border-line bg-panel px-3 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              <option value="">
                {isLoadingDevices
                  ? t("loadingDevices")
                  : devices.length === 0
                    ? t("noLinkedDevices")
                    : t("selectDevice")}
              </option>
              {devices.map((device) => (
                <option key={device.id} value={device.deviceCode}>
                  {device.alias} ({device.deviceCode})
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs text-slate-400">
            {t("dateTime")}
            <input
              required
              type="datetime-local"
              value={reading.timestamp}
              onChange={(event) =>
                setReading({ ...reading, timestamp: event.target.value })
              }
              className="mt-1 w-full rounded-lg border border-line bg-panel px-3 py-2 text-sm text-white"
            />
          </label>
          {(
            [
              ["ax", t("accelerationX")],
              ["ay", t("accelerationY")],
              ["az", t("accelerationZ")],
              ["freqHz", t("frequencyHz")],
              ["battery", t("batteryPercent")],
            ] as const
          ).map(([field, label]) => (
            <label key={field} className="text-xs text-slate-400">
              {label}
              <input
                required
                type="number"
                step="any"
                min={field === "battery" ? 0 : undefined}
                max={field === "battery" ? 100 : undefined}
                value={reading[field]}
                onChange={(event) =>
                  setReading({
                    ...reading,
                    [field]: Number(event.target.value),
                  })
                }
                className="mt-1 w-full rounded-lg border border-line bg-panel px-3 py-2 text-sm text-white"
              />
            </label>
          ))}
        </div>
        <button
          type="submit"
          disabled={isSimulating || isLoadingDevices || devices.length === 0}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-amber px-4 py-2.5 text-sm font-semibold text-slate-950 disabled:opacity-50"
        >
          {isSimulating ? t("sending") : t("sendReading")}
        </button>
      </form>

      {isAlertOpen && activeEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="active-alert-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-danger/40 bg-panel p-6 text-white">
            <div className="flex items-center gap-3 text-danger">
              <AlertTriangle className="h-6 w-6" aria-hidden="true" />
              <h2 id="active-alert-title" className="text-lg font-semibold">
                {t("activeAlert")}
              </h2>
            </div>
            <p className="mt-4 text-sm text-slate-300">
              {t("alertDescription")
                .replace("{severity}", localizedSeverity(activeEvent.severity, t))
                .replace("{acceleration}", activeEvent.peakAcceleration)}
            </p>
            <p className="mt-2 text-sm text-slate-400">
              {` ${activeEvent.sms} `}{t("smsNotificationsSent")} {t("reviewEvacuationRoutes")}
            </p>
            <textarea
              value={falseAlarmReason}
              onChange={(event) => setFalseAlarmReason(event.target.value)}
              placeholder={t("falseAlarmReason")}
              className="mt-5 min-h-20 w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-white"
            />
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setIsAlertOpen(false)}
                className="rounded-xl border border-line px-4 py-3 text-sm text-slate-300"
              >
                {t("close")}
              </button>
              <button
                type="button"
                onClick={() => void markFalseAlarm()}
                disabled={isSubmitting || !falseAlarmReason.trim()}
                className="rounded-xl bg-danger px-4 py-3 text-sm font-semibold text-white disabled:opacity-50"
              >
                {t("falseAlarm")}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="text-slate-500">
            <tr className="border-b border-line">
              <th className="py-3 pr-4 font-medium">{t("eventStatus")}</th>
              <th className="py-3 pr-4 font-medium">{t("severity")}</th>
              <th className="py-3 pr-4 font-medium">{t("maxAcceleration")}</th>
              <th className="py-3 pr-4 font-medium">{t("sms")}</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event.id} className="border-b border-slate-100">
                <td className="py-3 pr-4">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-2 py-1 text-xs font-medium ${event.status === "ACTIVE" ? "bg-danger/10 text-danger" : event.status === "DETECTED" ? "bg-warning/10 text-warning" : "bg-success/10 text-success"}`}
                  >
                    {event.status === "ACTIVE" ? (
                      <AlertTriangle className="h-3 w-3" />
                    ) : (
                      <CheckCircle2 className="h-3 w-3" />
                    )}
                    {localizedStatus(event.status, t)}
                  </span>
                </td>
                <td className="py-3 pr-4 font-medium text-slate-300">
                  {localizedSeverity(event.severity, t)}
                </td>
                <td className="py-3 pr-4 text-slate-400">
                  {event.peakAcceleration}
                </td>
                <td className="py-3 pr-4 text-slate-400">{event.sms}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function localizedStatus(status: string, t: ReturnType<typeof useI18n>["t"]) {
  const labels: Record<string, Parameters<typeof t>[0]> = {
    ACTIVE: "eventActive",
    DETECTED: "eventDetected",
    RESOLVED: "eventResolved",
    FALSE_ALARM: "eventFalseAlarm",
  };
  return labels[status] ? t(labels[status]) : status;
}

function localizedSeverity(severity: string, t: ReturnType<typeof useI18n>["t"]) {
  const labels: Record<string, Parameters<typeof t>[0]> = {
    CRITICAL: "severityCritical",
    HIGH: "severityHigh",
    MEDIUM: "severityMedium",
    LOW: "severityLow",
  };
  return labels[severity] ? t(labels[severity]) : severity;
}
