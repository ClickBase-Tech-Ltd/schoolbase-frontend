# SchoolBase AdSense setup

AdSense is disabled by default. The application will not render an AdSense unit unless every required public environment variable is present and valid. A TCF consent response from the configured consent manager is required before the AdSense script is added.

## Required environment

Configure these variables in the frontend deployment environment **before building**:

| Variable | Example format | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_ADSENSE_ENABLED` | `true` | Leave unset or `false` until the SchoolBase site has been approved and the setup is ready. |
| `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` | `ca-pub-1234567890123456` | Use the real publisher ID shown in the SchoolBase AdSense account. The application validates its format but cannot verify ownership. |
| `NEXT_PUBLIC_ADSENSE_SLOT_ID` | `1234567890` | Use a real display ad-unit ID created in that account. |
| `NEXT_PUBLIC_ADSENSE_CMP_SCRIPT_URL` | `https://…` | HTTPS script URL supplied by the selected consent-management provider for this site. |
| `NEXT_PUBLIC_ADSENSE_CMP_CERTIFIED` | `true` | Set to `true` only after verifying that the CMP is Google-certified and supports the IAB TCF API where required. This is an operator confirmation, not an automated certification check. |

The public variables are embedded during the frontend build. Changing them requires a new build and deployment. Never put a secret in a `NEXT_PUBLIC_` variable.

## Ad and consent behavior

- AdSense units are restricted to the 25 allowlisted `/resources/[slug]` articles. The resources index, existing blog, marketing pages, login and registration flows, results, payments, subscription pages, and authenticated portals do not render AdSense units.
- The consent manager is loaded only on an allowlisted resource article when all configuration is present. The AdSense script is loaded only after the IAB TCF API reports consent for purposes 1, 3 and 4 and Google vendor 755. If the CMP is missing, fails, or reports no consent, no AdSense unit or AdSense script is loaded.
- SchoolBase’s existing sponsored placements on selected blog pages are separate from Google AdSense.
- The root `/ads.txt` route returns the Google seller line only when a valid publisher ID is configured. It returns 404 when no valid publisher ID is set; no placeholder publisher is published.

## Deployment checklist

1. Create or use the real SchoolBase AdSense account, add `schoolbase.live`, and complete Google’s site review. Do not copy publisher or ad-unit identifiers from another account.
2. Select and configure an appropriate Google-certified consent-management platform. Publish its site-specific TCF integration and confirm its `__tcfapi` consent data and regional message behavior.
3. Set the environment values above in the frontend build environment. Keep `NEXT_PUBLIC_ADSENSE_ENABLED=false` until the site review and CMP setup are ready.
4. Build and deploy the frontend using the normal release process. Do not deploy directly from an unverified local build.
5. Verify `/ads.txt` contains only the actual seller line and that an approved resource article requests the AdSense script only after the CMP reports consent.
6. Verify an initial direct load of `/login`, `/signup`, `/results/check`, `/purchase`, a parent route and an admin/teacher route has no `adsbygoogle.js` script and no AdSense slot.
7. Review the privacy and cookie policies, mobile layout, search, sitemap and all existing school workflows before applying or enabling ads.

Google can change its policies and account requirements. Review the current AdSense policies and consent requirements in the account before activation. The environment flag is not a substitute for site approval, CMP certification, or legal review.
