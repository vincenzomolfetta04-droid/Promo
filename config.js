/* =====================================================================
   CONFIGURAZIONE — compila questi 2 valori (vedi README, passo 5).
   Li trovi su Supabase: Progetto → Settings → API
     • Project URL        → SUPABASE_URL
     • Project API keys → "anon public" → SUPABASE_ANON_KEY
   Puoi anche personalizzare testi e logo della pagina cliente in BRAND.
   ===================================================================== */
window.PROMO_CONFIG = {
  SUPABASE_URL:      "https://lrueddoeygcdwxoaocdj.supabase.co",   // es: https://abcdefgh.supabase.co
  SUPABASE_ANON_KEY: "sb_publishable_2AAjNEyGXgdQfpFEkcjBgA_tAacL363",   // la chiave "anon public" (lunga, inizia con eyJ...)

  BRAND: {
    nome:       "Chi veste TRAFORI, si Nota",
    logoUrl:    "logoUrl: "LOGO TRAFORI NERO.jpg",",     // sostituisci con il tuo logo (PNG o SVG)
    titolo:     "Attiva il tuo buono regalo",
    sottotitolo:"Inserisci qui il codice che trovi sul tuo foglio",
    // messaggio mostrato quando il buono viene attivato con successo:
    ctaTitolo:  "Buono attivato! Valido fino al 4 gennaio 2027",
    ctaTesto:   "Vieni a trovarci in STORE e comunica il tuo codice in cassa per ricevere questo sconto dedicato.",
    // colore d'accento (bottoni / messaggio di successo):
    accento:    "#C9A24B"
  }
};
