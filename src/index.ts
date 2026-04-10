export default {
	async fetch(request, env) {

		if (request.method === "GET") {
			return new Response("Freelance radar online")
		}

		if (request.method !== 'POST') {
			return new Response('Method not allowed', { status: 405 });
		}

		const payload = await request.json();

		const message = buildMessage(payload);

		await fetch(`https://api.telegram.org/bot${env.TELEGRAM_TOKEN}/sendMessage`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				chat_id: env.CHAT_ID,
				text: message,
			}),
		});

		return new Response('ok');
	},
};

function buildMessage(payload) {
	let text = `🚀 Freelance Opportunities (${payload.source})\n\n`;

	for (const op of payload.opportunities) {
		text += `• ${op.title}\n`;
		text += `Budget: ${op.budget}\n`;
		text += `${op.url}\n\n`;
	}

	return text;
}
