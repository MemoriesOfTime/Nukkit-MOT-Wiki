---
sidebar_position: 1
---

# Preparation

Before setting up a Nukkit server, you need to prepare the necessary environment and tools.

## System Requirements

Running a Nukkit server requires meeting the following basic requirements:

- **Operating System**: Windows, Linux, or macOS
- **Java** — Java 21 or newer is recommended. The server JAR runs on Java 17, but [virtual threads](../server-config/nukkit-mot-yml.mdx#virtual-threads) require Java 21+. Check plugin requirements too. Build the server from source with JDK 21.
- **Memory**: At least 1GB RAM (2GB or more recommended)
- **Storage**: At least 500MB available space

## Installing Java

### Download Java

1. Visit the [Adoptium website](https://adoptium.net/temurin/releases?version=21) to download Java 21 or higher
2. Select the installation package suitable for your operating system
3. Download and run the installer

### Verify Installation

After installation, you need to verify that Java is correctly installed:

```bash
# Run in terminal (Linux/macOS) or command prompt (Windows)
java -version
```

If you see output similar to the following, Java is successfully installed:

```
openjdk version "21.0.x" 20xx-xx-xx
OpenJDK Runtime Environment Temurin-21.0.x (build ...)
OpenJDK 64-Bit Server VM Temurin-21.0.x (build ...)
```

:::tip Tip
If you get a `java` command not found error, you may need to configure environment variables or restart your terminal/command prompt.
:::

## Next Steps

Once the environment is ready, you can proceed to [Download and Installation](installation.md) of the Nukkit server.
