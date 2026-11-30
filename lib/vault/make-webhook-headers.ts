// Headers for every POST to a MDSpin Make webhook (brief, summary, filing).
//
// `x-make-apikey` is checked by Make itself (webhook "API Key authentication"), so a
// request without the right key is rejected before the scenario runs. The value lives in
// MAKE_WEBHOOK_API_KEY and in the Make keychain, never in the scenario blueprint.
// A missing or wrong key gets HTTP 401 from Make.
export function makeWebhookHeaders(): Record<string, string> {
  return {
    "Content-Type": "application/json",
    "x-make-apikey": process.env.MAKE_WEBHOOK_API_KEY ?? "",
  }
}
