---
sidebar_position: 2
---

# 下载和安装

本章节将指导你下载 Nukkit-MOT 并完成服务器的基本设置。

## 下载 Nukkit-MOT

你可以从以下渠道获取最新版本的 Nukkit-MOT:

- [Jenkins CI](https://motci.cn/job/Nukkit-MOT/job/master/lastSuccessfulBuild/artifact/target/Nukkit-MOT-SNAPSHOT.jar) - 国内访问较快
- [GitHub Actions](https://github.com/MemoriesOfTime/Nukkit-MOT/actions/workflows/maven.yml?query=branch%3Amaster) - 官方构建
- [GitHub Releases](https://github.com/MemoriesOfTime/Nukkit-MOT/releases/tag/snapshot) 提供两种 JAR 和 `SHA256SUMS`，随 `master` 推送同步更新。

CI 构建提供两种 jar,运行的是同一个服务端:

- `Nukkit-MOT-SNAPSHOT.jar` —— 完整构建,内置全部依赖,离线即可直接运行
- `Nukkit-MOT-SNAPSHOT-Lite.jar` —— 体积小得多。首次启动时会自动将运行时依赖下载(带校验)到服务端目录下的 `lib` 文件夹,然后启动服务器,因此首次启动需要联网(下载源包含 Maven Central 和 repo.lanink.cn)。之后的启动会检测到已下载的依赖,直接启动

:::tip
不知道选哪个?使用完整的 `Nukkit-MOT-SNAPSHOT.jar` 即可。
:::

:::info 说明
建议从 Jenkins CI 下载,访问速度更快且更稳定。
:::

### 校验 GitHub 下载的文件 {#verify-download}

从同一次构建中下载 JAR 和 `SHA256SUMS`。在下载目录中选择对应系统的命令，使用 Lite 版时替换文件名。将结果与 `SHA256SUMS` 中同名文件的记录比对。如果不一致，请重新下载两份文件再启动。

- Windows PowerShell — `Get-FileHash .\Nukkit-MOT-SNAPSHOT.jar -Algorithm SHA256`
- Linux — `sha256sum Nukkit-MOT-SNAPSHOT.jar`
- macOS — `shasum -a 256 Nukkit-MOT-SNAPSHOT.jar`

## 设置服务器

### 创建服务器文件夹

1. 新建一个文件夹,例如 `NukkitServer`
2. 将下载的 `Nukkit-MOT-SNAPSHOT.jar` 文件放入该文件夹

### 创建启动脚本

为了方便启动服务器,我们需要创建一个启动脚本。

#### Windows 用户

在服务器文件夹中新建文件 `start.bat`,内容如下:

```bat
@echo off
java -Xms1G -Xmx1G -jar Nukkit-MOT-SNAPSHOT.jar
pause
```

#### Linux/macOS 用户

在服务器文件夹中新建文件 `start.sh`,内容如下:

```bash
#!/bin/bash
java -Xms1G -Xmx1G -jar Nukkit-MOT-SNAPSHOT.jar
```

然后赋予执行权限:

```bash
chmod +x start.sh
```

:::tip 内存设置说明
- `-Xms1G`: 设置初始内存为 1GB
- `-Xmx1G`: 设置最大内存为 1GB
- 可根据实际情况调整,例如 `-Xmx2G` 表示最大 2GB 内存
:::

## 首次启动

### 启动服务器

- **Windows**: 双击运行 `start.bat`
- **Linux/macOS**: 在终端中运行 `./start.sh`

### 等待初始化

第一次启动时,服务器会:
1. 自动生成配置文件 (`server.properties` 等)
2. 创建默认世界
3. 加载必要的资源

这个过程可能需要几分钟时间。

### 确认启动成功

当你看到类似以下的提示时,表示服务器已成功启动:

```
[main] [INFO]: Done (xx.xxs)! For help, type "help"
```

### 关闭服务器

首次启动成功后,建议先关闭服务器进行配置:

在控制台中输入:
```
stop
```

等待服务器完全关闭后,就可以进行配置了。

## 自定义方块调色板

服务端默认会将缺失或损坏的原版调色板下载到 `bin/`，并校验 SHA-256。离线使用自定义方块、下载失败或关闭[自动下载](../server-config/nukkit-mot-yml.mdx#auto-download-vanilla-palette)时，请在启动前将 [palettes.zip](https://github.com/MemoriesOfTime/Bin_Data) 中的 `.nbt` 文件直接解压到 `bin/`。保留已有的 `bin/custom_block_ids.json`。

## 可选：使用 Docker 运行

作为上述手动搭建的替代方案，你也可以使用 Docker 运行 Nukkit-MOT：

```bash
docker run -d --name nukkit-mot \
  -p 19132:19132/udp \
  -p 19132:19132/tcp \
  -v $(pwd)/data:/data \
  -e JAVA_OPTS="-Xms2G -Xmx2G" \
  --restart unless-stopped \
  memoriesoftime/nukkit-mot:latest
```

- `:latest`（Java 21）和 `:java25` 随 `master` 更新。要固定构建，请使用镜像摘要，如 `memoriesoftime/nukkit-mot@sha256:…`。
- 所有 worlds、plugins、players、`server.properties` 都存放在 `/data` 卷下。

## 下一步

服务器安装完成后，你可以继续 [配置服务器](configuration.md) 来自定义你的服务器设置。
