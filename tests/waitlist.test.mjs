import test from "node:test";
import assert from "node:assert/strict";
import handler, { processWaitlistSignup, resetRateLimitBuckets } from "../api/waitlist.js";

function mockRes() {
  const headers = {};
  let statusCode = 200;
  let jsonBody = null;
  let ended = false;
  return {
    setHeader(k, v) {
      headers[k.toLowerCase()] = v;
    },
    status(code) {
      statusCode = code;
      return this;
    },
    json(body) {
      jsonBody = body;
      ended = true;
      return this;
    },
    end() {
      ended = true;
      return this;
    },
    get result() {
      return { statusCode, headers, jsonBody, ended };
    },
  };
}

test("rejects non-POST requests with 405 and allows OPTIONS preflight", async () => {
  resetRateLimitBuckets();
  const resGet = mockRes();
  await handler({ method: "GET", headers: {} }, resGet);
  assert.equal(resGet.result.statusCode, 405);

  const resOpt = mockRes();
  await handler({ method: "OPTIONS", headers: {} }, resOpt);
  assert.equal(resOpt.result.statusCode, 204);
});

test("rejects invalid emails and malformed JSON", async () => {
  resetRateLimitBuckets();
  const resBadEmail = mockRes();
  await handler(
    { method: "POST", headers: { "x-forwarded-for": "10.0.0.1" }, body: { email: "not-an-email" } },
    resBadEmail,
  );
  assert.equal(resBadEmail.result.statusCode, 400);

  const resBadJson = mockRes();
  await handler(
    { method: "POST", headers: { "x-forwarded-for": "10.0.0.2" }, body: "{broken" },
    resBadJson,
  );
  assert.equal(resBadJson.result.statusCode, 400);
});

test("silently filters honeypot bot submissions", async () => {
  resetRateLimitBuckets();
  const res = mockRes();
  await handler(
    {
      method: "POST",
      headers: { "x-forwarded-for": "10.0.0.3" },
      body: { email: "bot@spam.example", company_url: "https://spam.example" },
    },
    res,
  );
  assert.equal(res.result.statusCode, 200);
  assert.equal(res.result.jsonBody.provider, "filtered");
});

test("accepts valid signup with UTM attribution, creator channel, and scoutScore", async () => {
  resetRateLimitBuckets();
  const res = mockRes();
  await handler(
    {
      method: "POST",
      headers: { "x-forwarded-for": "10.0.0.4" },
      body: {
        email: "Scout@Touchline.CO.UK",
        source: "hero",
        interests: ["launch", "playtest", "creator", "invalid"],
        creatorChannel: "https://youtube.com/@TouchlineTactics",
        scoutScore: "Bramwell: Invite Trial | 92% Sharp Eye",
        utm: { source: "reddit", medium: "organic", campaign: "fm_thread" },
      },
    },
    res,
  );
  assert.equal(res.result.statusCode, 200);
  assert.equal(res.result.jsonBody.ok, true);
  assert.equal(res.result.jsonBody.email, "scout@touchline.co.uk");
  assert.equal(res.result.jsonBody.provider, "vercel-logs");
});

test("validates and accepts Founding Scout claim_surname updates", async () => {
  resetRateLimitBuckets();
  const resEmpty = mockRes();
  await handler(
    {
      method: "POST",
      headers: { "x-forwarded-for": "10.0.0.5" },
      body: {
        action: "claim_surname",
        email: "scout@touchline.co.uk",
        worldSurname: "!!!",
      },
    },
    resEmpty,
  );
  assert.equal(resEmpty.result.statusCode, 400);

  const resGood = mockRes();
  await handler(
    {
      method: "POST",
      headers: { "x-forwarded-for": "10.0.0.6" },
      body: {
        action: "claim_surname",
        email: "scout@touchline.co.uk",
        worldSurname: "O'Callaghan-99",
      },
    },
    resGood,
  );
  assert.equal(resGood.result.statusCode, 200);
  assert.equal(resGood.result.jsonBody.worldSurname, "O'Callaghan");
  assert.equal(resGood.result.jsonBody.action, "claim_surname");
});

test("forwards cleanly to Resend, Buttondown, Loops (create & update), Kit, and generic Webhook", async () => {
  const entry = {
    action: "signup",
    email: "scout@example.com",
    source: "founding-offer",
    interests: ["launch", "playtest"],
    worldSurname: "Bramwell",
    creatorChannel: "",
    scoutScore: "92% Sharp Eye",
    utm: { source: "reddit", campaign: "launch_wave1" },
    submittedAt: "2026-11-28T00:00:00.000Z",
  };

  // Resend
  let capturedUrl = "";
  const resendResult = await processWaitlistSignup(
    entry,
    { RESEND_API_KEY: "re_test", RESEND_AUDIENCE_ID: "aud_123" },
    async (url) => {
      capturedUrl = url;
      return { ok: true, status: 201 };
    },
  );
  assert.equal(resendResult.provider, "resend");
  assert.match(capturedUrl, /api\.resend\.com\/audiences\/aud_123\/contacts/);

  // Buttondown duplicate (409)
  const bdResult = await processWaitlistSignup(
    entry,
    { BUTTONDOWN_API_KEY: "bd_test" },
    async () => ({ ok: false, status: 409, text: async () => "already subscribed" }),
  );
  assert.equal(bdResult.provider, "buttondown");
  assert.equal(bdResult.alreadySubscribed, true);

  // Loops create
  const loopsResult = await processWaitlistSignup(
    entry,
    { LOOPS_API_KEY: "lp_test" },
    async () => ({ ok: true, status: 200 }),
  );
  assert.equal(loopsResult.provider, "loops");

  // Loops claim_surname uses PUT /contacts/update
  let loopsMethod = "";
  let loopsUrl = "";
  const loopsUpdate = await processWaitlistSignup(
    { ...entry, action: "claim_surname" },
    { LOOPS_API_KEY: "lp_test" },
    async (url, opts) => {
      loopsUrl = url;
      loopsMethod = opts.method;
      return { ok: true, status: 200 };
    },
  );
  assert.equal(loopsUpdate.provider, "loops");
  assert.equal(loopsMethod, "PUT");
  assert.match(loopsUrl, /contacts\/update$/);

  // Kit with form ID
  const kitCalls = [];
  const kitResult = await processWaitlistSignup(
    entry,
    { KIT_API_KEY: "kit_test", KIT_FORM_ID: "999" },
    async (url) => {
      kitCalls.push(url);
      return { ok: true, status: 201 };
    },
  );
  assert.equal(kitResult.provider, "kit");
  assert.equal(kitCalls.length, 2);

  // Generic Webhook
  const whResult = await processWaitlistSignup(
    entry,
    { WAITLIST_WEBHOOK_URL: "https://hooks.example.com/waitlist" },
    async () => ({ ok: true, status: 200 }),
  );
  assert.equal(whResult.provider, "webhook");
});
