---
sidebar_position: 1
description: Nukkit-MOT 是基于 Nukkit 的多版本 Minecraft 基岩版服务器软件，支持网易客户端兼容、AI 实体、原版命令及良好的插件生态。
keywords:
  - Nukkit-MOT
  - Nukkit 服务器
  - 我的世界基岩版服务器
  - Minecraft 基岩版开服
  - 多版本基岩版服务器
  - Nukkit 插件开发
---

# Nukkit-MOT {#nukkit-mot}

![Nukkit-MOT](/images/banner.png)

## 前言 {#introduction}
Nukkit-MOT 是基于 [Nukkit](https://github.com/CloudburstMC/Nukkit) 的分支项目，具备多版本支持、网易客户端兼容以及良好的插件生态兼容性。

### Nukkit-MOT 有什么新功能？ {#whats-new}
1. 支持 1.1 – 1.26.70 版本（你可以在配置中设置最小协议）
2. 支持大多数具有 AI 的实体
3. 支持下界和末地
4. 生成地牢和洞穴
5. 支持[原版命令](user-guide/commands.md)
6. 支持网易客户端
7. 支持[导入存档](developer-guide/guides/world.md#import-worlds)，包括基岩版最高 1.26.70 的 LevelDB 存档和 Java 版 1.2.1 至 26.4 的 Anvil 存档。

## 如何安装？ {#how-to-install}
1. 安装 Java（推荐 21 或更高版本），详见[运行环境要求](user-guide/getting-started/preparation.md)。
2. 从下面的链接下载 .jar 文件
3. 运行命令：`java -jar Nukkit-MOT-SNAPSHOT.jar`（将 `Nukkit-MOT-SNAPSHOT.jar` 替换为你下载的文件名）

### 使用 Docker 运行 {#run-with-docker}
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

## 链接 {#links}
- __🌐 下载地址: [Jenkins](https://motci.cn/job/Nukkit-MOT/) / [GitHub Actions](https://github.com/MemoriesOfTime/Nukkit-MOT/actions/workflows/maven.yml?query=branch%3Amaster) / [GitHub Releases](https://github.com/MemoriesOfTime/Nukkit-MOT/releases/tag/snapshot)__
- __💬 交流社区: [Discord](https://discord.gg/pJjQDQC) / [QQ 群](https://jq.qq.com/?_wv=1027&k=5aIuYMH)__
- __🔌 插件资源: [Nukkit 论坛](https://cloudburstmc.org/resources/categories/nukkit-plugins.1/) / [Nukkit-MOT 论坛](https://bbs.nukkit-mot.com/resources/)__
- __🐞 [提交问题反馈](https://github.com/MemoriesOfTime/Nukkit-MOT/issues/new/choose)__

## 文档路径 {#documentation-paths}

当前文档已拆分为两条主线：

- **用户使用文档**：面向服主与管理员。建议从 [从零开始搭建服务器](user-guide/starting_from_scratch.md) 开始，再继续阅读 [快速入门](user-guide/getting-started/preparation.md) 和 [服务器配置](user-guide/server-config/server-properties.mdx)。
- **开发文档**：面向插件和工具开发者。建议从 [第一个 Java 插件](developer-guide/tutorial-basics/frist_java_plugin.mdx) 开始，再继续阅读 [API 指南](developer-guide/guides/world.md) 和 [内容自定义接口](/zh/docs/developer-guide/tutorial-extras/custom)。

## Maven {#maven}

#### 仓库： {#maven-repository}
```xml title="pom.xml"
<repositories>
    <repository>
        <id>repo-lanink-cn</id>
        <url>https://repo.lanink.cn/repository/maven-public/</url>
    </repository>
</repositories>
```

#### 依赖： {#maven-dependencies}
```xml title="pom.xml"
<dependencies>
    <dependency>
        <groupId>cn.nukkit</groupId>
        <artifactId>Nukkit</artifactId>
        <version>MOT-SNAPSHOT</version>
        <scope>provided</scope>
    </dependency>
</dependencies>
```

如需在 Maven Central 固定 API 版本，可使用 `com.nukkit-mot:nukkit-mot:1.26.70-R1`。

## Gradle {#gradle}
#### 仓库： {#gradle-repository}
```kts
repositories {
    mavenCentral()
    maven("https://repo.lanink.cn/repository/maven-public/")
} 
```

#### 依赖： {#gradle-dependencies}
```kts
dependencies {
    compileOnly("cn.nukkit:Nukkit:MOT-SNAPSHOT")
}
```
