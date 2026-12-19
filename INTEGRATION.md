# Embedding "Love Letters from the Past" into an Existing Site in Emergent Labs

This module is designed to drop cleanly into an existing React + Tailwind site (such as `typingdrills.net`) inside **Emergent Labs** without altering your site's existing navigation, footer, routes, global CSS, or theme state.

## What Makes It Host-Safe
- **Zero global style leaks:** All custom variables, paper textures, typography (`Cormorant Garamond`, `Noto Serif Devanagari`, `Noto Serif JP`, `Noto Serif SC`, `Plus Jakarta Sans`, `JetBrains Mono`), and keyframe animations are scoped inside `.love-letters-root` (`src/styles/loveLetters.css`). `html` and `body` are never modified.
- **Automatic font loading:** Mounting `LoveLettersSection` automatically loads all Google Fonts needed for English, Spanish, French, German, Hindi, Mandarin, and Japanese—no host `index.html` edit required.
- **Scoped dark mode:** Toggling *Candlelit Study* / *Daylight Paper* adds `.dark` only on `.love-letters-root` (or follows your `hostTheme` prop), leaving `document.documentElement` untouched.
- **Bundled artwork:** All 43 bespoke scene paintings are imported as standard ES modules in `src/data/sceneImages.ts`, so Vite, Webpack, or Next.js bundles them automatically on any route (e.g. `/love-letters`) with no custom asset paths needed.
- **Self-contained Web Audio synthesizer:** All period scores and keystroke/quill sounds are synthesized natively via Web Audio API with automatic cleanup when unmounted on route changes.
- **Namespaced IDs & Storage:** Anchor IDs (`#ll-practice`, `#ll-archive`, `#ll-keepsakes`, `#ll-about`) and `localStorage` keys (`typingdrills_love_letters_*`) will not collide with existing drills.

## Step-by-Step Guide for Emergent Labs

### 1. Export this project
In the workspace toolbar, click **Download** (ZIP) or **Save to GitHub**.

### 2. Copy the self-contained feature files into your Emergent Labs repo
Place the following files/folders inside your existing site (for example under `src/features/love-letters/`):
- `src/LoveLettersSection.tsx`
- `src/index.ts`
- `src/audio/` (`ambientEngine.ts`)
- `src/components/` (`BlackSmokeTransition.tsx`, `InteractiveSceneFrame.tsx`, `KeepsakesSection.tsx`, `LetterArchiveSection.tsx`, `LetterSkinDecorations.tsx`, `SoundscapeControls.tsx`, `TopBar.tsx`, `TypingLetterSheet.tsx`)
- `src/data/` (`letters.ts`, `sceneImages.ts`, `skins.ts`, and the full `translations/` folder)
- `src/assets/images/` (all 43 `.jpg` scene files)
- `src/styles/loveLetters.css`
- `src/types/assets.d.ts`

*(Do **not** copy `src/App.tsx`, `src/main.tsx`, `src/index.css`, or `index.html`—those are only for standalone preview.)*

### 3. Check dependencies in your Emergent Labs `package.json`
Ensure your host project has:
- `react` & `react-dom`
- `lucide-react` (`npm install lucide-react` if not already installed)

### 4. Confirm Tailwind class-based dark mode in your host CSS
- **Tailwind CSS v4:** Ensure your host global CSS includes:
  ```css
  @custom-variant dark (&:where(.dark, .dark *));
  ```
- **Tailwind CSS v3:** Ensure `darkMode: 'class'` is set in `tailwind.config.*` and that `src/features/love-letters/**/*.{ts,tsx}` is included in your `content` array.

### 5. Mount inside a route in your existing site
```tsx
import { LoveLettersSection } from './features/love-letters';

export function LoveLettersPage() {
  return (
    <LoveLettersSection
      standalone={false}
      onBackToSite={() => navigate('/')}
      onSessionComplete={(result) => {
        // Optional: save WPM, accuracy, and letterId to your site's database/profile
        console.log('Completed letter:', result);
      }}
    />
  );
}
```

### Optional Props
- `standalone={false}` *(default)*: Hides the standalone top header/footer so your existing site header and footer remain intact, showing only a compact "Back" link if `onBackToSite` is provided.
- `hostTheme`: Pass `'light'` or `'dark'` to sync with your site's theme toggle.
- `initialLanguage`: `'en' | 'es' | 'fr' | 'de' | 'hi' | 'zh' | 'ja'`
- `initialCollection`: Pre-open a specific collection tab (`'all'`, `'exchanges'`, `'japanese'`, `'death-row'`, etc.).
- `initialLetterId`: Pre-select a specific letter by ID.
