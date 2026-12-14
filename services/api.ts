import { LeadFormData } from '../types';
import { WHATSAPP_NUMBER } from '../constants';

export type Periodo = 'manha' | 'tarde';

export interface BookingPayload {
  name: string;
  phone: string;
  email?: string;
  date: string;
  periodo: Periodo;
  observacao?: string;
  consentimento: boolean;
  website?: string;
}

export interface ApiResult {
  success: boolean;
  message: string;
  guiaUrl?: string;
  fallbackWhatsApp?: boolean;
}

function apiBase(): string | undefined {
  const raw = import.meta.env.VITE_API_URL;
  if (!raw || !raw.trim()) return undefined;
  return raw.replace(/\/$/, '');
}

function openWhatsApp(message: string): void {
  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    '_blank',
    'noopener,noreferrer',
  );
}

function leadWhatsAppMessage(data: LeadFormData): string {
  const queixa = data.dores.length ? data.dores.join(', ') : 'não informada';
  return [
    'Olá, Dra. Aline! Quero receber o guia de saúde intestinal.',
    `Nome: ${data.nome}`,
    `WhatsApp: ${data.whatsapp}`,
    data.email ? `E-mail: ${data.email}` : null,
    `Queixa: ${queixa}`,
  ].filter(Boolean).join('\n');
}

function bookingWhatsAppMessage(payload: BookingPayload): string {
  const periodo = payload.periodo === 'manha' ? 'manhã' : 'tarde';
  return [
    'Olá, Dra. Aline! Gostaria de solicitar uma consulta.',
    `Nome: ${payload.name}`,
    `WhatsApp: ${payload.phone}`,
    payload.email ? `E-mail: ${payload.email}` : null,
    `Data preferida: ${payload.date}`,
    `Período: ${periodo}`,
    payload.observacao ? `Observação: ${payload.observacao}` : null,
  ].filter(Boolean).join('\n');
}

async function postJson(path: string, body: unknown): Promise<Response> {
  const base = apiBase();
  if (!base) throw new Error('VITE_API_URL ausente');
  return fetch(`${base}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

export async function submitLead(data: LeadFormData): Promise<ApiResult> {
  const fallback = (): ApiResult => {
    openWhatsApp(leadWhatsAppMessage(data));
    return {
      success: true,
      fallbackWhatsApp: true,
      message: 'Não foi possível falar com o servidor. Abrimos o WhatsApp com os seus dados.',
    };
  };

  if (!apiBase()) return fallback();

  try {
    const res = await postJson('/api/leads', {
      nome: data.nome,
      email: data.email || null,
      telefone: data.whatsapp,
      queixa: data.dores.length ? data.dores.join('; ') : null,
      consentimento: true,
      website: data.website || '',
    });
    if (!res.ok) return fallback();
    const json = (await res.json()) as { guia_url?: string };
    return {
      success: true,
      message: 'Lead enviado.',
      guiaUrl: json.guia_url,
    };
  } catch {
    return fallback();
  }
}

export async function submitBooking(payload: BookingPayload): Promise<ApiResult> {
  const fallback = (): ApiResult => {
    openWhatsApp(bookingWhatsAppMessage(payload));
    return {
      success: true,
      fallbackWhatsApp: true,
      message: 'Não foi possível falar com o servidor. Abrimos o WhatsApp com os seus dados.',
    };
  };

  if (!apiBase()) return fallback();

  try {
    const res = await postJson('/api/agendamentos', {
      nome: payload.name,
      email: payload.email || null,
      telefone: payload.phone,
      data_preferida: payload.date,
      periodo: payload.periodo,
      observacao: payload.observacao || null,
      consentimento: payload.consentimento,
      website: payload.website || '',
    });
    if (!res.ok) return fallback();
    return {
      success: true,
      message: 'Solicitação enviada, a Dra. vai confirmar pelo WhatsApp.',
    };
  } catch {
    return fallback();
  }
}
