"use client";

import { useEffect, useState } from "react";
import { AlertCircle, Save } from "lucide-react";
import { getBackendUrl } from "@/lib/backend-url";

type FeeClearanceConfig = {
  enabled: boolean;
  scope: "CURRENT_TERM" | "CURRENT_TERM_AND_PREVIOUS";
  allowAdministrativeOverride: boolean;
};

const defaults: FeeClearanceConfig = {
  enabled: false,
  scope: "CURRENT_TERM",
  allowAdministrativeOverride: false,
};

export function ResultFeeClearanceSettings() {
  const [config, setConfig] = useState<FeeClearanceConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`${getBackendUrl()}/api/admin/settings`, { credentials: "include" })
      .then(async (response) => {
        const body = await response.json().catch(() => null);
        if (!response.ok) throw new Error(body?.error || "Failed to load result access settings");
        if (active) setConfig(body?.config?.resultFeeClearance ?? defaults);
      })
      .catch((error: unknown) => {
        if (active) {
          setIsError(true);
          setFeedback(error instanceof Error ? error.message : "Failed to load result access settings");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const save = async () => {
    if (!config) return;
    setSaving(true);
    setFeedback("");
    setIsError(false);
    try {
      const response = await fetch(`${getBackendUrl()}/api/admin/settings/result-fee-clearance`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config),
      });
      const body = await response.json().catch(() => null);
      if (!response.ok) throw new Error(body?.error || "Failed to save result access settings");
      setConfig(body.resultFeeClearance);
      setFeedback("Result access settings saved.");
    } catch (error) {
      setIsError(true);
      setFeedback(error instanceof Error ? error.message : "Failed to save result access settings");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <section className="border border-border bg-surface p-6 text-sm text-muted">Loading fee-clearance settings…</section>;
  }

  if (!config) {
    return (
      <section role="alert" className="flex items-start gap-3 border border-error/20 bg-error/10 p-4 text-sm text-error">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
        {feedback || "Unable to load fee-clearance settings."}
      </section>
    );
  }

  return (
    <section className="border border-border bg-surface">
      <header className="border-b border-border px-6 py-4">
        <h2 className="font-semibold text-foreground">Result Access &amp; Fee Clearance</h2>
        <p className="mt-1 text-sm text-muted">Set how outstanding school fees affect family access to published results.</p>
      </header>
      <div className="space-y-5 p-6">
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            checked={config.enabled}
            onChange={(event) => setConfig((current) => current ? { ...current, enabled: event.target.checked } : current)}
            className="mt-1 h-4 w-4 rounded border-border text-brand focus:ring-brand"
          />
          <span>
            <span className="block text-sm font-medium text-foreground">Enable automatic result restriction for outstanding school fees</span>
            <span className="block text-xs text-muted">Disabled by default. Published results remain accessible while this is off.</span>
          </span>
        </label>

        <label className="block max-w-xl text-sm font-medium text-foreground">
          Fee clearance scope
          <select
            value={config.scope}
            onChange={(event) => setConfig((current) => current
              ? { ...current, scope: event.target.value as FeeClearanceConfig["scope"] }
              : current)}
            className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground"
          >
            <option value="CURRENT_TERM">Current term only</option>
            <option value="CURRENT_TERM_AND_PREVIOUS">Current term and previous outstanding balances</option>
          </select>
        </label>

        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            checked={config.allowAdministrativeOverride}
            onChange={(event) => setConfig((current) => current
              ? { ...current, allowAdministrativeOverride: event.target.checked }
              : current)}
            className="mt-1 h-4 w-4 rounded border-border text-brand focus:ring-brand"
          />
          <span>
            <span className="block text-sm font-medium text-foreground">Allow authorised administrative override</span>
            <span className="block text-xs text-muted">Overrides grant access to one student for one term and session, with a recorded reason.</span>
          </span>
        </label>

        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={save} disabled={saving} className="inline-flex items-center gap-2 rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">
            <Save className="h-4 w-4" /> {saving ? "Saving…" : "Save settings"}
          </button>
          {feedback ? <p role={isError ? "alert" : "status"} className={`text-sm ${isError ? "text-error" : "text-muted"}`}>{feedback}</p> : null}
        </div>
      </div>
    </section>
  );
}
