# DynamicDialogV3

> Animated dialogue & choice UI for Minecraft Bedrock 1.21.100+
> Compatible with Qssentials v1.1+ (EssPlugin registration)

---

## Features

- 3-line animated dialogue box rendered through the HUD actionbar protocol
- Typewriter, instant, timed, and per-character delayed text
- Animated emotes / poses (`!`, `?`, `??`, `...`, `<3`, `#`, `shake`, `jump`)
- Portrait, background, and sound per dialogue line
- Choice buttons with confirmation, commands, scene jumps, and back navigation
- HUD stays visible on touch devices; options are drawn over the dialogue box
- Movement lock while a dialogue is open (with popup warning)
- Scene flow system (`/scriptevent dialog:scene <id>`)
- Automatic plugin registration for Qssentials

---

## Installation

1. Import `BP` and `RP`.
2. Enable both packs on the world.
3. Enable the script dependency / experimental requirement for `@minecraft/server` 2.0.0.
4. Requires Qssentials v1.1+ to register as an EssPlugin. The addon still runs standalone for script events.

---

## Plugin Registration

`scripts/main.js` registers itself to Qssentials:

```js
system.sendScriptEvent(
  "register:plugin",
  JSON.stringify({
    namespace: "DynamicDialogV2",
    description: "Dialogue Text",
    protocol: "110|2.0.0"
  })
);
```

---

## Script Events

| Event ID | Description |
| --- | --- |
| `dialog:text` | Show dialog parsed from the message payload |
| `dialog:scene` | Play a scene from `scripts/scenes.js`, e.g. `showcase` |
| `dialog:message1` | Play the built-in example dialogue |
| `dialog:story` | Play a named story from `scripts/stories.js`, e.g. `bread` |

### `dialog:text` Payload

```text
text1|text2|text3|background|avatar|voice|buttons|move
```

| Field | Required | Description |
| --- | --- | --- |
| `text1` | No | First line, supports dialogue syntax |
| `text2` | No | Second line |
| `text3` | No | Third line |
| `background` | No | Texture path, default `textures/dialogue/background` |
| `avatar` | No | Texture path, default `textures/dialogue/default` |
| `voice` | No | Default sound, default `dialogue.txt1` (`""` = silent) |
| `buttons` | No | Button list, e.g. `Yes>say yes;;No>say no` |
| `move` | No | `gerak` = movable, `diam` = locked. Default: locked when buttons exist, movable otherwise |

Empty fields keep defaults:

```mcfunction
/scriptevent dialog:text Hello!|Welcome!|Enjoy your stay!|textures/dialogue/background|textures/dialogue/default|dialogue.txt1
```

---

## Text Syntax

| Syntax | Behavior |
| --- | --- |
| `&(text;sound)` | Instant text, optional sound |
| `+(text;ticks;sound)` | Shows text after `ticks`, optional sound |
| `°(text;delay;sound)` | Types character by character every `delay` ticks |
| `$(effect)` | Plays an emote / pose effect |
| Plain characters | Typed one by one using the current voice sound |
| `§` | Minecraft formatting codes supported |
| `\n` | Use line separators (`text1\|text2\|text3`) instead of newline escapes |

### Effects

| Effect | Texture | Sound |
| --- | --- | --- |
| `$(!)` | `emote_exclaim` | `random.orb` |
| `$(?)` | `emote_question` | `random.pop` |
| `$(??)` | `emote_confused` | `note.bass` |
| `$(...)` | `emote_dots` | - |
| `$(<3)` | `emote_love` | `note.chime` |
| `$(#)` | `emote_angry` | `note.bd` |
| `$(shake)` | - | - |
| `$(jump)` | - | `random.pop` |

Effects animate at 2 ticks per frame and hold emotes for 30 ticks.

### Example

```mcfunction
/scriptevent dialog:text °(Hi;1;dialogue.txt2)+( ;20)&(there!)|°(Welcome to my world;1)$(!)
```

---

## Multi-Dialogue & Named Nodes

Combine several dialogs in one message with `&&` or repeated `/scriptevent dialog:text`:

```mcfunction
/scriptevent dialog:text first::°(Hello;1)|Pick one|...|textures/dialogue/background|textures/dialogue/default|dialogue.txt1|Yes>@second;;No>say no|diam && second::&(Nice choice!)|$(<3)
```

- `name::` declares a named node that can be jumped to with `@name`.
- Unnamed nodes automatically continue after the previous node (`then`).
- Pressing a button with `next` clears the previous dialogue and starts the target scene/node.
- `Back` button uses the `back` flag (`<` action).

---

## Buttons

Buttons can be placed in the `buttons` field or inline with `{{ ... }}`:

```text
Yes>say yes;;No>say no
```

Format:

```text
[!]Label>action1>action2;;NextLabel>action
```

- `!Label` → asks a Yes / Back confirmation before running actions.
- `@name` → jump to a named dialogue node or scene.
- `<` → back to the previous node.
- Anything else → executed as a Minecraft command (leading `/` optional).
- `;;` separates buttons.

Inline example:

```mcfunction
/scriptevent dialog:text {{Yes>@next;;No>say no}} &(Choose!)|...|...|textures/dialogue/background|textures/dialogue/default|dialogue.txt1||diam
```

---

## Stories

`dialog:story` plays a multi-dialogue story from `scripts/stories.js`:

```mcfunction
/scriptevent dialog:story bread
```

Stories are plain `dialog:text` payloads joined with `&&`, so they support named nodes (`start::`, `story::`, `clue::`, ...), inline buttons `{{...}}`, avatars, and voices.

---

## Scenes

`dialog:scene` loads a flow from `scripts/scenes.js`.

```mcfunction
/scriptevent dialog:scene showcase
```

Available demo scenes:

`intro`, `showcase`, `who`, `proud`, `sad`, `forgive`, `angry`, `emotes`, `run`, `bye`

Scene features:

- `avatar`, `voice`, `lines`, `buttons`, `movable`
- Button `command` field (string or array) runs commands before continuing
- Button `confirm` asks for confirmation before running
- Button `next` moves to another scene; `back` returns to previous
- `run(player)` callback for custom script actions

---

## HUD Protocol (RP)

Dialogue is sent through the actionbar with the `dialog:` prefix using UTF-8 byte padding (`scripts/dialog/bytes.js`):

```text
dialog:
  background 200 bytes
  avatar     200 bytes
  line 1     400 bytes
  line 2     400 bytes
  line 3     400 bytes
  pose        20 bytes
  emote       80 bytes
  popup      100 bytes
```

`RP/ui/hud_screen.json` parses this layout to render the dialogue panel, 3 text lines, emote image, and movement-lock popup.

Choice buttons use the `dd:` form title protocol via `RP/ui/server_form.json`; the form is rendered as a transparent overlay on top of the dialogue box. On touch devices the form does not steal input so HUD controls remain usable.

---

## Validation

Invalid texture paths or sound names are rejected before playback:

- Background / avatar must match `textures/...` (max 80 chars)
- Voice must be a valid sound identifier (max 64 chars)

---

## Sounds

Defined in `RP/sounds/sound_definitions.json`:

- `dialogue.txt1`
- `dialogue.txt2`
- `dialogue.sans`
- `dialogue.tempbell`

---

## Files

```text
BP/
  manifest.json
  scripts/
    main.js
    config.js
    effects.js
    scenes.js
    stories.js
    examples.js
    calculatedTick.js
    dialog/
      index.js
      flow.js
      message.js
      parser.js
      typewriter.js
      hud.js
      choices.js
      choices.form.js
      choices.hud.js
      movement.js
      validate.js
      bytes.js
RP/
  manifest.json
  sounds/
  textures/dialogue/
  ui/
    hud_screen.json
    server_form.json
    ui_common.json
```

---

## Example Code Reference

```js
import { showDialog } from "./dialog/index.js";

await showDialog(player, {
  lines: ["°(Hello;1;dialogue.txt2)", "$(!)°(Welcome!;1)"],
  avatar: "textures/dialogue/default",
  buttons: [
    { label: "Sure", command: "say hello" },
    { label: "Bye", command: [] }
  ]
});
```

---

## License

MIT
