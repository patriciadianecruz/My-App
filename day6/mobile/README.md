# Android WebView shell

This Expo app displays the existing Next.js website; the website screens stay in `../next-app`.

## Set the site URL

1. Deploy `../next-app` so it has a public HTTPS URL.
2. Set `EXPO_PUBLIC_WEB_URL` to that URL in this folder's local `.env` file for local development.
3. Add the same variable to the EAS `production` environment before making a production build.

Copy `.env.example` to `.env` and replace the example URL. Do not put secrets in this variable; it is included in the app bundle.

## Build Android

```powershell
npx eas-cli@latest build --platform android --profile production
```

The EAS project ID and Android package name are retained from the existing app configuration so the Android build can use the existing EAS project and signing credentials.
