# LadChat 🔥💬

Chattappen som håller dina gruppchattar **vid liv** — och gör dem **levande**.

LadChat är en mobilapp (React Native/Expo) som kombinerar en vanlig chattupplevelse
(à la WhatsApp/Messenger) med gamifiering på nätverksnivå: grupper samlar poäng genom
aktivitet och utmaningar, och tävlar mot andra grupper i hela nätverket.

## Konceptet

- **Chatt i grunden** — gruppchattar med text, bild, röst och video (och på sikt översättning).
- **Poäng för aktivitet** — varje meddelande ger gruppen poäng (text 1 p, bild 3 p, röst 2 p, video 4 p).
- **Utmaningar** — tidsbegränsade uppdrag som ger stora poäng, t.ex.:
  - 📸 **Visa vad du gör NU** — alla skickar en bild inom 15 minuter.
  - 💨 **Gissa prutten** — ett förinspelat pruttljud spelas upp, gruppen gissar vems det är.
  - 🎬 **Emoji-filmen** — beskriv en film med max fem emojis.
  - 🎤 **Imitationen** — bästa kändisimitationen vinner.
- **Bump vid tystnad** — en inaktiv chatt väcks automatiskt med en utmaning.
- **Nätverkstävling** — topplistan visar alla grupper i nätverket. Din grupps lathet syns publikt. 😄

## Kom igång

```bash
npm install
npm start        # sedan: i för iOS-simulator, a för Android, w för webb
```

## Status: MVP med mockdata

Appen kör just nu helt lokalt med låtsasdata — perfekt för att känna på konceptet.

- ✅ Chattlista med poäng, streaks och inaktivitetsindikator
- ✅ Chattvy med meddelanden, poäng och utmaningsbanner med nedräkning
- ✅ Utmaningskatalog — starta utmaningar i valfri chatt
- ✅ Global topplista med rivaliserande grupper
- ✅ Profil med statistik

## Roadmap

1. **Backend** — konton, riktiga grupper, realtidsmeddelanden (t.ex. Supabase)
2. **Media** — riktiga bild-, röst- och videomeddelanden via kamera/mikrofon
3. **Utmaningsmotorn på riktigt** — automatiska bumps, verifiering, gruppröstning
4. **Nätverket** — publika leaderboards, säsonger, ligor och troféer
5. **Pushnotiser** — "Grupp X gick precis om er på topplistan! 😱"
6. **Översättning** av meddelanden

## Struktur

```
src/
  app/            # Skärmar (expo-router)
    (tabs)/       # Chattar, Utmaningar, Topplista, Profil
    chat/[id].tsx # Chattvyn
  components/     # Delade UI-komponenter
  data/           # Datamodell + mockdata
  store/          # App-state (React context)
```
