/** Dígitos de um telefone BR (remove +55 se presente). */
export function brPhoneDigits(phone: string): string {
    let digits = phone.replace(/\D/g, '');
    if (digits.startsWith('55') && (digits.length === 12 || digits.length === 13)) {
        digits = digits.slice(2);
    }
    return digits;
}

/**
 * Valida telefone brasileiro: DDD + 8 dígitos (fixo) ou DDD + 9 dígitos (celular).
 * Aceita máscara, espaços e prefixo +55.
 */
export function isValidBrPhone(phone: string): boolean {
    const digits = brPhoneDigits(phone);
    if (digits.length === 11) return /^[1-9]\d9\d{8}$/.test(digits);
    if (digits.length === 10) return /^[1-9]\d[2-5]\d{7}$/.test(digits);
    return false;
}

export function formatBrPhoneHint(phone: string): string {
    const digits = brPhoneDigits(phone);
    if (digits.length === 11) {
        return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
    }
    if (digits.length === 10) {
        return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    }
    return phone;
}
