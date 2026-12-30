English · [Русский](README.ru.md)

<div align="center">

<img src="assets/logo.webp" width="96" alt="">

# Aether

A Chromium browser for Windows where every profile is a browser of its own.

<b>The first release is on its way.</b> Nothing to download yet.
<br>
<a href="https://hezeka.github.io/aezer-hub/">See Aether on its website</a>
<!-- release
<a href="https://github.com/hezeka/aezer-hub/releases/latest/download/AetherSetup.exe"><img src="assets/download-en.webp" height="48" alt="Download Aether"></a>
<br><br>
<sub>Free · Windows 10 and 11, 64-bit · about 200 MB · [Before you install](INSTALL.md)</sub>
-->
<br><br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/window-dark-en.webp">
  <img src="assets/window-light-en.webp" width="840" alt="The Aether window with a new tab: a clock, a search box and dunes behind the glass">
</picture>

</div>

## Profiles that never mix

Work, home and a test account sit side by side in the sidebar. Each has its own tabs, sign-ins, extensions and proxy, and its own frame color, so you always know where you are. If the proxy stops responding, pages don’t load, and sites never learn your real address.

<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/profiles-dark-en.webp">
  <img src="assets/profiles-light-en.webp" width="840" alt="The profile card: this window, a proxy in Germany, websites">
</picture>
</p>

## Pages without the noise

Ads, trackers and “accept cookies” windows are removed while the page loads. Pick how strict to be. If a site breaks, turn the shield off for that site with one click.

<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/shield-dark-en.webp">
  <img src="assets/shield-light-en.webp" width="840" alt="Four protection levels next to the page they change">
</picture>
</p>

## Passwords that stay with you

Aether Vault keeps passwords and documents encrypted on your computer and remembers what you’ve copied. Press Ctrl + Shift + Space in any app to find a password, or Win + V for something you copied an hour ago. It opens with Windows Hello.

<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/vault-dark-en.webp">
  <img src="assets/vault-light-en.webp" width="840" alt="Aether Vault: a list of passwords with a one-time code">
</picture>
</p>

## A link opens where you need it

Prism asks which profile or browser to open a link in, and remembers your answer. The calculator understands “180 cm in feet” and “today + 45 days”. Both come with the browser.

<p><picture><source media="(prefers-color-scheme: dark)" srcset="assets/prism-dark-en.webp"><img src="assets/prism-light-en.webp" width="49.5%" alt="Prism: a list of profiles for a link from a mail app"></picture>&nbsp;<picture><source media="(prefers-color-scheme: dark)" srcset="assets/calc-dark-en.webp"><img src="assets/calc-light-en.webp" width="49.5%" alt="Calculator: 180 cm in feet"></picture></p>

## Two more apps, if you want them

**Aether Shot** takes a screenshot the moment you press PrtSc. Draw an arrow, blur a passport number, record the screen or copy text straight from the picture.

<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/shot-dark-en.webp">
  <img src="assets/shot-light-en.webp" width="840" alt="Aether Shot: a selected area, an arrow and the toolbar">
</picture>
</p>

**Aether Duet** translates whole conversations and remembers what they are about. It needs an API key from an AI provider such as OpenRouter or DeepSeek, and the provider charges for it.

<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/duet-dark-en.webp">
  <img src="assets/duet-light-en.webp" width="840" alt="Aether Duet: a chat where each side reads their own language">
</picture>
</p>

The installer offers both: Aether Shot is already ticked, Aether Duet isn’t. You can add them later in Aether Hub, which also keeps everything up to date.

## Next to other browsers

<!-- compare -->

| Feature | Aether | Chrome | Yandex | Brave | Edge |
| :-- | :-: | :-: | :-: | :-: | :-: |
| Chrome Web Store extensions | ✓ | ✓ | ✓ | ✓ | ✓ |
| Page translation on your own computer<br><sub>Others send the text to a server</sub> | ✓ | — | — | — | — |
| Sync between devices | — | ✓ | ✓ | ✓ | ✓ |
| Phone version | — | ✓ | ✓ | ✓ | ✓ |
| Fills in passport details for you<br><sub>Aether remembers documents for the whole family</sub> | ✓ | ✓ | ◐ | — | ✓ |
| Separate tabs and sign-ins | ✓ | ✓ | ✓ | ✓ | ✓ |
| A proxy for each profile | ✓ | — | — | — | — |
| Links from your mail open in the right profile | ✓ | — | — | — | ✓ |
| No ads right after installation<br><sub>Chrome, Yandex and Edge remove only intrusive ads</sub> | ✓ | ◐ | ◐ | ✓ | ◐ |
| No cookie pop-ups | ✓ | — | — | ✓ | — |
| Netflix and other streaming services | — | ✓ | ✓ | ✓ | ✓ |
| A pop-out button right on the video | ✓ | — | ✓ | — | ✓ |
| Download a video from the page | ✓ | — | — | — | — |
| A master password for saved passwords<br><sub>Chrome and Edge use Windows Hello</sub> | ✓ | — | ✓ | — | — |
| Passwords at hand in any Windows app | ✓ | — | — | — | — |
| Warnings about dangerous sites<br><sub>Aether steps in when you type your password on a fake page</sub> | ◐ | ✓ | ✓ | ✓ | ✓ |
| Sends no usage statistics<br><sub>Brave collects anonymized data; the others let you limit it in settings</sub> | ✓ | — | — | ◐ | — |

<sub>✓ yes, ◐ partly, — no. Windows versions. Checked on December 30, 2026 against the browsers’ own help pages. A dash means we found no such built-in feature.</sub>

<!-- /compare -->

Before you install, take a look at the [short guide](INSTALL.md). The table’s sources are [listed here](COMPARISON.md).

Aether is free. [License](LICENSE) · [Privacy](PRIVACY.md) · [Open-source parts](THIRD-PARTY.md)

**What’s new:** [Aether](changes/aether.md) · [Vault](changes/vault.md) · [Prism](changes/prism.md) · [Calculator](changes/calc.md) · [Shot](changes/shot.md) · [Duet](changes/duet.md) · [Hub](changes/hub.md)

Something not working? [Open an issue](https://github.com/hezeka/aezer-hub/issues/new/choose). Found a security problem? [Report it privately](SECURITY.md).
