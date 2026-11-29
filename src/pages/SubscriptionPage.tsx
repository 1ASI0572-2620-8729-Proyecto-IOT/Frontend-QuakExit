import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, CreditCard, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { useI18n } from '../i18n/I18nProvider'
import { translateSubscriptionStatus } from '../i18n/formatters'
import {
  subscriptionService,
  type BillingPeriod,
  type PlanCode,
  type SubscriptionPlan,
} from "../services/subscriptionService";
import { useCurrentSubscription } from "../hooks/useSubscription";
import { useAuthStore } from "../store/authStore";

const planDescriptionKeys: Record<PlanCode, Parameters<ReturnType<typeof useI18n>['t']>[0]> = {
  CLOUD_ESSENTIAL: "planEssentialDescription",
  CLOUD_PLUS: "planPlusDescription",
  CLOUD_BUILDING: "planBuildingDescription",
  CLOUD_ENTERPRISE: "planEnterpriseDescription",
};

const planNameKeys: Record<PlanCode, Parameters<ReturnType<typeof useI18n>['t']>[0]> = {
  CLOUD_ESSENTIAL: "planEssentialName",
  CLOUD_PLUS: "planPlusName",
  CLOUD_BUILDING: "planBuildingName",
  CLOUD_ENTERPRISE: "planEnterpriseName",
};

const featureLabelKeys: Record<string, Parameters<ReturnType<typeof useI18n>['t']>[0]> = {
  MANUAL_SIMULATIONS: "featureManualSimulations",
  COMMON_AREA_SIMULATIONS: "featureCommonAreaSimulations",
  PROPERTY_CONFIGURATION: "featurePropertyConfiguration",
  DEVICE_STATUS: "featureDeviceStatus",
  DEVICE_CONTROL_BASIC: "featureDeviceControl",
  BUILDING_MANAGEMENT: "featureBuildingManagement",
  RESIDENT_MANAGEMENT: "featureResidentManagement",
};

export function SubscriptionPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  const { locale, t } = useI18n()
  const isEnglish = locale === 'en'
  const currentQuery = useCurrentSubscription();
  const renewalKey = user ? `quakexit-renewal-${user.id}` : null;
  const {
    data: plans = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["subscription", "plans"],
    queryFn: subscriptionService.listPlans,
    staleTime: 300_000,
  });
  const [selectedPlan, setSelectedPlan] = useState<PlanCode>("CLOUD_ESSENTIAL");
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>("MONTHLY");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showRenew, setShowRenew] = useState(() => Boolean(renewalKey && localStorage.getItem(renewalKey)));
  const current = currentQuery.data?.subscription;

  const subscribe = async (plan: SubscriptionPlan) => {
    if (!user) return;
    if (plan.code === "CLOUD_ENTERPRISE") {
      toast.info(
        isEnglish ? 'The Enterprise plan requires contacting our sales team.' : 'El plan Enterprise requiere contacto con nuestro equipo comercial.',
      );
      return;
    }
    setIsSubmitting(true);
    try {
      const checkout = await subscriptionService.checkout({
        planCode: plan.code,
        billingPeriod,
        customerType: "PERSON",
        scopeType: "USER",
        fullName: user.fullName,
        email: user.email,
        country: "PE",
        includeHardware: false,
        acceptTerms: true,
        ...(plan.code === "CLOUD_BUILDING" ? { departmentCount: 1 } : {}),
      });

      await subscriptionService.simulatePayment(checkout.orderId);
      await queryClient.invalidateQueries({ queryKey: ["subscription"] });
      toast.success(isEnglish ? 'Subscription activated successfully' : 'Suscripción activada correctamente');
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      toast.error(isEnglish ? 'It was not possible to activate the subscription. Please try again.' : 'No fue posible activar la suscripción. Intenta nuevamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const cancel = async () => {
    setIsSubmitting(true);
    try {
      await subscriptionService.cancel();
      await queryClient.invalidateQueries({ queryKey: ["subscription"] });
      if (renewalKey) localStorage.setItem(renewalKey, "true");
      setShowRenew(true);
      toast.success(isEnglish ? 'Subscription cancelled' : 'Suscripción cancelada');
    } catch (error) {
      console.error(error);
      toast.error(isEnglish ? 'The subscription could not be cancelled' : 'No se pudo cancelar la suscripción');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renew = async () => {
    setIsSubmitting(true);
    try {
      const checkout = await subscriptionService.renew();
      await subscriptionService.simulatePayment(checkout.orderId);
      await queryClient.invalidateQueries({ queryKey: ["subscription"] });
      if (renewalKey) localStorage.removeItem(renewalKey);
      setShowRenew(false);
      toast.success(isEnglish ? 'Subscription renewed successfully' : 'Suscripción renovada correctamente');
    } catch (error) {
      console.error(error);
      toast.error(isEnglish ? 'The subscription could not be renewed' : 'No se pudo renovar la suscripción');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading)
    return (
      <div className="rounded-3xl border border-line bg-panel p-8 text-slate-300">
        {isEnglish ? 'Loading plans...' : 'Cargando planes...'}
      </div>
    );
  if (isError)
    return (
      <div className="rounded-3xl border border-danger/40 bg-danger/10 p-8 text-red-200">
        {isEnglish ? 'The available plans could not be loaded.' : 'No se pudieron cargar los planes disponibles.'}
      </div>
    );

  const selected = plans.find((plan) => plan.code === selectedPlan) ?? plans[0];

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="text-center">
        <ShieldCheck className="mx-auto h-10 w-10 text-amber" />
        <p className="mt-4 text-xs uppercase tracking-[0.25em] text-amber">
          {isEnglish ? 'QuakExit protection' : 'Protección QuakExit'}
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-white">
          {isEnglish ? 'Choose your subscription' : 'Elige tu suscripción'}
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-slate-400">
          {isEnglish ? 'Activate a plan to register devices, configure your property and use all account features.' : 'Activa un plan para registrar dispositivos, configurar tu propiedad y utilizar todas las funciones de tu cuenta.'}
        </p>
      </div>

      {current && (
        <section className="mx-auto max-w-xl rounded-2xl border border-success/30 bg-success/5 p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-success">{isEnglish ? 'Current subscription' : 'Suscripción actual'}</p>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold text-white">{planNameKeys[current.planCode] ? t(planNameKeys[current.planCode]) : current.planCode.replaceAll("_", " ")}</h2>
              <p className="text-sm text-slate-400">{isEnglish ? 'Status' : 'Estado'}: {translateSubscriptionStatus(current.status, t)} · {isEnglish ? 'Expires' : 'Vence'}: {new Date(current.expiresAt).toLocaleDateString(isEnglish ? 'en-US' : 'es-PE')}</p>
            </div>
            <button type="button" disabled={isSubmitting} onClick={() => void cancel()} className="rounded-xl border border-danger/40 px-4 py-2 text-sm font-semibold text-red-200 hover:bg-danger/10 disabled:opacity-50">{isEnglish ? 'Cancel' : 'Cancelar'}</button>
          </div>
        </section>
      )}

      <div className="mx-auto flex w-fit rounded-xl border border-line bg-panel p-1">
        {(["MONTHLY", "ANNUAL"] as const).map((period) => (
          <button
            key={period}
            type="button"
            onClick={() => setBillingPeriod(period)}
            className={`rounded-lg px-5 py-2 text-sm ${billingPeriod === period ? "bg-amber font-semibold text-slate-950" : "text-slate-300"}`}
          >
            {period === "MONTHLY" ? (isEnglish ? 'Monthly' : 'Mensual') : (isEnglish ? 'Annual' : 'Anual')}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {plans.map((plan) => {
          const price =
            billingPeriod === "MONTHLY" ? plan.monthlyPrice : plan.annualPrice;
          const isSelected = selectedPlan === plan.code;
          return (
            <button
              key={plan.code}
              type="button"
              onClick={() => setSelectedPlan(plan.code)}
              className={`text-left rounded-2xl border p-5 transition ${isSelected ? "border-amber bg-amber/10 shadow-[0_0_24px_rgba(245,185,66,0.12)]" : "border-line bg-panel hover:border-slate-500"}`}
            >
              <p className="text-sm font-semibold text-white">{t(planNameKeys[plan.code])}</p>
              <p className="mt-3 text-2xl font-semibold text-amber">
                {price === null ? t("consult") : `${plan.currency} ${price.toFixed(2)}`}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {price === null
                  ? (isEnglish ? 'Custom price' : 'Precio personalizado')
                  : billingPeriod === "MONTHLY"
                    ? (isEnglish ? 'per month' : 'por mes')
                    : (isEnglish ? 'per year' : 'por año')}
              </p>
              <p className="mt-4 min-h-12 text-sm text-slate-300">
                {t(planDescriptionKeys[plan.code])}
              </p>
              <ul className="mt-5 space-y-2 text-xs text-slate-400">
                {plan.features.filter((feature) => featureLabelKeys[feature]).slice(0, 5).map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <Check className="h-4 w-4 shrink-0 text-success" />
                    {t(featureLabelKeys[feature])}
                  </li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>

      {selected && (
        <section className="mx-auto max-w-xl rounded-2xl border border-line bg-panel p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                {isEnglish ? 'Selected plan' : 'Plan seleccionado'}
              </p>
              <h2 className="mt-1 text-xl font-semibold text-white">
                {t(planNameKeys[selected.code])}
              </h2>
            </div>
            <CreditCard className="h-6 w-6 text-amber" />
          </div>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => void subscribe(selected)}
            className="mt-6 w-full rounded-xl bg-amber px-4 py-3 font-semibold text-slate-950 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting
              ? (isEnglish ? 'Activating subscription...' : 'Activando suscripción...')
              : selected.code === "CLOUD_ENTERPRISE"
                ? (isEnglish ? 'Contact sales' : 'Contactar ventas')
                : (isEnglish ? 'Activate subscription' : 'Activar suscripción')}
          </button>
        </section>
      )}

      {showRenew && currentQuery.isSuccess && !current && (
        <section className="mx-auto max-w-xl rounded-2xl border border-line bg-panel p-5">
          <p className="text-sm text-slate-400">{isEnglish ? 'If your previous subscription expired or was cancelled, you can renew it here.' : 'Si tu suscripción anterior expiró o fue cancelada, puedes renovarla desde aquí.'}</p>
          <button type="button" disabled={isSubmitting} onClick={() => void renew()} className="mt-4 w-full rounded-xl border border-amber px-4 py-3 font-semibold text-amber disabled:opacity-50">{isEnglish ? 'Renew last subscription' : 'Renovar última suscripción'}</button>
        </section>
      )}
    </div>
  );
}
