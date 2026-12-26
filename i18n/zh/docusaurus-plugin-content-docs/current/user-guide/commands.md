---
sidebar_position: 4
---

# 服务器命令速查

使用 `/help <命令名>` 查看命令用法。含 `@s` 的示例请用具备相应权限的玩家在游戏中执行。控制台输入命令时省略开头的斜杠。

## 复制结构 {#structures}

请在测试世界中站到建筑旁，将下例中的起点和终点换成建筑的两个对角。保存前源区域的所有区块都要已加载，坐标也须在世界高度范围内。下例把 3×3×3 的区域向东复制十格。加载结构可能覆盖原有方块，请先检查目标区域。

```text
/structure save demo 128 64 128 130 66 130 memory
/structure load demo 138 64 128
```

将 `memory` 换成 `disk` 可在重启后保留结构。保存和加载都需要 `nukkit.command.structure` 权限。

## 常用示例 {#examples}

| 游戏内命令 | 效果 |
| --- | --- |
| `/ride @s stop_riding` | 让自己离开坐骑。骑乘目标实体可用 `/ride @s start_riding <目标>`。 |
| `/replaceitem entity @s slot.hotbar 0 keep stone 1` | 仅当快捷栏第一格为空时放入一块石头。 |
| `/mobevent minecraft:pillager_patrols_event` | 查询当前世界的掠夺者巡逻事件。追加 `true` 或 `false` 可修改设置。 |
| `/toggledownfall` | 切换当前世界的降水状态。 |
| `/music stop 2` | 让当前维度玩家的音乐在两秒内淡出。 |
| `/wsserver <serverUri>` | 请求自己的客户端连接可信的 WebSocket 服务，仅限游戏内执行。 |
| `/sendshowstoreoffer @s server` | 请求客户端显示服务器商店的商品。 |
| `/reloadpack` | [重新加载磁盘上的包](server-config/resourcepacks-encryption.mdx#restart-server)，玩家重新连接后获取更新。 |
