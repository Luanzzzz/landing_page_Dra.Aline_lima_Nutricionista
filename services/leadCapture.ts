import { LeadFormData } from '../types';

/**
 * n8n Webhook URL — replace with your actual n8n production URL.
 *
 * ARCHITECTURE (ROI IMPACT):
 * This single endpoint triggers the full automation pipeline:
 *
 * 1. n8n receives the lead data (nome, whatsapp, email, dores[])
 * 2. n8n calls a Python microservice (LangChain + OpenAI GPT-4o) that:
 *    - Analyzes the selected pain points (dores[])
 *    - Classifies the lead urgency: "ALTA" / "MÉDIA" / "BAIXA"
 *    - Generates a personalized initial message for the WhatsApp follow-up
 * 3. n8n then:
 *    a. Sends the PDF guide to the lead's WhatsApp (via unofficial WhatsApp API / Evolution API)
 *    b. Creates a card in the secretary's CRM with:
 *       - Lead name, contact, pain profile, urgency score
 *       - The AI-generated opening message for the consultation call
 *
 * ROI: Every lead that downloads the guide is immediately classified and
 * followed up within minutes via WhatsApp — eliminating cold follow-up delays
 * and allowing the team to prioritize HIGH urgency leads first.
 */
const N8N_WEBHOOK_URL = 'https://seu-n8n.app/webhook/lead-aline';

export interface LeadCaptureResult {
    success: boolean;
    message: string;
}

/**
 * Submits the lead form data to the n8n automation webhook.
 * On success, n8n handles: PDF delivery → WhatsApp → CRM card creation.
 */
export async function submitLeadToN8n(data: LeadFormData): Promise<LeadCaptureResult> {
    try {
        const response = await fetch(N8N_WEBHOOK_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                ...data,
                // Add metadata for n8n workflow routing
                source: 'landing_page_guia',
                timestamp: new Date().toISOString(),
                // dores[] is the key signal for LangChain lead scoring
                doresCount: data.dores.length,
            }),
        });

        if (!response.ok) {
            throw new Error(`Webhook error: ${response.status}`);
        }

        return { success: true, message: 'Lead capturado com sucesso.' };
    } catch (error) {
        // In production, log to your monitoring service (Sentry, etc.)
        console.error('[LeadCapture] Failed to submit lead:', error);
        return { success: false, message: 'Falha ao enviar. Tente novamente.' };
    }
}
