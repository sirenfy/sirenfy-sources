# Sirenfy Sources

**English** · [Русский](./README.ru.md)

I built this catalog for myself, but everyone is welcome to use it. It adds four sites to HentaiPark.

| Site | Content |
| --- | --- |
| ReManga | Manga and manhwa |
| HentaiHub | Videos with subtitles |
| HentaiLib | Manga and doujinshi |
| JapaneseASMR | ASMR and audio |

## Add the catalog

1. Open the source manager in HentaiPark 0.13.6 or later.
2. Add the following catalog URL and refresh the source list.
3. Install the plugins you want. Sign in to ReManga and HentaiLib with your own account to read manga.

```text
https://raw.githubusercontent.com/sirenfy/sirenfy-sources/sources/index.json
```

If you already use my previous catalog, back up your library before switching. Disable the old catalog if you see duplicate plugin IDs.

## Updates

Refresh the catalog in HentaiPark to check for new versions. If you run into a problem, [open an issue](https://github.com/sirenfy/sirenfy-sources/issues) with the site name, plugin version, device, and steps to reproduce it. Please remove passwords, cookies, and access tokens from screenshots and logs.

## Maintaining the catalog

Edit the plugin in `assets/sources` and bump its version in both the script and `assets/sources/index.json` in the same commit. Each push to `main` runs [Publish Sirenfy Sources](https://github.com/sirenfy/sirenfy-sources/actions). It checks the scripts and versions, calculates SHA-256 checksums, and publishes the catalog to the `sources` branch. Each download points to a specific commit.

This is an independent community project. It is not affiliated with HentaiPark or the sites listed above.
