import React, { useState, useCallback, useEffect } from 'react';
import {
    X, ChevronLeft, ChevronRight, CheckCircle2,
    Loader, CalendarCheck, MessageCircle, User, Phone, Mail, Sun, Sunset
} from 'lucide-react';
import { submitBooking, BookingPayload } from '../services/api';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '../constants';
import { isValidBrPhone } from '../utils/phone';

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
}

type Periodo = 'manha' | 'tarde';
type Step = 'calendar' | 'period' | 'form' | 'success' | 'error';

function toLocalISODate(date: Date): string {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function startOfToday(): Date {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return today;
}

function isSunday(date: Date): boolean {
    return date.getDay() === 0;
}

function isPastDay(date: Date): boolean {
    return date < startOfToday();
}

function isPeriodPast(date: Date, periodo: Periodo): boolean {
    const now = new Date();
    if (toLocalISODate(date) !== toLocalISODate(now)) return false;
    if (periodo === 'manha') return now.getHours() >= 12;
    return now.getHours() >= 18;
}

function buildCalendarDays(year: number, month: number) {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days: Array<{ day: number; date: Date; available: boolean }> = [];

    for (let i = 0; i < firstDay; i++) days.push({ day: 0, date: new Date(0), available: false });

    for (let d = 1; d <= daysInMonth; d++) {
        const date = new Date(year, month, d);
        const available = !isSunday(date) && !isPastDay(date);
        days.push({ day: d, date, available });
    }
    return days;
}

const MONTH_NAMES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const DAY_NAMES = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
    const today = new Date();
    const [step, setStep] = useState<Step>('calendar');
    const [year, setYear] = useState(today.getFullYear());
    const [month, setMonth] = useState(today.getMonth());
    const [selDate, setSelDate] = useState<Date | null>(null);
    const [selPeriodo, setSelPeriodo] = useState<Periodo | null>(null);
    const [loading, setLoading] = useState(false);
    const [errMsg, setErrMsg] = useState('');
    const [form, setForm] = useState({ name: '', phone: '', email: '', observacao: '', website: '' });
    const [consentimento, setConsentimento] = useState(false);

    useEffect(() => {
        if (isOpen) document.body.classList.add('modal-open');
        else document.body.classList.remove('modal-open');
        return () => document.body.classList.remove('modal-open');
    }, [isOpen]);

    const handleClose = useCallback(() => {
        if (loading) return;
        onClose();
        setTimeout(() => {
            setStep('calendar'); setSelDate(null); setSelPeriodo(null);
            setForm({ name: '', phone: '', email: '', observacao: '', website: '' });
            setConsentimento(false);
            setErrMsg('');
        }, 300);
    }, [loading, onClose]);

    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') handleClose();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [isOpen, handleClose]);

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
        setSelPeriodo(null);
        setStep('period');
    };

    const handlePeriodClick = (periodo: Periodo) => {
        if (!selDate || isPeriodPast(selDate, periodo)) return;
        setSelPeriodo(periodo);
        setStep('form');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selDate || !selPeriodo || !form.name || !form.phone) return;
        if (!isValidBrPhone(form.phone)) {
            setErrMsg('Informe um WhatsApp válido com DDD, por exemplo (11) 97669-0933.');
            setStep('error');
            return;
        }
        if (!consentimento) {
            setErrMsg('É necessário autorizar o contato para enviar a solicitação.');
            setStep('error');
            return;
        }
        setLoading(true);

        const payload: BookingPayload = {
            name: form.name,
            phone: form.phone,
            email: form.email || undefined,
            date: toLocalISODate(selDate),
            periodo: selPeriodo,
            observacao: form.observacao || undefined,
            consentimento,
            website: form.website,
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

    const handleWhatsApp = () => {
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
        window.open(url, '_blank');
        handleClose();
    };

    const formatDate = (d: Date) =>
        d.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' });

    const periodoLabel = (p: Periodo) => (p === 'manha' ? 'Manhã' : 'Tarde');

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/60 backdrop-blur-sm overflow-y-auto"
            onClick={e => e.target === e.currentTarget && handleClose()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
        >
            <div className="relative w-full max-w-2xl my-8 bg-beige-light rounded-3xl shadow-modal overflow-hidden">

                <div className="relative bg-navy-gradient px-8 py-6 flex items-center justify-between"
                    style={{ background: 'linear-gradient(135deg, #0d2555 0%, #153972 100%)' }}>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                            <CalendarCheck size={20} className="text-gold" />
                        </div>
                        <div>
                            <h2 id="booking-modal-title" className="font-display font-bold text-white text-lg leading-none">
                                Solicitar Consulta
                            </h2>
                            <p className="font-sans text-xs text-white/50 mt-0.5">
                                {step === 'calendar' && 'Escolha uma data preferida'}
                                {step === 'period' && selDate && formatDate(selDate)}
                                {step === 'form' && selDate && selPeriodo && `${formatDate(selDate)} — ${periodoLabel(selPeriodo)}`}
                                {step === 'success' && 'Solicitação enviada'}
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

                {step === 'calendar' && (
                    <div className="p-8">
                        <div className="flex items-center justify-between mb-6">
                            <button
                                onClick={prevMonth}
                                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-beige transition-colors text-navy"
                                aria-label="Mês anterior"
                            >
                                <ChevronLeft size={20} />
                            </button>
                            <span className="font-display font-bold text-navy text-lg">
                                {MONTH_NAMES[month]} {year}
                            </span>
                            <button
                                onClick={nextMonth}
                                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-beige transition-colors text-navy"
                                aria-label="Próximo mês"
                            >
                                <ChevronRight size={20} />
                            </button>
                        </div>

                        <div className="grid grid-cols-7 mb-2">
                            {DAY_NAMES.map(d => (
                                <div key={d} className="text-center font-sans text-[10px] font-bold uppercase tracking-widest text-muted py-2">
                                    {d}
                                </div>
                            ))}
                        </div>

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

                        <div className="flex items-center gap-4 mt-6 pt-5 border-t border-beige">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-navy" />
                                <span className="font-sans text-xs text-muted">Disponível</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-beige-light border border-beige" />
                                <span className="font-sans text-xs text-muted/50">Passado ou domingo</span>
                            </div>
                        </div>

                        <div className="mt-6 pt-5 border-t border-beige text-center">
                            <p className="font-sans text-sm text-muted mb-3">
                                Prefere tirar dúvidas antes de solicitar?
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

                {step === 'period' && (
                    <div className="p-8">
                        <button
                            onClick={() => setStep('calendar')}
                            className="inline-flex items-center gap-1 text-sm text-muted hover:text-navy mb-6 transition-colors"
                        >
                            <ChevronLeft size={16} /> Voltar
                        </button>
                        <h3 className="font-display font-bold text-navy text-xl mb-2">
                            Período preferido
                        </h3>
                        <p className="font-sans text-sm text-muted mb-6">
                            {selDate && formatDate(selDate)} · a Dra. confirma o horário pelo WhatsApp
                        </p>
                        <div className="grid sm:grid-cols-2 gap-3">
                            {([
                                { id: 'manha' as const, label: 'Manhã', hint: '8h às 12h', Icon: Sun },
                                { id: 'tarde' as const, label: 'Tarde', hint: '14h às 18h', Icon: Sunset },
                            ]).map(({ id, label, hint, Icon }) => {
                                const past = selDate ? isPeriodPast(selDate, id) : true;
                                return (
                                    <button
                                        key={id}
                                        type="button"
                                        onClick={() => handlePeriodClick(id)}
                                        disabled={past}
                                        className={`flex flex-col items-start gap-1 py-5 px-5 rounded-xl border-2 font-sans text-left transition-all duration-150 ${past
                                            ? 'border-navy/10 bg-beige-light text-muted/40 cursor-not-allowed'
                                            : 'border-navy/10 bg-white hover:border-navy hover:bg-navy hover:text-white text-navy hover:-translate-y-0.5 hover:shadow-soft'
                                            }`}
                                    >
                                        <span className="inline-flex items-center gap-2 font-semibold text-sm">
                                            <Icon size={16} />
                                            {label}
                                        </span>
                                        <span className="text-xs opacity-70">{hint}{past ? ' · já passou' : ''}</span>
                                    </button>
                                );
                            })}
                        </div>
                        <p className="font-sans text-xs text-muted/60 mt-5 text-center">
                            Horários no fuso de Brasília. Isto é uma solicitação, não uma reserva.
                        </p>
                    </div>
                )}

                {step === 'form' && (
                    <div className="p-8">
                        <button
                            onClick={() => setStep('period')}
                            className="inline-flex items-center gap-1 text-sm text-muted hover:text-navy mb-6 transition-colors"
                        >
                            <ChevronLeft size={16} /> Voltar
                        </button>
                        <h3 className="font-display font-bold text-navy text-xl mb-2">
                            Enviar solicitação
                        </h3>
                        <div className="bg-white rounded-2xl px-5 py-4 mb-6 border border-beige flex items-center gap-3 shadow-soft">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                                style={{ background: 'linear-gradient(135deg, #C5A059, #E3C986)' }}>
                                <CalendarCheck size={18} className="text-white" />
                            </div>
                            <div>
                                <p className="font-sans font-semibold text-navy text-sm leading-none">
                                    {selDate && formatDate(selDate)} — {selPeriodo && periodoLabel(selPeriodo)}
                                </p>
                                <p className="font-sans text-xs text-muted mt-0.5">
                                    Preferência de horário · Nutrição Integrativa
                                </p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="relative">
                                <label htmlFor="booking-name" className="sr-only">Seu nome completo</label>
                                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted/50" />
                                <input
                                    id="booking-name"
                                    type="text"
                                    value={form.name}
                                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                                    placeholder="Seu nome completo *"
                                    required
                                    autoComplete="name"
                                    className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-beige bg-white font-sans text-sm text-navy placeholder:text-muted/40 focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/10 transition-all"
                                />
                            </div>

                            <div className="relative">
                                <label htmlFor="booking-phone" className="sr-only">WhatsApp com DDD</label>
                                <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted/50" />
                                <input
                                    id="booking-phone"
                                    type="tel"
                                    value={form.phone}
                                    onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                                    placeholder="WhatsApp com DDD *"
                                    required
                                    autoComplete="tel"
                                    className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-beige bg-white font-sans text-sm text-navy placeholder:text-muted/40 focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/10 transition-all"
                                />
                            </div>

                            <div className="relative">
                                <label htmlFor="booking-email" className="sr-only">E-mail</label>
                                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted/50" />
                                <input
                                    id="booking-email"
                                    type="email"
                                    value={form.email}
                                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                                    placeholder="E-mail (opcional)"
                                    autoComplete="email"
                                    className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-beige bg-white font-sans text-sm text-navy placeholder:text-muted/40 focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/10 transition-all"
                                />
                            </div>

                            <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                                <label htmlFor="booking-website">Website</label>
                                <input
                                    id="booking-website"
                                    type="text"
                                    tabIndex={-1}
                                    autoComplete="off"
                                    value={form.website}
                                    onChange={e => setForm(f => ({ ...f, website: e.target.value }))}
                                />
                            </div>

                            <div>
                                <label htmlFor="booking-obs" className="sr-only">Observação</label>
                                <textarea
                                    id="booking-obs"
                                    value={form.observacao}
                                    onChange={e => setForm(f => ({ ...f, observacao: e.target.value }))}
                                    placeholder="Observação (opcional)"
                                    rows={3}
                                    className="w-full px-4 py-3.5 rounded-xl border border-beige bg-white font-sans text-sm text-navy placeholder:text-muted/40 focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/10 transition-all resize-none"
                                />
                            </div>

                            <label htmlFor="booking-consentimento" className="flex items-start gap-2 font-sans text-xs text-muted leading-relaxed cursor-pointer">
                                <input
                                    id="booking-consentimento"
                                    type="checkbox"
                                    checked={consentimento}
                                    onChange={e => setConsentimento(e.target.checked)}
                                    className="mt-0.5"
                                />
                                Autorizo o contato da Dra. Aline Lima por WhatsApp e e-mail para confirmar esta solicitação. *
                            </label>

                            <button
                                type="submit"
                                disabled={loading || !form.name || !form.phone || !consentimento}
                                className="w-full btn-gold disabled:opacity-50 disabled:cursor-not-allowed text-white font-sans font-bold text-base py-4 rounded-xl flex items-center justify-center gap-3 shadow-gold"
                            >
                                {loading
                                    ? <><Loader size={20} className="animate-spin" /> Enviando...</>
                                    : <><CalendarCheck size={20} /> Enviar solicitação</>
                                }
                            </button>

                            <p className="font-sans text-center text-xs text-muted/50 leading-relaxed">
                                A Dra. confirma o horário pelo WhatsApp. Isto não reserva a agenda automaticamente.
                            </p>
                        </form>
                    </div>
                )}

                {step === 'success' && (
                    <div className="p-10 flex flex-col items-center text-center gap-5">
                        <div className="w-20 h-20 rounded-full flex items-center justify-center"
                            style={{ background: 'linear-gradient(135deg, #C5A059, #E3C986)' }}>
                            <CheckCircle2 size={40} className="text-white" />
                        </div>
                        <h3 className="font-display font-bold text-navy text-3xl">
                            Solicitação enviada, a Dra. vai confirmar pelo WhatsApp
                        </h3>
                        <p className="font-sans text-muted text-base leading-relaxed max-w-sm">
                            Recebemos sua preferência. Em breve a Dra. Aline confirma no WhatsApp{' '}
                            <strong className="text-navy">{form.phone}</strong>.
                        </p>
                        <div className="bg-white rounded-2xl px-6 py-4 border border-beige w-full text-left shadow-soft">
                            <p className="font-sans font-semibold text-navy text-sm">
                                {selDate && formatDate(selDate)} · {selPeriodo && periodoLabel(selPeriodo)}
                            </p>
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
                                Solicitar via WhatsApp
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BookingModal;
