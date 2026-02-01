// webhook.js
// Sends webhook events TO your backend webhook endpoint

const WEBHOOK_URL = "https://onlinegamebackendev--hihierston.replit.app/webhooks/receive";

// IMPORTANT: Replace this with your real key from .env
const API_KEY = "8f3c1a9e2b7d4c8f9a1b2c3d4e5f60718293a4b5c6d7e8f90123456789abcdef";

/**
 * Send a webhook event to your backend
 * @param {string} eventType - The event name (e.g., "player.join", "purchase", "level.up")
 * @param {object} payload - The event data
 */
export async function sendWebhook(eventType, payload = {}) {
  const body = {
    type: eventType,
    timestamp: Date.now(),
    data: payload
  };

  try {
    const response = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY
      },
      body: JSON.stringify(body)
    });

    if (!response.ok) {
      throw new Error(`Webhook failed: ${response.status} ${response.statusText}`);
    }

    const result = await response.json();
    console.log("Webhook delivered:", result);
    return result;

  } catch (error) {
    console.error("Webhook delivery error:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Send a test webhook to verify everything works
 */
export async function sendTestWebhook() {
  return sendWebhook("test.event", {
    message: "Webhook system online",
    time: new Date().toISOString()
  });
}
