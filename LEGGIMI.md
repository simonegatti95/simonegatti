# Sito di Simone Gatti

Sito personale di Simone Gatti, chinesiologo a Libra, Pietrasanta. Fase 1: home in stile "vetro" (adattato da Glassy UI), testi veri e foto di Libra. Nessun login.

## File

- `index.html`: la pagina, con le tappe (Chi sono, Il metodo, I gesti, Libra, Storie, Domande, Prenota).
- `assets/css/sito.css`: colori del brand (verde foresta, crema, oro) e impaginazione.

- `assets/js/tema.js`: giorno e notte come l'iPhone in automatico. Dall'alba al tramonto di Pietrasanta il sito è chiaro (crema, l'oro diventa verde), di notte è verde scuro con l'oro. I colori del giorno sono nel blocco "Tema giorno" in fondo a `sito.css`. Per vederlo a qualsiasi ora: `?tema=giorno` oppure `?tema=notte` nell'indirizzo.
- `assets/js/sito.js`: comparsa delle sezioni e link WhatsApp. **Il numero della segreteria va inserito qui** (`NUMERO`).
- `assets/img/`: foto di Libra (dal sito di Libra, da usare con l'accordo di Silvia).
- `assets/video/`: i video dell'apertura, fatti con l'AI: una persona sui 58 anni si rialza da terra su un fondo crema da studio. Sono due, lei (`apertura-lei-…`) e lui (`apertura-lui-…`), e a ogni visita il sito ne sceglie uno a caso (per vederne uno: `?persona=lei` oppure `?persona=lui`). `-16x9` per il computer, `-9x16` per il telefono (ritaglio centrale). I testi, i cerchi e le etichette compaiono al secondo scritto in `data-pronto` (in `index.html`). Si rigenerano con `tools/genera_video.py` (Gemini Omni Flash, si paga a secondo di video) partendo dalle immagini di `tools/immagini.json`, poi si comprimono con ffmpeg.

## Segnaposto da completare

- Due righe sulla storia di Simone (sezione Chi sono).
- Numero WhatsApp della segreteria (`assets/js/sito.js`).
- Storie dei clienti, quando ci sono, con il consenso.

## Prossime fasi

2. Registrazione e pacchetti protetti con Supabase. 3. Richieste di appuntamento e pannello di Simone. 4. I gesti della longevità. 5. Dominio e privacy.
