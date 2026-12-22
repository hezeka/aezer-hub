English · [Русский](INSTALL.ru.md)

# Installing Aether

You need 64-bit Windows 10 or 11. Aether installs for your account only and doesn’t need administrator rights.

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

Compare the result with the SHA-256 on the [release page](https://github.com/hezeka/aether-hub/releases/latest). If even one character differs, delete the file and [tell us](https://github.com/hezeka/aether-hub/issues/new/choose).

## Updates

Aether Hub, installed together with the browser, checks for updates when the browser is running, at most once every six hours. A new version waits until you restart the browser. You can turn updates off in Hub.

## Uninstalling

**Settings → Apps → Installed apps → Aether → Uninstall.** Windows will ask whether to delete your browsing data too. Aether Hub, Aether Shot and Aether Duet are separate entries in the same list.

Uninstalling keeps your saved data. To erase it, delete the folder `%LOCALAPPDATA%\Aether`. **Your passwords and documents in Aether Vault are there too, and they can’t be recovered.** Aether Duet keeps its API keys in Windows Credential Manager under names that start with `Aether/Duet`.
