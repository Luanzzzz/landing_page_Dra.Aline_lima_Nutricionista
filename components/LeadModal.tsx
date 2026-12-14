import React, { useState, useCallback, useEffect } from 'react';
import { X, Send, CheckCircle2, AlertCircle, Download, Loader } from 'lucide-react';
import { LEAD_PAIN_OPTIONS } from '../constants';
import { LeadFormData } from '../types';
import { submitLead } from '../services/api';
import { isValidBrPhone } from '../utils/phone';

interface LeadModalProps {
    isOpen: boolean;
    onClose: () => void;
}

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

const initialForm: LeadFormData = { nome: '', whatsapp: '', email: '', dores: [], website: '' };

const LeadModal: React.FC<LeadModalProps> = ({ isOpen, onClose }) => {
    const [form, setForm] = useState<LeadFormData>(initialForm);
    const [status, setStatus] = useState<FormStatus>('idle');
    const [errorMsg, setErrorMsg] = useState('');
    const [consentimento, setConsentimento] = useState(false);
    const [guiaUrl, setGuiaUrl] = useState<string | undefined>();

    const handleClose = useCallback(() => {
        if (status === 'loading') return;
        onClose();
        setTimeout(() => {
            setForm(initialForm);
            setStatus('idle');
            setErrorMsg('');
            setConsentimento(false);
            setGuiaUrl(undefined);
        }, 300);
    }, [status, onClose]);

    useEffect(() => {
        if (isOpen) document.body.classList.add('modal-open');
        else document.body.classList.remove('modal-open');
        return () => document.body.classList.remove('modal-open');
    }, [isOpen]);

    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') handleClose();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [isOpen, handleClose]);

    const toggleDor = (dor: string) => {
        setForm((prev) => ({
            ...prev,
            dores: prev.dores.includes(dor)
                ? prev.dores.filter((d) => d !== dor)
                : [...prev.dores, dor],
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.nome.trim() || !form.whatsapp.trim()) return;
        if (!isValidBrPhone(form.whatsapp)) {
            setStatus('error');
            setErrorMsg('Informe um WhatsApp válido com DDD, por exemplo (11) 97669-0933.');
            return;
        }
        if (!consentimento) {
            setStatus('error');
            setErrorMsg('É necessário autorizar o contato para receber o guia.');
            return;
        }

        setStatus('loading');

        const result = await submitLead(form);

        if (result.success) {
            setGuiaUrl(result.guiaUrl);
            setStatus('success');
        } else {
            setStatus('error');
            setErrorMsg(result.message);
        }
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/60 backdrop-blur-sm overflow-y-auto"
            onClick={(e) => e.target === e.currentTarget && handleClose()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lead-modal-title"
        >
            <div className="relative w-full max-w-md my-8 bg-white rounded-3xl shadow-2xl overflow-hidden">

                {/* Header */}
                <div className="relative bg-gradient-to-br from-navy to-navy/80 p-7 text-white">
                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center flex-shrink-0">
                            <Download size={22} />
                        </div>
                        <div>
                            <h3 id="lead-modal-title" className="font-display text-2xl font-bold leading-tight">
                                Guia Gratuito: Saúde Intestinal na Prática
                            </h3>
                            <p className="font-sans text-sm text-cream mt-1 opacity-90">
                                Receba no seu WhatsApp agora
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={handleClose}
                        disabled={status === 'loading'}
                        className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20 rounded-full transition-colors"
                        aria-label="Fechar"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Body */}
                <div className="p-7">
                    {status === 'success' ? (
                        /* ── Success State ─────────────────────────────────────── */
                        <div className="flex flex-col items-center text-center py-6 gap-4">
                            <div className="w-16 h-16 rounded-full bg-sagePale flex items-center justify-center">
                                <CheckCircle2 size={36} className="text-sage" />
                            </div>
                            <h4 className="font-serif text-2xl font-bold text-charcoal">Perfeito!</h4>
                            <p className="font-sans text-muted leading-relaxed">
                                Recebemos seus dados. A Dra. Aline entra em contato no WhatsApp{' '}
                                <strong className="text-charcoal">{form.whatsapp}</strong>.
                            </p>
                            {guiaUrl && (
                                <a
                                    href={guiaUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-sans font-semibold text-terra underline"
                                >
                                    Baixar o guia em PDF
                                </a>
                            )}
                            <button
                                onClick={handleClose}
                                className="mt-2 bg-sage text-white font-sans font-semibold px-8 py-3 rounded-full hover:bg-sageDark transition-colors"
                            >
                                Fechar
                            </button>
                        </div>
                    ) : (
                        /* ── Form State ────────────────────────────────────────── */
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <p className="font-sans text-sm text-muted leading-relaxed">
                                Preencha abaixo e receba o PDF com estratégias reais para a sua saúde intestinal.
                            </p>

                            {/* Nome */}
                            <div>
                                <label htmlFor="lead-nome" className="block font-sans text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">
                                    Seu nome *
                                </label>
                                <input
                                    id="lead-nome"
                                    type="text"
                                    value={form.nome}
                                    onChange={(e) => setForm({ ...form, nome: e.target.value })}
                                    placeholder="Ana Silva"
                                    required
                                    autoComplete="name"
                                    className="w-full px-4 py-3 rounded-xl border border-beigeDeep bg-beige font-sans text-sm text-charcoal placeholder:text-muted/50 focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 transition-all"
                                />
                            </div>

                            {/* WhatsApp */}
                            <div>
                                <label htmlFor="lead-whatsapp" className="block font-sans text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">
                                    WhatsApp * <span className="text-muted font-normal normal-case">(com DDD)</span>
                                </label>
                                <input
                                    id="lead-whatsapp"
                                    type="tel"
                                    value={form.whatsapp}
                                    onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                                    placeholder="(11) 99999-9999"
                                    required
                                    autoComplete="tel"
                                    className="w-full px-4 py-3 rounded-xl border border-beigeDeep bg-beige font-sans text-sm text-charcoal placeholder:text-muted/50 focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 transition-all"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label htmlFor="lead-email" className="block font-sans text-xs font-semibold uppercase tracking-wider text-charcoal mb-2">
                                    E-mail
                                </label>
                                <input
                                    id="lead-email"
                                    type="email"
                                    value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    placeholder="ana@email.com"
                                    autoComplete="email"
                                    className="w-full px-4 py-3 rounded-xl border border-beigeDeep bg-beige font-sans text-sm text-charcoal placeholder:text-muted/50 focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 transition-all"
                                />
                            </div>

                            <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                                <label htmlFor="lead-website">Website</label>
                                <input
                                    id="lead-website"
                                    type="text"
                                    tabIndex={-1}
                                    autoComplete="off"
                                    value={form.website}
                                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                                />
                            </div>

                            {/* Pain checkboxes */}
                            <div>
                                <p id="lead-dores" className="block font-sans text-xs font-semibold uppercase tracking-wider text-charcoal mb-3">
                                    Sua principal queixa{' '}
                                    <span className="text-muted font-normal normal-case">(selecione quantas quiser)</span>
                                </p>
                                <div className="grid grid-cols-2 gap-2" role="group" aria-labelledby="lead-dores">
                                    {LEAD_PAIN_OPTIONS.map((option) => {
                                        const selected = form.dores.includes(option);
                                        return (
                                            <button
                                                key={option}
                                                type="button"
                                                onClick={() => toggleDor(option)}
                                                className={`text-left px-3 py-2.5 rounded-xl border text-xs font-sans leading-tight transition-all duration-150 ${selected
                                                    ? 'bg-sagePale border-sage text-sageDark font-semibold'
                                                    : 'bg-beige border-beigeDeep text-muted hover:border-sageLight hover:text-charcoal'
                                                    }`}
                                            >
                                                <span className="mr-1.5">{selected ? '✓' : '○'}</span>
                                                {option}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <label htmlFor="lead-consentimento" className="flex items-start gap-2 font-sans text-xs text-muted leading-relaxed cursor-pointer">
                                <input
                                    id="lead-consentimento"
                                    type="checkbox"
                                    checked={consentimento}
                                    onChange={(e) => setConsentimento(e.target.checked)}
                                    className="mt-0.5"
                                />
                                Autorizo o contato da Dra. Aline Lima por WhatsApp e e-mail para enviar o guia e informações da consulta. *
                            </label>

                            {status === 'error' && (
                                <div className="flex items-center gap-2 text-red-600 bg-red-50 rounded-xl px-4 py-3">
                                    <AlertCircle size={16} className="flex-shrink-0" />
                                    <p className="font-sans text-sm">{errorMsg}</p>
                                </div>
                            )}

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={status === 'loading' || !form.nome || !form.whatsapp || !consentimento}
                                className="w-full flex items-center justify-center gap-3 bg-terra hover:bg-terraDark disabled:opacity-50 disabled:cursor-not-allowed text-white font-sans font-bold px-6 py-4 rounded-xl transition-all duration-200 hover:shadow-lg"
                            >
                                {status === 'loading' ? (
                                    <>
                                        <Loader size={18} className="animate-spin" />
                                        Enviando...
                                    </>
                                ) : (
                                    <>
                                        <Send size={18} />
                                        Quero Receber o Guia
                                    </>
                                )}
                            </button>

                            <p className="font-sans text-xs text-muted/60 text-center leading-relaxed">
                                Seus dados são protegidos. Zero spam — apenas conteúdo de qualidade.
                            </p>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LeadModal;
