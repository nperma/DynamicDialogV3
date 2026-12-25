// Showcase: /scriptevent dialog:scene showcase
// Semua baris memakai syntax dialog: $() +() °() &()

export const scenes = {
  intro: {
    avatar: "textures/dialogue/default",
    lines: ["$(!)&(Hey there!)+( ;10)", "°(First time here?;2)$(?)"],
    buttons: [
      { label: "Yes", next: "showcase" },
      { label: "Not really", next: "bye" }
    ]
  },
  showcase: {
    avatar: "textures/dialogue/default",
    lines: ["$(!)&(Oh!) °(A visitor!;2)+( ;10)", "°(Welcome to DynamicDialog.;1)$(<3)"],
    buttons: [
      { label: "Who are you?", next: "who" },
      { label: "Show me!", next: "emotes" },
      { label: "Goodbye", next: "bye" }
    ]
  },
  who: {
    avatar: "textures/dialogue/swag",
    voice: "dialogue.sans",
    lines: ["°(The name's Nperma.;2)+( ;10)", "°(I make boxes that talk.;2)$(?)"],
    buttons: [
      { label: "That's cool", next: "proud" },
      { label: "That's weird", next: "sad" }
    ]
  },
  proud: {
    avatar: "textures/dialogue/challange",
    voice: "dialogue.txt2",
    lines: ["$(jump)&(I KNOW, RIGHT?)+( ;15)", "°(Want to see what else I can do?;1)"],
    buttons: [
      { label: "Sure", next: "emotes" },
      { label: "Not now", next: "bye" }
    ]
  },
  sad: {
    avatar: "textures/dialogue/sad",
    lines: ["$(...)°(...;12)+( ;15)", "°(Weird? I worked really hard on it.;2)"],
    buttons: [
      { label: "I'm sorry", next: "forgive" },
      { label: "It IS weird", next: "angry" }
    ]
  },
  forgive: {
    avatar: "textures/dialogue/default",
    voice: "dialogue.tempbell",
    lines: ["$(<3)°(Aww, apology accepted.;2)+( ;10)", "°(Here, have an apple.;1)"],
    buttons: [
      { label: "Take it", confirm: "Take the apple?", command: "give @s apple 1", next: "bye" },
      { label: "No thanks", next: "bye" }
    ]
  },
  angry: {
    avatar: "textures/dialogue/bohong",
    lines: ["$(#)&(HEY!)+( ;10)", "°(You did not just say that twice.;1)"],
    buttons: [
      { label: "Just joking", next: "forgive" },
      { label: "Run away", next: "run" }
    ]
  },
  emotes: {
    avatar: "textures/dialogue/default",
    lines: ["$(!)Surprised!+( ;25)$(?) Curious?+( ;25)", "$(??)Confused...+( ;25)$(shake) Shaky!"],
    buttons: [
      { label: "Back", next: "showcase" },
      { label: "Goodbye", next: "bye" }
    ]
  },
  run: {
    movable: true,
    avatar: "textures/dialogue/challange",
    lines: ["$(??)°(Wait, where are you going?;1)", "°(Fine. Walk around, I'll wait.;2)"],
    buttons: [
      { label: "Come back", next: "showcase" },
      { label: "Leave", next: "bye" }
    ]
  },
  bye: {
    avatar: "textures/dialogue/swag",
    voice: "dialogue.sans",
    lines: ["°(See you around, traveler.;2)$(<3)+( ;20)"]
  }
};
