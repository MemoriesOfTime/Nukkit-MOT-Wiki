---
sidebar_position: 2
---

# Download and Installation

This section will guide you through downloading Nukkit-MOT and completing the basic server setup.

## Download Nukkit-MOT

You can obtain the latest version of Nukkit-MOT from the following sources:

- [Jenkins CI](https://motci.cn/job/Nukkit-MOT/job/master/lastSuccessfulBuild/artifact/target/Nukkit-MOT-SNAPSHOT.jar) - Faster access in China
- [GitHub Actions](https://github.com/MemoriesOfTime/Nukkit-MOT/actions/workflows/maven.yml?query=branch%3Amaster) - Official builds
- [GitHub Releases](https://github.com/MemoriesOfTime/Nukkit-MOT/releases/tag/snapshot) — both JARs and `SHA256SUMS`, updated together on pushes to `master`.

CI builds ship two flavors of the jar, both running the same server:

- `Nukkit-MOT-SNAPSHOT.jar` — the full build with all dependencies bundled, ready to run offline
- `Nukkit-MOT-SNAPSHOT-Lite.jar` — a much smaller download. On the first start it automatically downloads the runtime dependencies (checksum-verified) into a `lib` folder in the server directory and then starts the server, so the first start requires internet access (download mirrors include Maven Central and repo.lanink.cn). Later starts detect the downloaded dependencies and start directly

:::tip
Not sure which one to pick? Use the full `Nukkit-MOT-SNAPSHOT.jar`.
:::

:::info Note
It's recommended to download from Jenkins CI for faster and more stable access.
:::

### Verify a GitHub download {#verify-download}

Download `SHA256SUMS` from the same build as your JAR. Run one command below in the download folder, substituting the Lite filename if needed. Compare the result with the line for that filename. If it differs, download both files again before starting.

- Windows PowerShell — `Get-FileHash .\Nukkit-MOT-SNAPSHOT.jar -Algorithm SHA256`
- Linux — `sha256sum Nukkit-MOT-SNAPSHOT.jar`
- macOS — `shasum -a 256 Nukkit-MOT-SNAPSHOT.jar`

## Server Setup

### Create Server Folder

1. Create a new folder, for example `NukkitServer`
2. Place the downloaded `Nukkit-MOT-SNAPSHOT.jar` file into this folder

### Create Startup Script

To make starting the server easier, we need to create a startup script.

#### Windows Users

Create a new file named `start.bat` in the server folder with the following content:

```bat
@echo off
java -Xms1G -Xmx1G -jar Nukkit-MOT-SNAPSHOT.jar
pause
```

#### Linux/macOS Users

Create a new file named `start.sh` in the server folder with the following content:

```bash
#!/bin/bash
java -Xms1G -Xmx1G -jar Nukkit-MOT-SNAPSHOT.jar
```

Then grant execute permissions:

```bash
chmod +x start.sh
```

:::tip Memory Settings
- `-Xms1G`: Sets initial memory to 1GB
- `-Xmx1G`: Sets maximum memory to 1GB
- Adjust according to your needs, e.g., `-Xmx2G` for maximum 2GB memory
:::

## First Startup

### Start the Server

- **Windows**: Double-click to run `start.bat`
- **Linux/macOS**: Run `./start.sh` in the terminal

### Wait for Initialization

On the first startup, the server will:
1. Automatically generate configuration files (`server.properties`, etc.)
2. Create default world
3. Load necessary resources

This process may take a few minutes.

### Confirm Successful Startup

When you see a message similar to the following, it means the server has started successfully:

```
[main] [INFO]: Done (xx.xxs)! For help, type "help"
```

### Shut Down the Server

After the first successful startup, it's recommended to shut down the server for configuration:

Type in the console:
```
stop
```

Wait for the server to completely shut down, then you can proceed with configuration.

## Custom block palettes

By default, the server downloads missing or damaged vanilla palettes to `bin/` and checks their SHA-256 hashes. If you use custom blocks offline, downloads fail, or you disable [automatic downloads](../server-config/nukkit-mot-yml.mdx#auto-download-vanilla-palette), extract the `.nbt` files from [palettes.zip](https://github.com/MemoriesOfTime/Bin_Data) directly into `bin/` before starting. Keep any existing `bin/custom_block_ids.json`.

## Optional: Run with Docker

As an alternative to the manual setup above, you can run Nukkit-MOT with Docker:

```bash
docker run -d --name nukkit-mot \
  -p 19132:19132/udp \
  -p 19132:19132/tcp \
  -v $(pwd)/data:/data \
  -e JAVA_OPTS="-Xms2G -Xmx2G" \
  --restart unless-stopped \
  memoriesoftime/nukkit-mot:latest
```

- `:latest` (Java 21) and `:java25` track `master`. To pin a build, use its digest, e.g. `memoriesoftime/nukkit-mot@sha256:…`.
- All worlds, plugins, players and `server.properties` live under the `/data` volume.

## Next Steps

After server installation is complete, you can proceed to [Configure Server](configuration.md) to customize your server settings.
