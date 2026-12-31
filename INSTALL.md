English · [Русский](INSTALL.ru.md)

# Installing Aether

You need 64-bit Windows 10 or 11. Aether installs just for you, without administrator rights. If you choose to install it for all users, Windows asks for permission.

## The Windows warning

The installer isn’t signed with a code-signing certificate yet, so Windows doesn’t know who made it.

1. The browser you download with may say the file isn’t commonly downloaded. Choose **Keep**.
2. When you open the file, a blue window says **Windows protected your PC**. Click **More info**: the publisher is shown as *Unknown publisher*. Click **Run anyway**.

Do this only if the file came from this page and its checksum matches.

If **Smart App Control** is on in Windows 11, Aether won’t install at all: Windows blocks unsigned programs and offers no exception for a single one. We don’t recommend turning this protection off for our sake.

## Check the file

Open PowerShell in the folder with the file and run:

```powershell
Get-FileHash .\AetherSetup.exe
```

Compare the result with the SHA-256 on the [release page](https://github.com/hezeka/aezer-hub/releases/latest). If even one character differs, delete the file and [tell us](https://github.com/hezeka/aezer-hub/issues/new/choose).

## What won’t play

Netflix, Spotify, Kinopoisk and Okko need copy protection that Aether doesn’t have. Use another browser for them. Regular video plays. Windows itself decodes H.264 and AAC, so there are exceptions:

- **Windows N.** Add the Media Feature Pack to Windows first. Aether reminds you and opens the right page in Settings.
- **Video calls that offer only H.264**, if your graphics card can’t handle it: in a virtual machine, with hardware acceleration off or with an old driver. You get sound, but maybe no picture.
- **Rare H.264 files** with 10-bit color, 4:2:2 or 4:4:4.

## What turns on right away

- **Aether Vault** starts with Windows, shows an icon in the notification area and keeps your clipboard history, which opens with Win + V instead of the Windows one. You can turn each of these off in Vault’s settings.
- **Aether Shot**, unless you untick it in the installer, also starts with Windows and takes over the PrtSc key. You can change both in its settings.

Aether Duet needs a Windows component called WebView2. Windows 11 includes it, and Windows 10 usually gets it with updates. If it’s missing, Duet tells you and offers to open the page where you can get it, [from Microsoft](https://developer.microsoft.com/microsoft-edge/webview2/).

## Updates

Aether Hub, installed together with the browser, checks for updates when the browser is running, at most once every six hours. A new version waits until you restart the browser. You can turn updates off in Hub.

## Uninstalling

**Settings → Apps → Installed apps → Aether → Uninstall.** A window opens with a checkbox: tick it to delete your browsing data too. Aether Hub, Aether Shot and Aether Duet are separate entries in the same list.

Without the tick, your tabs, history and sign-ins stay on the disk. Data from Vault, Shot and Duet always stays. To erase everything, delete the folder `%LOCALAPPDATA%\Aether`. **Your passwords and documents in Aether Vault are there too, and they can’t be recovered.** Aether Duet keeps its API keys in Windows Credential Manager under names that start with `Aether/Duet`.
