<<<<<<< HEAD
// bank.ts - Unser sicheres TypeScript-Gehirn

export interface Konto {
  besitzer: string;
  guthaben: number;
}

export function ueberweisen(sender: Konto, empfaenger: Konto, betrag: number): string {
  if (betrag <= 0) {
    throw new Error("Betrag muss größer als 0 sein!");
  }
  if (sender.guthaben < betrag) {
    return "Fehler: Nicht genug Credits!";
  }

  sender.guthaben -= betrag;
  empfaenger.guthaben += betrag;
  return `Erfolg: ${betrag} Credits von ${sender.besitzer} an ${empfaenger.besitzer} gesendet.`;
}
=======
// bank.ts - Unser sicheres TypeScript-Gehirn

export interface Konto {
  besitzer: string;
  guthaben: number;
}

export function ueberweisen(sender: Konto, empfaenger: Konto, betrag: number): string {
  if (betrag <= 0) {
    throw new Error("Betrag muss größer als 0 sein!");
  }
  if (sender.guthaben < betrag) {
    return "Fehler: Nicht genug Credits!";
  }

  sender.guthaben -= betrag;
  empfaenger.guthaben += betrag;
  return `Erfolg: ${betrag} Credits von ${sender.besitzer} an ${empfaenger.besitzer} gesendet.`;
}
>>>>>>> 38a1dcfc2eceff50d8bc35c91d28458559e19aff
