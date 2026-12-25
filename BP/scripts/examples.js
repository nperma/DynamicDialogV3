import { system } from "@minecraft/server";
import { showDialog } from "./dialog/index.js";

const SCRIPT = [
  [["°(Hi.;1;dialogue.txt2)+( ;30)"]],
  [["&(Hi)°(, long time no see;1;dialogue.txt2)°(..;5;dialogue.txt2)+(.;10;dialogue.txt2)+( ;25)"], "textures/dialogue/bohong"],
  [["&(Hi, long time no see...)", "°(Anyway.;1;dialogue.txt2)+( ;20)&(§a)°(I Have News;1;dialogue.txt2)°(!!;3;dialogue.txt2)&( )+( ;10)"]],
  [["+(wait;1)°(...;30)", "+(.;20)  +(.;20)  +(.;20)  +(.;20)  +(.;20)  +(.;20)+(.;20)+(.;20)", "+((No Answer.);20)+( ;40)"], ""],
  [["+(.;2) +(.;2) +(.;2)+( ;30)", "+(§cWhat!!§r;4;note.pling)+( ;20)°(Where;2;dialogue.txt1) °(tHe;4;dialogue.txt1) &(§4§l)°(Ne;3;dialogue.txt1)°(ws?;5;dialogue.txt1)+( ;30)"], ""],
  [["+(.;15;dialogue.txt2)   +(.;15;dialogue.txt2)   +(.;15;dialogue.txt2)+( ;20)"], "textures/dialogue/swag"],
  [["&(.   .   .)", "°(Coming Soon;2;dialogue.txt2)"], "textures/dialogue/challange"]
];

export async function playExample(player) {
  for (const [lines, avatar = "textures/dialogue/default"] of SCRIPT) {
    await showDialog(player, { lines, avatar, voice: "" });
  }
  //await system.waitTicks(70);
  //player.runCommand('ctitle "Qssentials V1.1" "Addon Timpa + Bayar = Murahan"');
 // player.playSound("random.anvil_break");
}
