English · [Русский](PRIVACY.ru.md)

# What goes online and what doesn’t

There is no Aether account and no Aether server that collects data. We don’t receive usage statistics or crash reports: crash reports stay on your disk.

## Stays on your computer

- Passwords, cards, documents and pinned clipboard items: encrypted in Aether Vault.
- Clipboard history: in memory only, gone when you sign out of Windows.
- Text you type into forms, saved so you don’t lose it: encrypted, for 24 hours by default. Passwords and card numbers are never saved this way.
- Text of the pages you translate: the translation runs on your computer.

## Aether connects to these on its own

| Where | Why | Can you turn it off |
|---|---|---|
| GitHub (`github.com`, `github.io`, `githubusercontent.com`) | Aether Hub looks for updates and downloads them. GitHub sees your IP address and which file is requested, so also which program you install | Yes, in Aether Hub |
| `easylist.to`, `cdn.jsdelivr.net`, `secure.fanboy.co.nz`, `ublockorigin.github.io` | Fresh filter lists for the ad blocker | Yes, by turning those lists off |
| `update.googleapis.com`, `*.gvt1.com` | Chromium component updates, such as revoked certificates. The first one can include a small part of Chromium’s on-device AI model | No |
| `clients2.google.com` | Extension updates, and the exact time, which the browser needs to check certificates | No |
| `safebrowsing.googleapis.com` | An attempt to get lists of dangerous sites. Google refuses it because Aether has no key | No |
| `translate.googleapis.com` | The list of languages for translation, without any page text | No |

**If you use a proxy in a profile:** Aether Hub is a separate program and doesn’t use it. It connects the way Windows is set up, so GitHub sees your real address. Hub sends no cookies, no identifiers and no list of your programs.

The requests to Google come from Chromium. We have removed some of them, such as sign-in to a Google account, form data sent to Google’s autofill server, and connections to Google before you choose a search engine. The rest are listed above.

**What follows from this:** Aether doesn’t warn about phishing sites and dangerous downloads the way Chrome does. It does warn you when you type a saved password on a lookalike site.

## Only if you turn it on or use it

- **Search suggestions** go to the search engine you choose.
- **Page translation** downloads a language model from Mozilla’s storage on `storage.googleapis.com`.
- **Cloud translation** sends page text to Google. It’s off by default.
- **Weather on the new tab** sends the city’s coordinates to `open-meteo.com`.
- **A proxy’s country** comes from `api.country.is` when you add, edit or check the proxy. The request goes through that proxy, so the service sees its address, not yours.
- **Location “by IP address”** for a profile asks the same service for the country, city and time zone. If the profile has no proxy, the service sees your address. Its [website](https://country.is/) says requests aren’t logged.
- **Aether Shot** sends screenshots only to an address you enter in its settings. There is none by default.
- **Aether Duet** sends the text and pictures you translate to the AI provider whose key you entered. Their privacy policy applies.

## Extensions from other programs

Aether reads the same place in the Windows registry as Chrome does. If a program has registered its extension there, Aether may download it and ask you whether to enable it.

## How we know

On December 31, 2026, we recorded seven minutes of network activity from the first release, 159.0.8154.1002, with a clean profile and one page open. Nothing beyond the addresses listed here showed up. Aether Hub was not part of that recording: its addresses come from the code. This is not an independent audit. If you see a connection that isn’t listed here, [tell us](https://github.com/hezeka/aezer-hub/issues/new/choose).
