"use client";

import { useEffect, useState } from "react";
import { approvedAdSenseResourceSlugs, getAdSenseConfig } from "@/lib/adsense-config";

type TcfData = {
  eventStatus?: string;
  cmpStatus?: string;
  gdprApplies?: boolean;
  listenerId?: number;
  purpose?: { consents?: Record<number, boolean> };
  vendor?: { consents?: Record<number, boolean> };
};

type TcfAddEventListener = (
  command: "addEventListener",
  version: 2,
  callback: (data: TcfData, success: boolean) => void,
) => void;
type TcfRemoveEventListener = (
  command: "removeEventListener",
  version: 2,
  listenerId: number,
  callback: (success: boolean) => void,
) => void;

declare global {
  interface Window {
    __tcfapi?: TcfAddEventListener & TcfRemoveEventListener;
    adsbygoogle?: unknown[];
  }
}

const config = getAdSenseConfig();

export function AdSenseSlot({ slug }: { slug: string }) {
  const [consentGranted, setConsentGranted] = useState(false);
  const isApprovedRoute = approvedAdSenseResourceSlugs.has(slug);
  const enabled = Boolean(config && isApprovedRoute);

  useEffect(() => {
    if (!enabled || !config) return;
    let active = true;
    let consentListenerId: number | undefined;
    const consentScript = document.createElement("script");
    consentScript.src = config.consentScriptUrl;
    consentScript.async = true;
    consentScript.dataset.schoolbaseConsentManager = "true";

    consentScript.onload = () => {
      if (!active) return;
      if (!window.__tcfapi) {
        console.error("AdSense is disabled: the configured consent manager did not expose the IAB TCF API.");
        return;
      }

      window.__tcfapi("addEventListener", 2, (data, success) => {
        if (!active) return;
        if (!success) {
          console.error("AdSense is disabled: the consent manager could not provide TCF consent data.");
          setConsentGranted(false);
          return;
        }
        consentListenerId = data.listenerId;
        if (data.eventStatus !== "tcloaded" && data.eventStatus !== "useractioncomplete") return;

        const hasRequiredConsent = (
          data.purpose?.consents?.[1] === true &&
          data.purpose?.consents?.[3] === true &&
          data.purpose?.consents?.[4] === true &&
          data.vendor?.consents?.[755] === true
        );
        setConsentGranted(hasRequiredConsent);
      });
    };
    consentScript.onerror = () => {
      if (active) console.error("AdSense is disabled: the configured consent manager failed to load.");
    };
    document.head.appendChild(consentScript);

    return () => {
      active = false;
      if (consentListenerId !== undefined) {
        window.__tcfapi?.("removeEventListener", 2, consentListenerId, () => {});
      }
      consentScript.remove();
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled || !config || !consentGranted) return;
    let active = true;
    const adScript = document.createElement("script");
    adScript.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(config.publisherId)}`;
    adScript.async = true;
    adScript.crossOrigin = "anonymous";
    adScript.dataset.schoolbaseAdSense = "true";
    adScript.onload = () => {
      if (!active) return;
      try {
        window.adsbygoogle = window.adsbygoogle || [];
        window.adsbygoogle.push({});
      } catch (error) {
        console.error("AdSense could not initialize the approved resource ad slot.", error);
      }
    };
    adScript.onerror = () => {
      if (active) console.error("AdSense failed to load on an approved public resource page.");
    };
    document.head.appendChild(adScript);

    return () => {
      active = false;
      adScript.remove();
    };
  }, [consentGranted, enabled]);

  if (!enabled || !config || !consentGranted) return null;

  return (
    <section aria-label="Advertisement" className="mt-12 border-t border-border pt-8">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">Advertisement</p>
      <ins
        className="adsbygoogle block min-h-24 overflow-hidden"
        style={{ display: "block" }}
        data-ad-client={config.publisherId}
        data-ad-slot={config.slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </section>
  );
}
