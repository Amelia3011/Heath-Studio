export async function onRequestPost(context) {
    try {
        const bodyText = await context.request.text();
        const HITPAY_API_KEY = context.env.HITPAY_API_KEY;

        if (!HITPAY_API_KEY) {
            return new Response(
                JSON.stringify({ error: "Missing HITPAY_API_KEY in Cloudflare settings." }),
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

        const data = await response.json();

        return new Response(JSON.stringify(data), {
            status: response.status,
            headers: { "Content-Type": "application/json" }
        });

    } catch (error) {
        return new Response(JSON.stringify({ error: "Backend connection failed." }), { 
            status: 500,
            headers: { "Content-Type": "application/json" }
        });
    }
}
