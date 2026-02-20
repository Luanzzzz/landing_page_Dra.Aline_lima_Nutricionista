/**
 * bookingService.ts
 * ══════════════════════════════════════════════════════════════════
 * Camada de integração com webhooks n8n para a estratégia de
 * Dual-Booking da Dra. Aline Lima.
 *
 * ARQUITECTURA DO BACKEND (n8n):
 *
 * WEBHOOK 1 — Express Booking (Agendamento Automático):
 *   POST → N8N_BOOKING_WEBHOOK
 *   Payload: { name, phone, date, time, email? }
 *   n8n executa em paralelo:
 *     1. google-calendar: cria evento + bloqueia o slot (evita duplo agendamento)
 *     2. payment-gateway: gera link via Stripe ou Hotmart e envia por WhatsApp/Email
 *     3. crm: cria card no Monday.com / Notion com status "Aguardando Pagamento"
 *     4. whatsapp: envia confirmação automática ao paciente (Evolution API)
 *
 * WEBHOOK 2 — WhatsApp Lead (Ação Secundária):
 *   POST → N8N_WHATSAPP_WEBHOOK
 *   Payload: { source, timestamp, userAgent, referrer? }
 *   n8n executa:
 *     1. crm: cria card com status "Lead WhatsApp - Qualificação Necessária"
 *     2. slack/telegram: notifica a secretária em tempo real
 *     3. warmup: aguarda 5 min e envia template de boas-vindas automático
 *
 * ROI: esse fluxo elimina a necessidade de uma secretária monitorar mensagens
 * 24/7, e converte leads frios em agendamentos pagos de forma automatizada.
 * ══════════════════════════════════════════════════════════════════
 */

// ── Webhook URLs — substitua pelos URLs reais do seu n8n ──────────
const N8N_BOOKING_WEBHOOK = 'https://seu-n8n.app/webhook/booking-aline';
const N8N_WHATSAPP_WEBHOOK = 'https://seu-n8n.app/webhook/whatsapp-lead-aline';

export interface BookingPayload {
    name: string;
    phone: string;
    email?: string;
    date: string; // ISO date: "2026-03-15"
    time: string; // "10:00"
}

export interface WebhookResult {
    success: boolean;
    message: string;
    data?: Record<string, unknown>;
}

/**
 * submitBooking
 * Envia o agendamento para o n8n, que:
 *   1. Bloqueia o slot no Google Calendar da Dra. Aline
 *   2. Gera e envia o link de pagamento
 *   3. Registra no CRM
 */
export async function submitBooking(payload: BookingPayload): Promise<WebhookResult> {
    try {
        const res = await fetch(N8N_BOOKING_WEBHOOK, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                ...payload,
                source: 'landing_page_booking_modal',
                timestamp: new Date().toISOString(),
            }),
        });

        if (!res.ok) {
            // Se o webhook falhar, ainda abrimos o WhatsApp como fallback
            return {
                success: false,
                message: 'Serviço indisponível. Por favor, use o WhatsApp para agendar.',
            };
        }

        return {
            success: true,
            message: 'Agendamento confirmado! Você receberá o link de pagamento no WhatsApp em instantes.',
        };
    } catch {
        return {
            success: false,
            message: 'Não foi possível confirmar. Verifique sua conexão ou use o WhatsApp.',
        };
    }
}

/**
 * trackWhatsAppLead
 * Dispara silenciosamente o webhook de lead quando o usuário clica
 * em "Falar com a Equipe". Não bloqueia a navegação para o WhatsApp.
 *
 * Estratégia de redução de fricção: fire-and-forget (não await).
 * O usuário é redirecionado imediatamente, sem loading state.
 */
export function trackWhatsAppLead(): void {
    // fire-and-forget — não interferimos no UX do redirect para o WhatsApp
    fetch(N8N_WHATSAPP_WEBHOOK, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            source: 'landing_page_whatsapp_button',
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent,
            referrer: document.referrer || 'direct',
        }),
    }).catch(() => {
        // silenciar erros — o UX não pode ser afetado por falhas de tracking
    });
}
