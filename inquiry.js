export async function onRequestPost({ request, env }) {

    try {

        const data = await request.json();

        const {
            name,
            email,
            phone,
            service,
            message
        } = data;

        // CHECK REQUIRED INFORMATION

        if (!name || !email || !phone || !service || !message) {

            return new Response(
                JSON.stringify({
                    error: "Please complete all fields."
                }),
                {
                    status: 400,
                    headers: {
                        "Content-Type": "application/json"
                    }
                }
            );

        }

        // CHECK EMAIL FORMAT

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            return new Response(
                JSON.stringify({
                    error: "Please enter a valid email address."
                }),
                {
                    status: 400,
                    headers: {
                        "Content-Type": "application/json"
                    }
                }
            );

        }

        // GET COMPANY WHATSAPP NUMBER

        const whatsappNumber = env.WHATSAPP_NUMBER;

        if (!whatsappNumber) {

            return new Response(
                JSON.stringify({
                    error: "WhatsApp configuration is missing."
                }),
                {
                    status: 500,
                    headers: {
                        "Content-Type": "application/json"
                    }
                }
            );

        }

        // CREATE WHATSAPP MESSAGE

        const whatsappMessage = `
NEW WEBSITE ENQUIRY

Company: Atobee Mining Consult

Name: ${name}

Email: ${email}

Phone: ${phone}

Area of Interest: ${service}

Message:
${message}
        `.trim();

        // CREATE WHATSAPP URL

        const whatsappUrl =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        return new Response(
            JSON.stringify({
                success: true,
                whatsappUrl: whatsappUrl
            }),
            {
                status: 200,
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

    } catch (error) {

        return new Response(
            JSON.stringify({
                error: "Unable to process your enquiry."
            }),
            {
                status: 500,
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

    }

}