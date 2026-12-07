exports.handler = async function (event) {
    if (event.httpMethod !== "POST") {
        return {
            statusCode: 405,
            body: JSON.stringify({ error: "Method not allowed" })
        };
    }

    const secretKey = process.env.YOCO_SECRET_KEY;
    if (!secretKey) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "Missing YOCO_SECRET_KEY environment variable in Netlify" })
        };
    }

    try {
        const {
            amountInCents,
            description,
            customerName,
            customerEmail,
            customerPhone,
            deliveryMethod,
            shippingAddress
        } = JSON.parse(event.body || "{}");

        const cents = Number(amountInCents);

        if (!cents || cents < 200) {
            return {
                statusCode: 400,
                body: JSON.stringify({ error: "Invalid payment amount" })
            };
        }

        const origin = event.headers.origin || "https://bodiedhairsa.co.za";

        const response = await fetch("https://payments.yoco.com/api/checkouts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${secretKey}`
            },
            body: JSON.stringify({
                amount: cents,
                currency: "ZAR",
                successUrl: `${origin}/product.html?payment=success`,
                cancelUrl: `${origin}/product.html?payment=cancelled`,
                failureUrl: `${origin}/product.html?payment=failed`,
                metadata: {
                    product: description || "Bodiedhair.sa Wig Order",
                    customerName: customerName || "",
                    customerEmail: customerEmail || "",
                    customerPhone: customerPhone || "",
                    deliveryMethod: deliveryMethod || "",
                    shippingAddress: shippingAddress || ""
                }
            })
        });

        const data = await response.json();

        if (!response.ok || !data.redirectUrl) {
            return {
                statusCode: response.status || 502,
                body: JSON.stringify({ error: data.message || "Failed to create Yoco checkout session" })
            };
        }

        return {
            statusCode: 200,
            body: JSON.stringify({ redirectUrl: data.redirectUrl, id: data.id })
        };
    } catch (err) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: err.message || "Server error creating checkout" })
        };
    }
};