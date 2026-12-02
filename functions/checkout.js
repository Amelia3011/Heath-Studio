export async function onRequestPost(context) {
    try {
        const bodyText = await context.request.text();
        const rawKey = context.env.HITPAY_API_KEY;
        const HITPAY_API_KEY = rawKey ? rawKey.trim() : "";

        if (!HITPAY_API_KEY) {
            return new Response(
                JSON.stringify({
                    error: "Missing HITPAY_API_KEY in Cloudflare Production Secrets."
                }),
                { status: 500, headers: { "Content-Type": "application/json" } }
            );
        }

        const response = await fetch("https://api.hit-pay.com/v1/payment-requests", {
            method: "POST",
            headers: {
                "X-BUSINESS-API-KEY": HITPAY_API_KEY,
                "Content-Type": "application/x-www-form-urlencoded",
                "X-Requested-With": "XMLHttpRequest"
            },
            body: bodyText
        });

        const responseText = await response.text();
        let data;
        try {
            data = JSON.parse(responseText);
        } catch (e) {
            data = {
                error: "HitPay returned an unexpected response.",
                raw: responseText.slice(0, 200)
            };
        }

        return new Response(JSON.stringify(data), {
            status: response.status,
            headers: { "Content-Type": "application/json" }
        });

    } catch (error) {
        return new Response(
            JSON.stringify({ error: "Backend connection failed: " + error.message }),
            { status: 500, headers: { "Content-Type": "application/json" } }
        );
    }
}
