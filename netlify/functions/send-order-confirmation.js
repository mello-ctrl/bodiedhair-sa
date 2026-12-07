exports.handler = async function (event) {
    if (event.httpMethod !== "POST") {
        return {
            statusCode: 405,
            body: JSON.stringify({ error: "Method not allowed" })
        };
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    if (!resendApiKey) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "Missing RESEND_API_KEY environment variable in Netlify" })
        };
    }

    try {
        const order = JSON.parse(event.body || "{}");
        const ownerEmail = order.ownerEmail || "Thembelihlensimbi@gmail.com";
        const customerEmail = (order.customerEmail || "").trim();

        if (!customerEmail) {
            return {
                statusCode: 400,
                body: JSON.stringify({ error: "Missing customerEmail" })
            };
        }

        const fromAddress = process.env.RESEND_FROM_EMAIL || "Bodiedhair.sa <onboarding@resend.dev>";

        const summaryLines = [
            `Wig / Item: ${order.product || "N/A"}`,
            `Delivery Option: ${order.deliveryMethod || "N/A"}`,
            `Shipping / Collection Info: ${order.shippingAddress || "N/A"}`,
            `Payment Plan: ${order.paymentPlan || "N/A"}`,
            `Amount Charged Now: ${order.amountPaidNow || "N/A"}`,
            `Total Order Value: ${order.orderTotal || "N/A"}`,
            `Customer Email: ${customerEmail}`,
            `Customer Phone: ${order.customerPhone || "N/A"}`
        ].join("\n");

        const sendEmail = async ({ to, subject, text }) => {
            const response = await fetch("https://api.resend.com/emails", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${resendApiKey}`
                },
                body: JSON.stringify({
                    from: fromAddress,
                    to: [to],
                    subject,
                    text
                })
            });

            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || `Resend failed for ${to}`);
            }
            return data;
        };

        // 1. Send order alert to Bodiedhair.sa owner
        await sendEmail({
            to: ownerEmail,
            subject: `New Bodiedhair.sa Order: ${order.product || "Wig Order"}`,
            text: `You have a new order on Bodiedhair.sa:\n\n${summaryLines}\n\nStore Contact: 073 292 9543 | 453 Lilian Ngoyi Road`
        });

        // 2. Send order confirmation to customer
        await sendEmail({
            to: customerEmail,
            subject: `Order Confirmation — Bodiedhair.sa`,
            text: `Thank you for your order with Bodiedhair.sa!\n\nHere are your order details:\n\n${summaryLines}\n\nQuestions or updates? WhatsApp/Call 073 292 9543 or reply to ${ownerEmail}.`
        });

        return {
            statusCode: 200,
            body: JSON.stringify({ sent: true })
        };
    } catch (err) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: err.message || "Failed to send confirmation emails" })
        };
    }
};