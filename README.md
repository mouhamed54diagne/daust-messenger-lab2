# DAUST Messenger — Lab 2 (From ScrollView to FlatList)

Ce projet contient les **deux parties du Lab 2** avec un sélecteur en haut de l'écran pour tester facilement :
- **Part A — Chat** : `screens/ChatScreen.tsx` (conversation convertie en `FlatList`, `ListHeaderComponent` `"Today"`, `ListEmptyComponent`, envoi de messages)
- **Part B — Contacts** : `screens/ContactsScreen.tsx` (8 contacts depuis `data/contacts.ts`, `expo-image`, recherche avec `useMemo`, séparateurs, état vide dynamique, sélection persistante avec `✓`, `keyboardShouldPersistTaps="handled"`, `keyboardDismissMode="on-drag"`)

## Installation (zéro conflit de dépendances)

Pas d'`expo-router` nécessaire pour le Lab 2, et `react` + `react-dom` sont déjà alignés sur `19.3.0`.

```powershell
npm install
npx expo start
```

*(Si ton téléphone utilise une autre version d'Expo Go que SDK 58, lance `npx expo install --fix` après `npm install`.)*
