# Expo UI iOS BottomSheet Programmatic Dismiss Repro

Minimal Expo SDK 56 repro for an iOS `@expo/ui/community/bottom-sheet` issue.

## Issue

On iOS, closing an Expo UI community bottom sheet programmatically with
`dismiss()` can leave an invisible native sheet host mounted after the sheet
visually disappears. Touches behind the previous sheet area can then be
intercepted until the React tree is remounted.

Backdrop/native dismissal does not reproduce the issue.

## Run

```bash
npm install
npm run ios
```

The repro pins `@expo/ui` to the affected `56.0.7` release.

## Repro Steps

1. Tap **Behind sheet tap count** and confirm the count increments.
2. Tap **Switch company**.
3. Close the sheet with **×** or **Continue**.
4. Tap **Behind sheet tap count** again.

Expected: the count increments.

Actual on affected iOS builds: the sheet is visually closed, but the count may
not increment because touches are intercepted by the still-mounted native sheet
host.

Control case:

1. Tap **Switch company**.
2. Dismiss by tapping the backdrop above the sheet.
3. Tap **Behind sheet tap count**.

Backdrop dismissal continues to work because the native dismissal path emits
`onIsPresentedChange(false)`, which unmounts the sheet host.
