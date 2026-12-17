# PetCare

A small Expo / React Native app to keep track of pet care reminders (medication, food, walks, grooming, vet visits, vaccines) with local notifications.

## Requirements

- [Node.js](https://nodejs.org/) 20 or newer
- The **Expo Go** app on your phone ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) / [iOS](https://apps.apple.com/app/expo-go/id982107779)), or an Android emulator / iOS simulator

## Installation

```bash
git clone https://github.com/Yassine0x/PetCare.git
cd PetCare
npm install
```

## Run the app

```bash
npx expo start
```

Then scan the QR code with Expo Go (Android) or the Camera app (iOS). Your phone and computer must be on the same network. If they are not, use `npx expo start --tunnel`.

You can also press `a` to open the app on an Android emulator, or `i` on an iOS simulator (macOS only).

## Useful commands

```bash
npm run lint        # check the code style
npm run typecheck   # check the TypeScript types
```

## Notes

- Allow notifications when the app asks. Otherwise reminders still show in the list, but no notification is sent.
- Data is not saved yet: the app starts with sample pets and reminders on every launch.
