// Cerita panjang dengan syntax dialog:text, jalankan: /scriptevent dialog:story bread
export const stories = {
  bread: [
    "start::$(!)&(Oh!) °(A traveler!;2)+( ;10)|°(The village needs help.;1)$(?){{What happened?>@story;;Not my job>@refuse}}",
    "story::$(...)°(Last night...;3)+( ;10)|°(someone took all our bread.;2){{Who did it?>@clue;;I'll help>@quest}}|||textures/dialogue/sad|dialogue.tempbell",
    "clue::°(I saw a shadow near the farm.;1)|$(??)°(It smelled like... donkey?;2){{Back><;;I'll help>@quest}}|||textures/dialogue/sad",
    "quest::$(jump)&(Really?!) °(Thank you!;2)$(<3)|°(Take this for the road.;1){{Take it>give @s bread 3>@road}}|||textures/dialogue/swag|dialogue.sans",
    "refuse::$(#)&(WHAT?!)+( ;10)|°(Fine. Go hungry then.;2){{Sorry>@story;;Bye>@end}}|||textures/dialogue/bohong|dialogue.txt2",
    "road::°(Find the thief and come back.;1)$(?){{!Start quest>say Quest started!>@end;;Back><}}||||textures/dialogue/challange",
    "end::°(Safe travels, friend.;2)$(<3)+( ;20)||||textures/dialogue/default"
  ].join(" && ")
};
