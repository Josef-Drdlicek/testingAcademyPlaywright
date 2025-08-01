# Playwright UI testy – coworkers.ai

Tento repozitář obsahuje základní automatizované UI testy pro web [coworkers.ai](https://www.coworkers.ai/) pomocí Playwright.

## Co testujeme

- **Načtení homepage**  
  Ověříme, že se stránka načte a obsahuje správný titulek.
- **Headline na homepage**  
  Kontrolujeme, že hlavní nadpis `AI asistenti pro zákaznickou komunikaci` je viditelný.
- **Tlačítko Demo zdarma**  
  Testujeme, že tlačítko (nebo odkaz) s textem „Demo zdarma“ nebo podobným CTA je viditelné a po kliknutí se zobrazí kontaktní formulář (pole pro e-mail).

## Jak spustit testy

1. Nainstaluj Playwright (pokud ještě není):
    ```bash
    npm install -D @playwright/test
    npx playwright install
    ```

2. Spusť testy:
    ```bash
    npx playwright test coworkers.spec.js
    ```

3. Otevři HTML report:
    ```bash
    npx playwright show-report
    ```

## Struktura testu

Testy najdeš ve složce `tests/` – hlavní soubor je `coworkers.spec.js`.

---

V případě potřeby uprav scénáře podle aktuálního stavu webu nebo domluvy v týmu.
