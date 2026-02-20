import React, { useState, useCallback, useEffect } from 'react';
import {
    X, ChevronLeft, ChevronRight, Clock, CheckCircle2,
    Loader, CalendarCheck, MessageCircle, User, Phone, Mail
} from 'lucide-react';
import { submitBooking, trackWhatsAppLead, BookingPayload } from '../services/bookingService';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '../constants';

// ── Types ──────────────────────────────────────────────────────────
interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
}

type Step = 'calendar' | 'time' | 'form' | 'success' | 'error';

// ── Helpers ────────────────────────────────────────────────────────

/** Gera os dias do mês atual + próximo */
function buildCalendarDays(year: number, month: number) {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const days: Array<{ day: number; date: Date; available: boolean }> = [];

    // padding antes do dia 1
    for (let i = 0; i < firstDay; i++) days.push({ day: 0, date: new Date(0), available: false });

    for (let d = 1; d <= daysInMonth; d++) {
        const date = new Date(year, month, d);
        const dow = date.getDay();
        // Fins de semana e datas passadas indisponíveis
        const weekday = dow > 0 && dow < 6;
        const future = date >= today;
        // Simula agenda: bloqueia algumas datas aleatórias com base no dia
        const notBlocked = d % 7 !== 3 && d % 11 !== 0;
        days.push({ day: d, date, available: weekday && future && notBlocked });
    }
    return days;
}

const MONTH_NAMES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const DAY_NAMES = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];

/** Horários disponíveis simulados — no backend, virão do Google Calendar */
const AVAILABLE_TIMES = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];

// ── Component ──────────────────────────────────────────────────────
const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
    const today = new Date();
    const [step, setStep] = useState<Step>('calendar');
    const [year, setYear] = useState(today.getFullYear());
    const [month, setMonth] = useState(today.getMonth());
    const [selDate, setSelDate] = useState<Date | null>(null);
    const [selTime, setSelTime] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [errMsg, setErrMsg] = useState('');
    const [form, setForm] = useState({ name: '', phone: '', email: '' });

    // Lock body scroll when open
    useEffect(() => {
        if (isOpen) document.body.classList.add('modal-open');
        else document.body.classList.remove('modal-open');
        return () => document.body.classList.remove('modal-open');
    }, [isOpen]);

    // Reset on close
    const handleClose = useCallback(() => {
        if (loading) return;
        onClose();
        setTimeout(() => {
            setStep('calendar'); setSelDate(null); setSelTime(null);
            setForm({ name: '', phone: '', email: '' }); setErrMsg('');
        }, 300);
    }, [loading, onClose]);

    // Navigation
    const prevMonth = () => {
        if (month === 0) { setYear(y => y - 1); setMonth(11); }
        else setMonth(m => m - 1);
    };
    const nextMonth = () => {
        if (month === 11) { setYear(y => y + 1); setMonth(0); }
        else setMonth(m => m + 1);
    };

    const days = buildCalendarDays(year, month);

    const handleDayClick = (date: Date) => {
        setSelDate(date);
        setSelTime(null);
        setStep('time');
    };

    const handleTimeClick = (t: string) => {
        setSelTime(t);
        setStep('form');
    };

    // ── Submit booking to n8n Webhook 1 ──────────────────────────────
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selDate || !selTime || !form.name || !form.phone) return;
        setLoading(true);

        /**
         * ESTRATÉGIA DE REDUÇÃO DE FRICÇÃO:
         * O payload é mínimo (nome + telefone obrigatórios, e-mail opcional).
         * Quanto menos campos, maior a taxa de conversão.
         * O backend n8n se encarrega de buscar dados adicionais via CRM.
         */
        const payload: BookingPayload = {
            name: form.name,
            phone: form.phone,
            email: form.email || undefined,
            date: selDate.toISOString().split('T')[0],
            time: selTime,
        };

        const result = await submitBooking(payload);
        setLoading(false);

        if (result.success) {
            setStep('success');
        } else {
            setErrMsg(result.message);
            setStep('error');
        }
    };

    // ── WhatsApp redirect (Webhook 2 — fire & forget) ─────────────
    const handleWhatsApp = () => {
        /**
         * ESTRATÉGIA: fire-and-forget tracking. O usuário é redirecionado
         * IMEDIATAMENTE para o WhatsApp, sem qualquer loading state.
         * O webhook de lead é disparado em background, sem travar o UX.
         */
        trackWhatsAppLead(); // não awaitar — zero fricção
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
        window.open(url, '_blank');
        handleClose();
    };

    const formatDate = (d: Date) =>
        d.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' });

    if (!isOpen) return null;

    return (
        /*
         * Backdrop — clique fora fecha o modal.
         * overflow-y-auto garante scroll em telas pequenas.
         */
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/60 backdrop-blur-sm overflow-y-auto"
            onClick={e => e.target === e.currentTarget && handleClose()}
            role="dialog"
            aria-modal="true"
            aria-label="Modal de agendamento"
        >
            <div className="relative w-full max-w-2xl my-8 bg-beige-light rounded-3xl shadow-modal overflow-hidden">

                {/* ── Header ──────────────────────────────────────────────── */}
                <div className="relative bg-navy-gradient px-8 py-6 flex items-center justify-between"
                    style={{ background: 'linear-gradient(135deg, #0d2555 0%, #153972 100%)' }}>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                            <CalendarCheck size={20} className="text-gold-DEFAULT" style={{ color: '#E3C986' }} />
                        </div>
                        <div>
                            <h2 className="font-display font-bold text-white text-lg leading-none">
                                Agendar Consulta
                            </h2>
                            <p className="font-sans text-xs text-white/50 mt-0.5">
                                {step === 'calendar' && 'Escolha uma data disponível'}
                                {step === 'time' && selDate && formatDate(selDate)}
                                {step === 'form' && selDate && `${formatDate(selDate)} — ${selTime}`}
                                {step === 'success' && 'Confirmado!'}
                                {step === 'error' && 'Ocorreu um problema'}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={handleClose}
                        disabled={loading}
                        className="w-9 h-9 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors"
                        aria-label="Fechar"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* ── Step: Calendar ─────────────────────────────────────── */}
                {step === 'calendar' && (
                    <div className="p-8">
                        {/* Month navigation */}
                        <div className="flex items-center justify-between mb-6">
                            <button onClick={prevMonth} className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-beige transition-colors text-navy">
                                <ChevronLeft size={20} />
                            </button>
                            <span className="font-display font-bold text-navy text-lg">
                                {MONTH_NAMES[month]} {year}
                            </span>
                            <button onClick={nextMonth} className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-beige transition-colors text-navy">
                                <ChevronRight size={20} />
                            </button>
                        </div>

                        {/* Day headers */}
                        <div className="grid grid-cols-7 mb-2">
                            {DAY_NAMES.map(d => (
                                <div key={d} className="text-center font-sans text-[10px] font-bold uppercase tracking-widest text-muted py-2">
                                    {d}
                                </div>
                            ))}
                        </div>

                        {/* Days grid */}
                        <div className="grid grid-cols-7 gap-1">
                            {days.map((cell, i) => (
                                <div key={i} className="aspect-square">
                                    {cell.day === 0 ? null : (
                                        <button
                                            onClick={() => cell.available && handleDayClick(cell.date)}
                                            disabled={!cell.available}
                                            className={`w-full h-full rounded-xl font-sans text-sm font-medium transition-all duration-150 ${cell.available
                                                    ? 'text-navy hover:bg-navy hover:text-white cursor-pointer hover:-translate-y-0.5 hover:shadow-soft'
                                                    : 'text-muted/30 cursor-not-allowed'
                                                }`}
                                        >
                                            {cell.day}
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Legend */}
                        <div className="flex items-center gap-4 mt-6 pt-5 border-t border-beige">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-navy" />
                                <span className="font-sans text-xs text-muted">Disponível</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-beige-light border border-beige" />
                                <span className="font-sans text-xs text-muted/50">Indisponível</span>
                            </div>
                        </div>

                        {/* Alternative: WhatsApp */}
                        <div className="mt-6 pt-5 border-t border-beige text-center">
                            <p className="font-sans text-sm text-muted mb-3">
                                Prefere tirar dúvidas antes de agendar?
                            </p>
                            <button
                                onClick={handleWhatsApp}
                                className="inline-flex items-center gap-2 border-2 border-navy/20 text-navy hover:border-navy hover:bg-navy hover:text-white rounded-full px-5 py-2.5 font-sans font-medium text-sm transition-all duration-200"
                            >
                                <MessageCircle size={16} />
                                Falar com a Equipe no WhatsApp
                            </button>
                        </div>
                    </div>
                )}

                {/* ── Step: Time Picker ──────────────────────────────────── */}
                {step === 'time' && (
                    <div className="p-8">
                        <button
                            onClick={() => setStep('calendar')}
                            className="inline-flex items-center gap-1 text-sm text-muted hover:text-navy mb-6 transition-colors"
                        >
                            <ChevronLeft size={16} /> Voltar
                        </button>
                        <h3 className="font-display font-bold text-navy text-xl mb-2">
                            Horários Disponíveis
                        </h3>
                        <p className="font-sans text-sm text-muted mb-6">
                            {selDate && formatDate(selDate)}
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {AVAILABLE_TIMES.map(t => (
                                <button
                                    key={t}
                                    onClick={() => handleTimeClick(t)}
                                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 border-navy/10 bg-white hover:border-navy hover:bg-navy hover:text-white font-sans font-semibold text-navy text-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-soft"
                                >
                                    <Clock size={14} />
                                    {t}
                                </button>
                            ))}
                        </div>
                        <p className="font-sans text-xs text-muted/60 mt-5 text-center">
                            Todos os horários no fuso de Brasília (GMT-3)
                        </p>
                    </div>
                )}

                {/* ── Step: Confirm Form ─────────────────────────────────── */}
                {step === 'form' && (
                    <div className="p-8">
                        <button
                            onClick={() => setStep('time')}
                            className="inline-flex items-center gap-1 text-sm text-muted hover:text-navy mb-6 transition-colors"
                        >
                            <ChevronLeft size={16} /> Voltar
                        </button>
                        <h3 className="font-display font-bold text-navy text-xl mb-2">
                            Confirmar Agendamento
                        </h3>
                        {/* Selected slot summary */}
                        <div className="bg-white rounded-2xl px-5 py-4 mb-6 border border-beige flex items-center gap-3 shadow-soft">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                                style={{ background: 'linear-gradient(135deg, #C5A059, #E3C986)' }}>
                                <CalendarCheck size={18} className="text-white" />
                            </div>
                            <div>
                                <p className="font-sans font-semibold text-navy text-sm leading-none">
                                    {selDate && formatDate(selDate)} — {selTime}
                                </p>
                                <p className="font-sans text-xs text-muted mt-0.5">
                                    Consulta com Dra. Aline Lima · Nutrição Integrativa
                                </p>
                            </div>
                        </div>

                        {/*
             * ESTRATÉGIA DE REDUÇÃO DE FRICÇÃO:
             * Apenas 3 campos — nome, telefone (obrigatório) e email (opcional).
             * Menos campos = menos abandono = mais conversão.
             * O backend n8n enriquece os dados automaticamente.
             */}
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Nome */}
                            <div className="relative">
                                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted/50" />
                                <input
                                    type="text"
                                    value={form.name}
                                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                                    placeholder="Seu nome completo *"
                                    required
                                    className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-beige bg-white font-sans text-sm text-navy placeholder:text-muted/40 focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/10 transition-all"
                                />
                            </div>

                            {/* WhatsApp */}
                            <div className="relative">
                                <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted/50" />
                                <input
                                    type="tel"
                                    value={form.phone}
                                    onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                                    placeholder="WhatsApp com DDD *"
                                    required
                                    className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-beige bg-white font-sans text-sm text-navy placeholder:text-muted/40 focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/10 transition-all"
                                />
                            </div>

                            {/* Email opcional */}
                            <div className="relative">
                                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted/50" />
                                <input
                                    type="email"
                                    value={form.email}
                                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                                    placeholder="E-mail (opcional)"
                                    className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-beige bg-white font-sans text-sm text-navy placeholder:text-muted/40 focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/10 transition-all"
                                />
                            </div>

                            {/* CTA - Gold button */}
                            <button
                                type="submit"
                                disabled={loading || !form.name || !form.phone}
                                className="w-full btn-gold disabled:opacity-50 disabled:cursor-not-allowed text-white font-sans font-bold text-base py-4 rounded-xl flex items-center justify-center gap-3 shadow-gold"
                            >
                                {loading
                                    ? <><Loader size={20} className="animate-spin" /> Confirmando...</>
                                    : <><CalendarCheck size={20} /> Confirmar Agendamento</>
                                }
                            </button>

                            <p className="font-sans text-center text-xs text-muted/50 leading-relaxed">
                                Após confirmar, você receberá o link de pagamento no WhatsApp.
                                Sem compromisso até a confirmação do pagamento.
                            </p>
                        </form>
                    </div>
                )}

                {/* ── Step: Success ──────────────────────────────────────── */}
                {step === 'success' && (
                    <div className="p-10 flex flex-col items-center text-center gap-5">
                        <div className="w-20 h-20 rounded-full flex items-center justify-center"
                            style={{ background: 'linear-gradient(135deg, #C5A059, #E3C986)' }}>
                            <CheckCircle2 size={40} className="text-white" />
                        </div>
                        <h3 className="font-display font-bold text-navy text-3xl">
                            Agendamento Confirmado!
                        </h3>
                        <p className="font-sans text-muted text-base leading-relaxed max-w-sm">
                            Você receberá uma mensagem no WhatsApp <strong className="text-navy">{form.phone}</strong> com o
                            link de pagamento e a confirmação da consulta.
                        </p>
                        <div className="bg-white rounded-2xl px-6 py-4 border border-beige w-full text-left shadow-soft">
                            <p className="font-sans font-semibold text-navy text-sm">{selDate && formatDate(selDate)} · {selTime}</p>
                            <p className="font-sans text-xs text-muted mt-0.5">Nutrição Integrativa — Dra. Aline Lima</p>
                        </div>
                        <button
                            onClick={handleClose}
                            className="mt-2 btn-gold text-white font-sans font-semibold px-10 py-3.5 rounded-full shadow-gold"
                        >
                            Fechar
                        </button>
                    </div>
                )}

                {/* ── Step: Error ────────────────────────────────────────── */}
                {step === 'error' && (
                    <div className="p-10 flex flex-col items-center text-center gap-5">
                        <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center">
                            <X size={32} className="text-red-400" />
                        </div>
                        <h3 className="font-display font-bold text-navy text-2xl">
                            Algo deu errado
                        </h3>
                        <p className="font-sans text-muted text-sm leading-relaxed max-w-sm">{errMsg}</p>
                        <div className="flex flex-col sm:flex-row gap-3">
                            <button
                                onClick={() => setStep('form')}
                                className="border-2 border-navy text-navy font-sans font-semibold px-7 py-3 rounded-full hover:bg-navy hover:text-white transition-colors"
                            >
                                Tentar Novamente
                            </button>
                            <button
                                onClick={handleWhatsApp}
                                className="btn-gold text-white font-sans font-semibold px-7 py-3 rounded-full shadow-gold flex items-center gap-2"
                            >
                                <MessageCircle size={16} />
                                Agendar via WhatsApp
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BookingModal;
