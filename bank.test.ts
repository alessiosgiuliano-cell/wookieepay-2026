import { describe, it, expect } from 'vitest';
import { Konto, ueberweisen } from './bank';

describe('WookieePay Bank-Logik', () => {
  it('überweist Credits erfolgreich bei ausreichendem Guthaben', () => {
    const han: Konto = { besitzer: 'Han Solo', guthaben: 100 };
    const chewie: Konto = { besitzer: 'Chewbacca', guthaben: 50 };

    const nachricht = ueberweisen(han, chewie, 40);

    expect(han.guthaben).toBe(60);
    expect(chewie.guthaben).toBe(90);
    expect(nachricht).toContain('Erfolg');
  });

  it('lehnt eine Überweisung ab, wenn das Guthaben nicht reicht', () => {
    const han: Konto = { besitzer: 'Han Solo', guthaben: 20 };
    const chewie: Konto = { besitzer: 'Chewbacca', guthaben: 50 };

    const nachricht = ueberweisen(han, chewie, 100);

    expect(han.guthaben).toBe(20);
    expect(nachricht).toContain('Nicht genug Credits');
  });

  it('wirft einen Fehler bei einem Betrag von 0 oder weniger', () => {
    const han: Konto = { besitzer: 'Han Solo', guthaben: 100 };
    const chewie: Konto = { besitzer: 'Chewbacca', guthaben: 50 };

    expect(() => ueberweisen(han, chewie, -10)).toThrow('Betrag muss größer als 0 sein!');
  });
});