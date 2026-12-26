---
sidebar_position: 4
---

# Server command reference

Use `/help <command>` to check the syntax. Run examples with `@s` in game as a player with the corresponding permission. In the console, omit the leading slash.

## Copy a structure {#structures}

In a test world, stand near a small build and substitute its two opposite corners below. All source chunks must be loaded and the coordinates must be within the world height. The example copies a 3×3×3 area ten blocks east. Check the destination first because loading the structure can replace blocks.

```text
/structure save demo 128 64 128 130 66 130 memory
/structure load demo 138 64 128
```

Use `disk` in place of `memory` to keep the saved structure across restarts. Both operations require `nukkit.command.structure`.

## Quick reference {#examples}

| In-game command | Effect |
| --- | --- |
| `/ride @s stop_riding` | Dismount. To mount an entity, use `/ride @s start_riding <target>`. |
| `/replaceitem entity @s slot.hotbar 0 keep stone 1` | Put one stone in the first hotbar slot only if it is empty. |
| `/mobevent minecraft:pillager_patrols_event` | Query the patrol event in this world. Append `true` or `false` to change it. |
| `/toggledownfall` | Toggle precipitation in the current world. |
| `/music stop 2` | Fade out music over two seconds for players in the current dimension. |
| `/wsserver <serverUri>` | Ask your client to connect to a trusted WebSocket endpoint. In-game only. |
| `/sendshowstoreoffer @s server` | Ask the client to display the server's store offers. |
| `/reloadpack` | [Reload disk packs](server-config/resourcepacks-encryption.mdx#restart-server). Reconnect to receive updates. |
