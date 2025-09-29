const axios = require("axios");

/**
 * 模擬呼叫外部 API，可能隨機失敗
 */
async function callExternalAPI(payload) {
  // 50% 機率失敗
  if (Math.random() < 0.5) {
    throw new Error("External API failed");
  }
  return { status: "OK", data: payload };
}

/**
 * Retry with Exponential Backoff
 */
async function withRetry(fn, payload, retries = 3, delay = 200) {
  let attempt = 0;
  while (attempt < retries) {
    try {
      return await fn(payload);
    } catch (err) {
      attempt++;
      if (attempt >= retries) {
        throw new Error(`All retries failed: ${err.message}`);
      }
      console.log(`Retrying... attempt ${attempt}`);
      await new Promise((res) => setTimeout(res, delay * attempt));
    }
  }
}

module.exports = { withRetry, callExternalAPI };