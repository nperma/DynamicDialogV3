import { system } from "@minecraft/server";
import { runFlow, showScene } from "./dialog/flow.js";
import { parseMessage } from "./dialog/message.js";
import { playExample } from "./examples.js";
import { stories } from "./stories.js";

//register for support Qssentials
system.runTimeout(
  () =>
    system.sendScriptEvent(
      "register:plugin",
      JSON.stringify({
        namespace: "DynamicDialogV2",
        description: "Dialogue Text",
        protocol: "110|2.0.0"
      })
    ),
  3
);

const DEMO_LINES = [
  "Hi+(,;20)+( ;10)°(my name;1)+(§e ;1)°(Nperma;1)",
  "+(Y;20)°(ea is testing DynamicDialogV2;1)",
  "+(I;10)°( think i will publish soon;1)+(, ;14)°(after i made trailer for my essentials;1)°( :>;3)+(.;5)+( §a#MCdevID;40;random.levelup)"
];

async function showFromMessage(player, message) {
  let dialogs;
  try {
    dialogs = parseMessage(message, DEMO_LINES);
  } catch (error) {
    return player.sendMessage(`§c[DynamicDialog] ${error.message}`);
  }

  await runFlow(player, dialogs.start, dialogs.find);
}

const HANDLERS = {
  "dialog:text": showFromMessage,
  "dialog:scene": (player, message) => showScene(player, message.trim()),
  "dialog:message1": playExample,
  "dialog:story": async (player, message) => {
    const story = stories[message.trim()];
    if (story) await showFromMessage(player, story);
  }
};

system.afterEvents.scriptEventReceive.subscribe(({ id, sourceEntity, message }) => {
  if (sourceEntity?.typeId !== "minecraft:player") return;
  HANDLERS[id]?.(sourceEntity, message)?.catch((error) => console.warn(`[DynamicDialog] ${error}\n${error.stack}`));
});
