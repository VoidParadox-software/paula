# Configurare Firebase

Acest document descrie cum să configurezi conexiunea cu Firebase pentru această aplicație.

## Pași de configurare

1.  **Obține cheile de configurare Firebase:**
    *   Accesează consola Firebase a proiectului tău.
    *   În setările proiectului (Project Settings), găsește secțiunea "Your apps".
    *   Selectează aplicația web și vei găsi un obiect de configurare (`firebaseConfig`) care conține cheile necesare.

2.  **Creează un fișier `.env`:**
    *   În directorul rădăcină al proiectului, creează un fișier numit `.env`.

3.  **Adaugă variabilele de mediu:**
    *   Copiază următoarele variabile în fișierul `.env` și înlocuiește valorile cu cele din proiectul tău Firebase:

    ```env
    NEXT_PUBLIC_FIREBASE_API_KEY="YOUR_API_KEY"
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="YOUR_AUTH_DOMAIN"
    NEXT_PUBLIC_FIREBASE_PROJECT_ID="YOUR_PROJECT_ID"
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="YOUR_STORAGE_BUCKET"
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="YOUR_MESSAGING_SENDER_ID"
    NEXT_PUBLIC_FIREBASE_APP_ID="YOUR_APP_ID"
    ```

4.  **Repornește serverul de dezvoltare:**
    *   După ce ai salvat fișierul `.env`, oprește și repornește serverul Next.js pentru ca noile variabile de mediu să fie încărcate.

Fișierul `src/lib/firebase.ts` va folosi automat aceste variabile pentru a inițializa conexiunea cu Firebase. Asigură-te că aceste variabile sunt setate corect pentru a evita erori de tipul `auth/invalid-api-key`.
