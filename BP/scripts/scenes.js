// Showcase: /scriptevent dialog:scene showcase
// Semua baris memakai syntax dialog: $() +() °() &()
const DIR = "textures/dialogue/";
const face = (name) => DIR + name;

export const scenes = {
  intro: {
    avatar: face("default"),
    lines: ["$(!)&(Hey there!)+( ;10)", "°(First time here?;2)$(?)"],
    buttons: [
      { label: "Yes", next: "showcase" },
      { label: "Not really", next: "bye" }
    ]
  },
  showcase: {
    avatar: face("default"),
    lines: ["$(!)&(Oh!) °(A visitor!;2)+( ;10)", "°(Welcome to my Qssentials world;1)$(<3)"],
    buttons: [
      { label: "Who are you?", next: "who" },
      { label: "*interest", next: "emotes" },
      { label: "Goodbye", next: "bye" }
    ]
  },
  who: {
    avatar: face("swag"),
    voice: "dialogue.sans",
    lines: ["°(My name Nperma;2)+( ;10)", "°(I make this resources for free;2)$(?)"],
    buttons: [
      { label: "That's cool", next: "proud" },
      { label: "That's weird", next: "sad" }
    ]
  },
  proud: {
    avatar: face("challange"),
    voice: "dialogue.txt2",
    lines: ["$(jump)&(I KNOW, RIGHT?)+( ;15)", "°(Want to see what else I can do?;1)"],
    buttons: [
      { label: "Sure", next: "emotes" },
      { label: "Not now", next: "bye" }
    ]
  },
  sad: {
    avatar: face("sad"),
    lines: ["$(...)°(...;12)+( ;15)", "+(Weird;2)+(?;15)+( ;35)°(I worked really hard on it;2)"],
    buttons: [
      { label: "I'm sorry", next: "forgive" },
      { label: "It IS weird", next: "angry" }
    ]
  },
  forgive: {
    avatar: face("default"),
    voice: "random.pop",
    lines: ["$(<3)°(Aww, apology accepted.;2)+( ;10)", "°(Here, have an apple.;1)"],
    buttons: [
      { label: "Take it", confirm: "Take the apple?", command: "give @s apple 1", next: "bye" },
      { label: "No thanks", next: "bye" }
    ]
  },
  angry: {
    avatar: face("bohong"),
    lines: ["$(#)&(HEY!)+( ;10)", "°(You did not just say that twice.;1)"],
    buttons: [
      { label: "Just joking", next: "forgive" },
      { label: "Run away", next: "run" }
    ]
  },
  emotes: {
    avatar: face("default"),
    lines: ["$(!)Surprised!+( ;25)$(?) Curious?+( ;25)", "$(??)Confused...+( ;25)$(shake) Shaky!"],
    buttons: [
      { label: "Back", next: "showcase" },
      { label: "Goodbye", next: "bye" }
    ]
  },
  run: {
    movable: true,
    avatar: face("challange"),
    lines: ["$(??)°(Wait, where are you going?;1)", "°(Fine. Walk around, I'll wait.;2)"],
    buttons: [
      { label: "Come back", next: "showcase" },
      { label: "Leave", next: "bye" }
    ]
  },
  bye: {
    avatar: face("swag"),
    voice: "dialogue.sans",
    lines: ["°(See you around, traveler.;2)$(<3)+( ;20)"]
  }
};
