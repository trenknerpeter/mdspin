// Headers for every POST to a MDSpin Make webhook (brief, summary, filing).
//
// `x-make-apikey` is checked by Make itself (webhook "API Key authentication"), so a
// request without the right key is rejected before the scenario runs. The value lives in
// MAKE_WEBHOOK_API_KEY and in the Make keychain, never in the scenario blueprint.
//
// `x-mdspin-secret` is the old shared secret, checked by a filter inside each scenario.
// It is still sent only so the switch-over has no downtime; drop it (and the
// MAKE_*_SECRET env vars) once the scenario filters are gone.
export function makeWebhookHeaders(legacySecret: string): Record<string, string> {
  return {
    "Content-Type": "application/json",
    "x-make-apikey": process.env.MAKE_WEBHOOK_API_KEY ?? "",
    "x-mdspin-secret": legacySecret,
  }
}
