// Original practice for Kate DiCamillo’s Because of Winn-Dixie, Chapters 10–14.
const WINN_DIXIE_PARTS = [
  {"id": 10, "title": "Chapter 10: Opal and Gloria plant a tree"},
  {"id": 11, "title": "Chapter 11: Winn-Dixie and the thunderstorm"},
  {"id": 12, "title": "Chapter 12: Otis plays for the animals"},
  {"id": 13, "title": "Chapter 13: Opal’s summer routine"},
  {"id": 14, "title": "Chapter 14: Gloria’s bottle tree"}
];

const WINN_DIXIE_FLASHCARDS = [
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "Why does Opal feel comfortable telling Gloria about her life?",
    options: [
      "Gloria listens closely and lets Opal finish.",
      "Gloria tells Opal to keep her feelings to herself.",
      "Gloria promises to find Opal’s mother.",
      "Gloria asks Opal to talk only about her dog."
    ],
    correct: 0,
    feedback: [
      "Gloria pays attention as Opal talks about her family, her dog, and her new friends.",
      "Gloria gives Opal time to talk about what matters to her.",
      "Gloria offers a listening ear and an idea about planting.",
      "Opal also talks about her family and the people she has met."
    ]
  },
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "What does Gloria mean when she says Opal might have a green thumb?",
    options: [
      "Opal might have a gift for playing guitar.",
      "Opal might be good at growing plants.",
      "Opal’s finger might change color.",
      "Opal might know every kind of tree."
    ],
    correct: 1,
    feedback: [
      "Otis plays guitar. Gloria is talking to Opal about gardening.",
      "A green thumb means you have a knack for helping plants grow.",
      "Green thumb is a saying about gardening.",
      "Gloria wonders whether Opal can grow plants even if she cannot name them."
    ]
  },
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "Why does Gloria call the little plant a wait-and-see tree?",
    options: [
      "It has bottles that make noise in the wind.",
      "It will grow only when no one looks at it.",
      "They will find out what kind it is as it grows.",
      "It will be fully grown tomorrow."
    ],
    correct: 2,
    feedback: [
      "The little tree is the one they plant together.",
      "Gloria is asking Opal to be patient while it grows.",
      "The young plant does not show them enough to tell its kind yet.",
      "Gloria warns Opal that it will look much the same the next day."
    ]
  },
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "What does Opal say she wants to come back to see besides the tree?",
    options: [
      "Miss Franny",
      "Otis",
      "The preacher",
      "Gloria"
    ],
    correct: 3,
    feedback: [
      "Miss Franny is another friend Opal talks about. The garden belongs to Gloria.",
      "Opal knows Otis from Gertrude’s Pets. She is making plans with Gloria here.",
      "Opal sees the preacher at home later that evening.",
      "Opal wants another visit with her new friend."
    ]
  },
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "Why does Gloria suggest planting something after Opal talks about Mama?",
    options: [
      "She wants Opal to see if she shares Mama’s skill with plants.",
      "She wants to show Opal that Mama planted the little tree.",
      "She thinks Opal already knows what kind of tree it is.",
      "She wants Opal to stop visiting the garden."
    ],
    correct: 0,
    feedback: [
      "Planting gives Opal a way to try something her mother was good at.",
      "Gloria chooses the little tree and Opal helps plant it.",
      "Neither of them can tell what kind it is yet.",
      "Gloria tells Opal she is welcome to come back."
    ]
  },
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "What makes Winn-Dixie shake and race through the house at night?",
    options: [
      "A stranger knocking at the front door",
      "A thunderstorm",
      "A guitar playing loudly",
      "Opal going to work"
    ],
    correct: 1,
    feedback: [
      "Winn-Dixie is the one making noise at Opal’s bedroom door.",
      "Winn-Dixie rushes around when thunder bursts during the storm.",
      "The sound that scares him in the house is thunder.",
      "It happens in the middle of the night, while Opal is at home."
    ]
  },
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "In this chapter, what does a pathological fear mean?",
    options: [
      "A fear that goes away as soon as someone explains it.",
      "A fear of meeting new people.",
      "A fear so strong that talking someone through it may not make it go away.",
      "A fear a person or animal is pretending to have."
    ],
    correct: 2,
    feedback: [
      "The preacher says this kind of fear is hard to reason with.",
      "The word describes how strong the fear is. In Winn-Dixie’s case, the fear is of storms.",
      "Winn-Dixie keeps panicking when thunder sounds even though Opal tries to comfort him.",
      "Winn-Dixie’s shaking and crying show that his fear is real."
    ]
  },
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "How does Opal first try to comfort Winn-Dixie when she sees him shaking?",
    options: [
      "She plays him a song on the guitar.",
      "She takes him outdoors.",
      "She brings him food.",
      "She tries to hug him."
    ],
    correct: 3,
    feedback: [
      "Opal tries to hug him in her room. She does not have a guitar in this scene.",
      "Opal opens her bedroom door, and he runs farther into the house.",
      "Opal notices his shaking and tries to comfort him by holding him.",
      "Opal reaches out to hold him, but he is too frightened to settle down."
    ]
  },
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "Why does the preacher say they will need to watch Winn-Dixie during storms?",
    options: [
      "He might get so scared that he runs away.",
      "He might forget where he eats.",
      "He might wake up too late for a walk.",
      "He might want to play in the rain."
    ],
    correct: 0,
    feedback: [
      "Winn-Dixie races around when the thunder cracks. It could scare him into running outside.",
      "The preacher is thinking about keeping him safe during storms.",
      "The risk is that the noise could make him run away.",
      "His rushing and shaking show fear, not excitement about going out."
    ]
  },
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "What shows that the preacher is kind to Winn-Dixie during the storm?",
    options: [
      "He leaves Opal alone to handle the storm.",
      "He understands the dog is scared and makes a plan to keep him safe.",
      "He punishes the dog for running into him.",
      "He sends the dog outside to face the thunder."
    ],
    correct: 1,
    feedback: [
      "He sits with Opal as they wait for the dog to calm down.",
      "The preacher does not blame the dog for being afraid, even after Winn-Dixie knocks him down.",
      "The preacher explains why the dog is afraid instead of punishing him.",
      "He is worried the dog might run away in a storm."
    ]
  },
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "What does Opal see when she arrives early at Gertrude’s Pets?",
    options: [
      "Customers are lined up to buy pets.",
      "Otis is chasing the animals while holding a broom.",
      "The animals are out of their cages listening quietly to Otis.",
      "The animals are sleeping inside locked cages."
    ],
    correct: 2,
    feedback: [
      "It is so early that the shop still has its closed sign up.",
      "At first Otis is playing music. The chase starts when the music stops.",
      "Otis is playing the guitar, and the animals stay still around him.",
      "The animals are awake and out of their cages while they listen."
    ]
  },
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "What happens as soon as Otis stops playing?",
    options: [
      "The animals go back to their cages on their own.",
      "Winn-Dixie falls asleep.",
      "Gertrude begins playing the guitar.",
      "The animals start moving around the store."
    ],
    correct: 3,
    feedback: [
      "They run or fly around instead. Opal has to help return them to their cages.",
      "Winn-Dixie starts barking after the music stops.",
      "Gertrude is the bird. Otis is the guitar player.",
      "The quiet ends when Otis puts down the guitar."
    ]
  },
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "What does Opal ask Otis to do so she can put the animals back?",
    options: [
      "Play the guitar again.",
      "Open the shop for customers.",
      "Move the cages outside.",
      "Get a second broom."
    ],
    correct: 0,
    feedback: [
      "The music makes the animals calm enough for Opal to return them to their cages.",
      "Opal needs the animals to settle down, and letting customers in would not help.",
      "The animals need to calm down inside the store.",
      "A broom can sweep the floor, but playing music calms the animals."
    ]
  },
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "Why does Otis let the animals out and play for them?",
    options: [
      "He forgot to close their cages.",
      "He feels sorry for them being shut in and wants them to be happy.",
      "He wants the animals to leave the store for good.",
      "He wants Opal to practice catching them."
    ],
    correct: 1,
    feedback: [
      "Otis tells Opal he lets them out on purpose.",
      "Otis knows what being locked up feels like, so he gives the animals time out of their cages.",
      "He plays for them inside, and Opal returns them to their cages later.",
      "He starts playing before Opal arrives and does it for the animals."
    ]
  },
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "What does Otis tell Opal about his past?",
    options: [
      "He used to own Winn-Dixie.",
      "He once got lost during a storm.",
      "He has been in jail.",
      "He used to work at the library."
    ],
    correct: 2,
    feedback: [
      "In this conversation Otis tells Opal about his own time in jail.",
      "The storm scared Winn-Dixie in the previous chapter. Otis talks about his time in jail.",
      "Otis tells her this while explaining why he feels sorry for animals in cages.",
      "Otis talks about being locked up. Miss Franny is the friend Opal visits at the library."
    ]
  },
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "What kind of pet does Sweetie Pie keep hoping to find?",
    options: [
      "A bird like Gertrude",
      "A mouse that can sit on her shoulder",
      "A kitten that can play with her",
      "A dog like Winn-Dixie"
    ],
    correct: 3,
    feedback: [
      "Sweetie Pie looks around the pet shop, but she wants a dog.",
      "She passes up other pets because she wants one like Winn-Dixie.",
      "She wants a dog like Winn-Dixie more than any other pet.",
      "She looks at other pets but keeps wanting a dog like the one she loves spending time with."
    ]
  },
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "What does Opal do at the library after work?",
    options: [
      "She talks with Miss Franny and listens to a story.",
      "She plays guitar for the pets.",
      "She visits the tree she planted.",
      "She works another shift sweeping floors."
    ],
    correct: 0,
    feedback: [
      "Visiting Miss Franny is part of Opal’s daily routine.",
      "Otis plays for the pets at the shop earlier in the day.",
      "The little tree is in Gloria’s garden, where Opal goes after the library.",
      "Sweeping is part of her job at Gertrude’s Pets."
    ]
  },
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "Where does Opal most enjoy spending time in her routine?",
    options: [
      "On the road with the Dewberry boys",
      "At Gloria’s place",
      "At the pet shop",
      "At the library"
    ],
    correct: 1,
    feedback: [
      "The boys tease Opal on the way, which makes her angry.",
      "Opal likes visiting Gloria after the library and thinks Winn-Dixie likes it there too.",
      "Opal enjoys the music there, but she says Gloria’s place is her favorite.",
      "Opal likes hearing stories there, then continues to her favorite place."
    ]
  },
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "How do Stevie and Dunlap act differently during the argument?",
    options: [
      "Stevie apologizes, and Dunlap keeps teasing.",
      "Both boys stay quiet the entire time.",
      "Dunlap tells Stevie to stop teasing Opal.",
      "Dunlap starts yelling, and Stevie asks him to stop."
    ],
    correct: 2,
    feedback: [
      "Dunlap tries to make things better by saying Stevie did not mean it.",
      "Both speak. Stevie makes remarks and Dunlap tells him to stop.",
      "Stevie keeps making hurtful remarks, while Dunlap tries to stop him.",
      "Stevie is the one making the hurtful remarks in this exchange."
    ]
  },
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "What does Opal notice about Otis as she works with him?",
    options: [
      "He refuses to play music again.",
      "He asks her to stop sweeping the store.",
      "He tells her to quit visiting her friends.",
      "His everyday actions do not fit the bad idea she had of him."
    ],
    correct: 3,
    feedback: [
      "Opal and Winn-Dixie still go early to hear him play.",
      "Sweeping and putting shelves in order are part of her routine.",
      "Opal still regularly visits Miss Franny and Gloria after work.",
      "She sees him play kindly for the animals and keep track of her work."
    ]
  },
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "Why is it hard for Gloria to read now, even though she used to love it?",
    options: [
      "Her eyesight is too weak.",
      "The library will not let her borrow books.",
      "She has forgotten what stories are.",
      "She dislikes hearing anything about books."
    ],
    correct: 0,
    feedback: [
      "Gloria explains that even strong glasses do not help her read anymore.",
      "Gloria’s difficulty is seeing the words, not getting books.",
      "Gloria still enjoys listening to stories that Opal tells.",
      "Gloria used to love reading and enjoys hearing what Opal shares."
    ]
  },
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "What does Gloria show Opal after Opal asks if she should be afraid of Otis?",
    options: [
      "The hole where they planted the little tree",
      "A tree hung with empty bottles",
      "A list of rules from the pet shop",
      "A book that Miss Franny lent her"
    ],
    correct: 1,
    feedback: [
      "In this conversation Gloria shows her the large tree with bottles.",
      "Gloria takes Opal to the back of the yard to show her the bottles.",
      "Gloria wants Opal to think about people and mistakes. She shows her a tree.",
      "Gloria shares a lesson through something in her own yard."
    ]
  },
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "What do the bottles on Gloria’s tree help Opal understand?",
    options: [
      "Each bottle stands for a friend Gloria has made.",
      "Gloria is trying to prove she has never done anything wrong.",
      "Even a kind person can have mistakes in their past.",
      "Gloria collects bottles because they help the tree grow."
    ],
    correct: 2,
    feedback: [
      "Gloria talks about her own mistakes when she explains the bottles.",
      "Gloria tells Opal openly that she has made mistakes.",
      "Gloria is kind to Opal, and she explains that the bottles stand for things she wishes she had done differently.",
      "Gloria connects the bottles to past mistakes, not caring for the tree."
    ]
  },
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "What does Gloria tell Opal to notice when deciding what to think about Otis?",
    options: [
      "Only the fact that he has been in jail",
      "Whether he can play more songs than other people",
      "Only what Stevie says about him",
      "How he acts now, such as how kindly he treats animals"
    ],
    correct: 3,
    feedback: [
      "Gloria asks Opal to consider who Otis is now as well as his past.",
      "The number of songs matters less than his kindness to the animals.",
      "Gloria wants Opal to pay attention to Otis’s actions for herself.",
      "Gloria asks Opal to look at what Otis actually does today."
    ]
  },
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "Why does hearing about Gloria’s past make Opal think of Mama?",
    options: [
      "Mama also had trouble stopping after she started drinking.",
      "Gloria shows Opal a bottle that belonged to Mama.",
      "Mama planted the bottle tree in Gloria’s yard.",
      "Gloria says Mama told her the same library story."
    ],
    correct: 0,
    feedback: [
      "Gloria tells Opal she once had a similar problem, and that makes Opal think about Mama.",
      "Gloria explains that she hung up her own bottles.",
      "Opal wonders whether Mama might have a tree of her own. Gloria’s tree belongs to Gloria.",
      "Their conversation is about past mistakes and drinking, which reminds Opal of Mama."
    ]
  }
];

// Preserve the first 25 positions for attempts saved before the quiz was expanded.
const WINN_DIXIE_QUESTIONS = [
  ...WINN_DIXIE_FLASHCARDS,

  // Chapter 10
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "Where do Opal and Gloria put the little tree?",
    options: [
      "Inside Gertrude’s Pets",
      "Beside Opal’s bed",
      "Outside the library",
      "In Gloria’s garden"
    ],
    correct: 3,
    feedback: [
      "The pet shop is where Opal works. Gloria’s garden is where they plant.",
      "Opal tells her father about the day at bedtime, away from the garden.",
      "Miss Franny tells stories at the library. The planting happens at Gloria’s.",
      "Opal digs a hole and plants it in the garden where she visits Gloria."
    ]
  },
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "What does the little tree look like to Opal when Gloria first shows it to her?",
    options: [
      "A branch covered with bottles",
      "An empty flowerpot",
      "A tall tree with thick branches",
      "A small plant"
    ],
    correct: 3,
    feedback: [
      "The little tree is a young plant. Gloria’s bottle tree is a different tree.",
      "Gloria brings out a living plant for Opal to put in the dirt.",
      "The tree has only just been planted and still looks like a plant.",
      "It is so small that Opal has trouble seeing it as a tree."
    ]
  },
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "Who digs the hole for the little tree?",
    options: [
      "The preacher",
      "Opal",
      "Otis",
      "Gloria"
    ],
    correct: 1,
    feedback: [
      "Opal’s father hears about her day later at home.",
      "Gloria picks the tree, and Opal digs the hole and pats dirt around it.",
      "Opal tells Gloria about Otis, but he does not help in the garden.",
      "Gloria chooses the plant and lets Opal do the digging."
    ]
  },
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "What does Opal do after putting the little tree into the hole?",
    options: [
      "She carries it home in a pot.",
      "She pats dirt around it.",
      "She hangs bottles from it.",
      "She asks her father to move it."
    ],
    correct: 1,
    feedback: [
      "The tree stays in Gloria’s garden.",
      "The dirt helps hold the little tree in place.",
      "This is a small, newly planted tree. The bottles hang from another tree.",
      "Her father is at home later when she talks about her day."
    ]
  },
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "Why does Gloria say the little tree will look much the same tomorrow?",
    options: [
      "She thinks the tree is already full-grown.",
      "She does not want Opal to visit.",
      "She plans to take it out that night.",
      "A tree grows slowly."
    ],
    correct: 3,
    feedback: [
      "The plant is still small. They are waiting for it to grow.",
      "Gloria says Opal is welcome to return.",
      "Gloria leaves it in the garden so it can grow.",
      "One day will make little difference in the size of the tree."
    ]
  },
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "Which thing does Opal say she left behind when she moved to Naomi?",
    options: [
      "Her plans to visit Gloria",
      "The little tree",
      "Friends from her old home",
      "Her job at Gertrude’s Pets"
    ],
    correct: 2,
    feedback: [
      "Gloria is part of Opal’s new life in Naomi.",
      "Opal has just planted the little tree in Gloria’s garden.",
      "Opal tells Gloria that moving meant leaving friends behind.",
      "The job at the pet shop is something she has in Naomi."
    ]
  },
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "Which topic shows Opal shares a sad feeling with Gloria?",
    options: [
      "She has a job at the pet shop.",
      "She misses Mama.",
      "She is excited for Sweetie Pie’s birthday.",
      "She has a new friend at the library."
    ],
    correct: 1,
    feedback: [
      "The job is a new event. Missing Mama is the feeling she shares.",
      "Opal trusts Gloria enough to talk about how much she misses her mother.",
      "Looking forward to a birthday is a happy feeling.",
      "Meeting Miss Franny is part of Opal’s new life, not the sad feeling named here."
    ]
  },
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "When Opal compares her father to a turtle in its shell, what does she mean?",
    options: [
      "He sometimes keeps his feelings to himself.",
      "He wears a hard coat in the garden.",
      "He raises turtles at home.",
      "He talks to everyone about his worries."
    ],
    correct: 0,
    feedback: [
      "A turtle can draw back into its shell. Opal means her father can pull back from talking.",
      "The shell is a picture of hiding feelings, not clothing.",
      "Opal is using the image of a turtle to explain how her father acts.",
      "Pulling into a shell suggests keeping thoughts and feelings inside."
    ]
  },
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "What does Gloria do while Opal is telling her story?",
    options: [
      "She tells a story over Opal’s words.",
      "She nods and keeps listening.",
      "She asks Opal to change every subject.",
      "She walks away to find the preacher."
    ],
    correct: 1,
    feedback: [
      "Gloria gives Opal room to finish her own story.",
      "Her quiet attention shows Opal that her words matter.",
      "Opal gets to share many different parts of her life.",
      "Gloria stays with Opal in the garden."
    ]
  },
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "What does it mean to listen with your whole heart in this scene?",
    options: [
      "To agree with every word someone says",
      "To put your ear against someone’s chest",
      "To care about what the other person is saying",
      "To speak so loudly that everyone hears you"
    ],
    correct: 2,
    feedback: [
      "Gloria can care about Opal even if she sees things differently.",
      "This is a saying about caring. No one is listening for a heartbeat.",
      "Gloria pays attention to Opal’s feelings as well as her words.",
      "The expression describes the way Gloria listens, not the way Opal speaks."
    ]
  },
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "Which detail best shows the visit matters to Gloria as well as to Opal?",
    options: [
      "Gloria tells Opal she can come back to the garden.",
      "The plant does not look much like a tree.",
      "Opal says her father is like a turtle.",
      "Opal talks about her job with Otis."
    ],
    correct: 0,
    feedback: [
      "The invitation gives them a chance to see each other again.",
      "That describes the plant, not Gloria’s welcome.",
      "That detail tells what Opal thinks about her father.",
      "That tells something about Opal’s life, not how Gloria feels about another visit."
    ]
  },
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "Whom does Opal talk to about her new friends at bedtime?",
    options: [
      "Miss Franny",
      "Her father, the preacher",
      "Gloria",
      "Sweetie Pie"
    ],
    correct: 1,
    feedback: [
      "Opal talks about Miss Franny, but her father is with her at bedtime.",
      "The preacher is there to tuck Opal in and hear about her day.",
      "Opal talks to Gloria earlier, in the garden.",
      "Sweetie Pie is one of the people Opal mentions to Gloria earlier."
    ]
  },
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "What makes the preacher laugh at the end of the chapter?",
    options: [
      "Opal tells him a joke about a tree.",
      "Gloria makes a funny face.",
      "Winn-Dixie looks as if he is laughing.",
      "The Dewberry boys tell him a story."
    ],
    correct: 2,
    feedback: [
      "The dog’s expression is what makes him laugh in the bedtime scene.",
      "Gloria is in the garden earlier, not at Opal’s bedtime.",
      "After the preacher kisses him, the dog opens his mouth in a way that looks like laughter.",
      "The boys are people Opal talks about earlier. They are not in the room."
    ]
  },
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "Which event happens before Opal plants the little tree?",
    options: [
      "The preacher tucks Opal in.",
      "Opal asks to come back and see the tree.",
      "The preacher laughs at Winn-Dixie.",
      "Opal tells Gloria about Mama."
    ],
    correct: 3,
    feedback: [
      "Bedtime comes after the visit to Gloria’s garden.",
      "She asks about returning after they have planted it.",
      "That happens at home after the planting.",
      "Her story gives Gloria the idea to see whether Opal might be good with plants."
    ]
  },
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "Which event happens last in Chapter 10?",
    options: [
      "The preacher laughs back at Winn-Dixie.",
      "Opal sits with Gloria and tells her about her life.",
      "Opal puts dirt around the tree.",
      "Gloria picks a little tree."
    ],
    correct: 0,
    feedback: [
      "This happens after Opal’s garden visit, when her father tucks her in.",
      "The conversation starts the garden visit.",
      "The planting comes before Opal goes home.",
      "Gloria picks it before Opal digs a hole."
    ]
  },
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "What connection does Opal make between the tree and her mother?",
    options: [
      "Mama has already told Opal what kind of tree it is.",
      "It shows exactly where Mama lives.",
      "Caring for the tree gives her a chance to try something Mama could do well.",
      "Mama gave the tree to Gloria."
    ],
    correct: 2,
    feedback: [
      "Gloria and Opal are waiting to see what kind it is.",
      "The tree is in Gloria’s garden. It gives no news about Mama’s home.",
      "Gloria wonders whether Opal shares Mama’s way with plants.",
      "Gloria chooses the little tree herself."
    ]
  },
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "Which sentence best describes how Opal and Gloria work together?",
    options: [
      "Opal asks Gloria to plant the tree alone.",
      "They wait for the preacher to plant it.",
      "They each plant a tree in a different yard.",
      "Gloria suggests the idea and Opal helps do the work."
    ],
    correct: 3,
    feedback: [
      "Opal does the digging herself.",
      "They get the tree in the ground during the visit.",
      "They plant one small tree together in Gloria’s garden.",
      "Gloria chooses the plant while Opal digs and pats down the dirt."
    ]
  },
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "Why does Opal talk about the Dewberry boys while she is with Gloria?",
    options: [
      "She is telling Gloria about the people she has met and how the boys treat her.",
      "She wants Gloria to hire them at the pet shop.",
      "She needs the boys to dig the planting hole.",
      "She wants the boys to tell the preacher a joke."
    ],
    correct: 0,
    feedback: [
      "Opal shares good and hard parts of her new life.",
      "Their teasing comes up as part of Opal’s story. Otis works at the shop.",
      "Opal does the digging with Gloria there.",
      "The boys come up because Opal is upset by what they say."
    ]
  },
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "What feeling fits Opal when she asks to visit again tomorrow?",
    options: [
      "Anger that Gloria chose the wrong tree",
      "Fear that Gloria will ask her to leave town",
      "Eagerness to spend more time with Gloria",
      "Embarrassment about going to bed that night"
    ],
    correct: 2,
    feedback: [
      "Opal is curious about the plant and wants to return.",
      "Gloria makes her feel welcome in the garden.",
      "Opal makes it clear she wants to see her new friend as well as the tree.",
      "The question is about coming back to the garden, not bedtime."
    ]
  },
  {
    part: 10,
    partName: "Chapter 10: Opal and Gloria plant a tree",
    q: "Which sentence best sums up Chapter 10?",
    options: [
      "Opal opens up to Gloria, and they begin to grow a friendship as they plant a tree.",
      "Opal goes to the pet shop and has to catch the animals.",
      "Gloria shows Opal why she hung up empty bottles.",
      "Opal and her father make a plan for loud storms."
    ],
    correct: 0,
    feedback: [
      "Gloria listens and welcomes Opal back, while the tree gives them something to share.",
      "That is a different scene. This chapter centers on her visit to Gloria.",
      "The tree here is the small one they plant together.",
      "Their bedtime scene follows the garden visit, but they make no storm plan here."
    ]
  },

  // Chapter 11
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "What wakes Opal during the night?",
    options: [
      "Otis knocking at the front door",
      "A phone ringing beside the bed",
      "Winn-Dixie making noise at her bedroom door",
      "The preacher calling her to breakfast"
    ],
    correct: 2,
    feedback: [
      "The noise comes from Winn-Dixie at her bedroom door.",
      "The upset dog is what wakes Opal.",
      "She wakes when he whines and bumps his head against the door.",
      "It is still the middle of the night, and the preacher is in his room."
    ]
  },
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "What does Opal see when she gets up and looks at Winn-Dixie?",
    options: [
      "He is trembling.",
      "He is wagging his tail and waiting for a walk.",
      "He is sleeping peacefully against the door.",
      "He is calmly chewing a toy."
    ],
    correct: 0,
    feedback: [
      "His body shakes because he is frightened.",
      "His shaking and whining show he is scared.",
      "He is awake and banging against the door.",
      "He is too upset to settle and play."
    ]
  },
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "What does Opal think Winn-Dixie wants when he keeps pushing against her door?",
    options: [
      "She thinks he wants his dinner.",
      "She thinks he wants out of her room.",
      "She thinks he wants her to play music.",
      "She thinks he wants to go back to sleep beside her."
    ],
    correct: 1,
    feedback: [
      "She tries opening the door rather than going to get food.",
      "She opens her bedroom door because she thinks he wants to get past it.",
      "Opal does not connect his behavior to any need for music.",
      "His actions make her think he wants the door opened."
    ]
  },
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "Where does Winn-Dixie run first after Opal opens her bedroom door?",
    options: [
      "Out the front door",
      "Into Gloria’s garden",
      "Into the preacher’s room",
      "Under the couch"
    ],
    correct: 2,
    feedback: [
      "Opal opened an inside door. Winn-Dixie stays in the house.",
      "The storm scene takes place inside Opal’s home.",
      "He shoots past Opal and runs into her father’s room.",
      "He runs to the preacher’s room before the family settles near the couch."
    ]
  },
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "What does Opal hear after Winn-Dixie goes into the preacher’s room?",
    options: [
      "The front door closing behind the dog",
      "Winn-Dixie falling quietly asleep",
      "The preacher playing guitar",
      "Winn-Dixie jumping onto the bed"
    ],
    correct: 3,
    feedback: [
      "Winn-Dixie has raced into another bedroom.",
      "He rushes out of the room soon after leaping up.",
      "The preacher is trying to find out what is going on.",
      "He gets onto the bed before racing back out again."
    ]
  },
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "Why does the preacher come out of his bedroom looking confused?",
    options: [
      "He cannot find Opal anywhere.",
      "Winn-Dixie has rushed into the room and disturbed him.",
      "He hears animals escaping from their cages.",
      "He thought it was already time to go to church."
    ],
    correct: 1,
    feedback: [
      "Opal is there with Winn-Dixie as the preacher comes out.",
      "The dog’s sudden visit in the middle of the night leaves him wondering what happened.",
      "The noise in the house comes from the storm and their dog.",
      "He asks about the strange noise and activity in the house."
    ]
  },
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "What happens when Winn-Dixie races toward the preacher after a roll of thunder?",
    options: [
      "Winn-Dixie stops to eat.",
      "The preacher opens the front door for him.",
      "The preacher immediately picks him up.",
      "The dog and the preacher collide and fall."
    ],
    correct: 3,
    feedback: [
      "The sound makes him run, not pause for food.",
      "The preacher is knocked to the floor inside the house.",
      "The rush knocks both of them down.",
      "The frightened dog is moving so fast that he runs right into Opal’s father."
    ]
  },
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "When another crack of thunder sounds, what does Winn-Dixie do?",
    options: [
      "He leaps up and runs again.",
      "He barks once and then goes out with the preacher.",
      "He stops moving for the rest of the night.",
      "He puts his paws over his ears and stays in one place."
    ],
    correct: 0,
    feedback: [
      "Each loud crack makes him panic while the storm is going on.",
      "He is running around the house. The preacher wants him to stay safe inside.",
      "The fresh thunder sends him running again.",
      "The story shows him trying to run from the noise."
    ]
  },
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "How does Opal help the preacher after he falls?",
    options: [
      "She asks him to crawl under the bed.",
      "She leaves him on the floor and goes back to bed.",
      "She helps him get back up.",
      "She goes to wake Gloria to help him."
    ],
    correct: 2,
    feedback: [
      "She helps him up so they can sit together.",
      "She stays with him instead of leaving.",
      "She gets him to his feet before Winn-Dixie can run into him again.",
      "Opal and her father handle it at home."
    ]
  },
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "Where do Opal and her father sit while they watch Winn-Dixie?",
    options: [
      "On the couch",
      "At the kitchen table",
      "On the porch",
      "On the preacher’s bed"
    ],
    correct: 0,
    feedback: [
      "They sit together and wait for the dog to settle.",
      "The place they wait is the couch.",
      "They stay inside while the storm passes.",
      "Winn-Dixie jumps onto a bed earlier. The two people wait on the couch."
    ]
  },
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "What does the preacher expect once the storm has passed?",
    options: [
      "Winn-Dixie will always act as scared as he does tonight.",
      "Winn-Dixie will need to move to another home.",
      "Winn-Dixie will act like himself again.",
      "Winn-Dixie will forget who Opal is."
    ],
    correct: 2,
    feedback: [
      "The preacher expects the behavior to end with the storm.",
      "The preacher talks about keeping him safe with them during storms.",
      "The preacher sees the wild running as a response to the storm.",
      "The storm scares him, but the preacher does not think it will change whom he knows."
    ]
  },
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "What does Winn-Dixie finally do when he is calm enough?",
    options: [
      "He runs out into the rain.",
      "He races into the preacher’s room again.",
      "He refuses to come near Opal and the preacher.",
      "He crawls onto the couch."
    ],
    correct: 3,
    feedback: [
      "The point of the preacher’s plan is to keep him from running outside.",
      "He ran there earlier. After he calms down, he comes to the couch.",
      "Joining them on the couch shows he wants to be near them again.",
      "He joins Opal and her father after the wild running dies down."
    ]
  },
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "What does the preacher say about summer weather in Florida?",
    options: [
      "Storms usually happen only in winter.",
      "There are many thunderstorms.",
      "Florida weather is too dry for rain.",
      "The thunderstorm will be the only one they see."
    ],
    correct: 1,
    feedback: [
      "He is concerned about the storms that come in summer.",
      "That is why they need a plan to watch Winn-Dixie more than once.",
      "The chapter takes place during a storm and the preacher expects others.",
      "He expects more storms during the summer."
    ]
  },
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "Which clue best shows Winn-Dixie is frightened before Opal understands why?",
    options: [
      "He crawls quietly onto the couch.",
      "He stays quietly on the preacher’s bed.",
      "He sits still and listens to Opal.",
      "He shakes and whines at the door."
    ],
    correct: 3,
    feedback: [
      "This happens after he starts to calm down.",
      "He jumps up there but quickly rushes out again.",
      "At first he is crying and restless.",
      "Both are signs that he is upset, even before Opal connects it to thunder."
    ]
  },
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "How does Opal’s attitude toward her father change during the storm?",
    options: [
      "She feels grateful that he understands and protects Winn-Dixie.",
      "She is angry that he sends Winn-Dixie away.",
      "She decides that he is afraid of Winn-Dixie.",
      "She thinks he would rather leave her to handle it."
    ],
    correct: 0,
    feedback: [
      "His patience with the frightened dog makes Opal feel closer to him.",
      "He wants to keep the dog safe with them.",
      "He treats the dog’s behavior as fear of the storm.",
      "He stays with her on the couch."
    ]
  },
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "Which event makes it easiest to connect the dog’s running with the storm?",
    options: [
      "Opal notices that it is nighttime.",
      "The preacher comes out of his bedroom.",
      "Opal and her father sit together.",
      "Thunder sounds, and Winn-Dixie starts racing again."
    ],
    correct: 3,
    feedback: [
      "The hour alone does not explain what is making him run.",
      "The preacher’s entrance is not what repeats each time the dog panics.",
      "Their sitting shows how they respond to the fear, not what causes it.",
      "The timing shows that the loud sound sets him off."
    ]
  },
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "What does the word trembling mean when Opal sees Winn-Dixie?",
    options: [
      "Skipping",
      "Shaking",
      "Snoring",
      "Stretching"
    ],
    correct: 1,
    feedback: [
      "He rushes about later, but trembling describes the small movements of his body.",
      "Winn-Dixie’s body moves in small shakes because he is scared.",
      "He is awake and making upset sounds.",
      "He shakes from fear rather than reaching out his legs."
    ]
  },
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "Which action happens before the preacher explains the dog’s fear?",
    options: [
      "The preacher makes a plan for future storms.",
      "Winn-Dixie runs into the preacher and knocks him down.",
      "Winn-Dixie calms down and comes to the couch.",
      "Opal and the preacher sit on the couch watching him."
    ],
    correct: 1,
    feedback: [
      "They discuss future storms after seeing what this one does to the dog.",
      "The preacher talks about the fear while they are on the floor.",
      "That happens after the preacher explains the fear.",
      "They sit on the couch after the fall and explanation."
    ]
  },
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "What makes this storm scene different from an ordinary night at home?",
    options: [
      "Opal goes outside to watch the storm.",
      "Winn-Dixie sleeps more soundly than usual.",
      "Opal and the preacher have to deal with Winn-Dixie’s panic.",
      "The preacher tells a bedtime story to help Opal sleep."
    ],
    correct: 2,
    feedback: [
      "She stays inside with her father and the dog.",
      "He is restless for most of the storm.",
      "The dog’s fear wakes them and turns the night into a problem they handle together.",
      "He explains the dog’s fear instead of telling a bedtime story."
    ]
  },
  {
    part: 11,
    partName: "Chapter 11: Winn-Dixie and the thunderstorm",
    q: "Which idea does the preacher’s response teach?",
    options: [
      "An animal that is scared needs patience and protection.",
      "A pet should be punished for every loud noise it makes.",
      "A pet’s fear is always a sign of bad behavior.",
      "The best way to stop fear is to make the noise louder."
    ],
    correct: 0,
    feedback: [
      "He sees that the dog cannot help being frightened and plans to keep him safe.",
      "The preacher is patient even though the dog knocks him down.",
      "The preacher explains that the behavior comes from fear.",
      "The dog gets calmer after the storm’s noise passes."
    ]
  },

  // Chapter 12
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "How can Opal tell she has arrived before the shop opens?",
    options: [
      "Customers are paying for pets.",
      "The closed sign is still up.",
      "Otis says he is closing for the night.",
      "Her father tells her the shop is closed forever."
    ],
    correct: 1,
    feedback: [
      "Opal comes before the shop is open to customers.",
      "The sign is there when she arrives for her first day of work.",
      "Opal comes early in the day, rather than near closing time.",
      "The sign only tells her that the store has not opened yet that morning."
    ]
  },
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "What is making the music Opal hears when she goes inside?",
    options: [
      "Gertrude singing on a shelf",
      "Winn-Dixie barking to keep time",
      "Otis’s guitar",
      "A radio Opal turned on"
    ],
    correct: 2,
    feedback: [
      "Gertrude is the bird, but Otis is making the music.",
      "The dog becomes quiet as he listens to Otis.",
      "Otis plays the guitar for the animals while tapping his boots.",
      "The music is already playing when she arrives, and she sees Otis playing it."
    ]
  },
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "How does Winn-Dixie respond when he first hears Otis play?",
    options: [
      "He grows calm and lies down with the other animals.",
      "He runs out of the store in fear.",
      "He immediately tries to chase the animals.",
      "He brings a broom to Opal."
    ],
    correct: 0,
    feedback: [
      "The music soothes Winn-Dixie just as it soothes the animals around him.",
      "He stays inside and listens with the other animals.",
      "He lies down while the guitar is playing. The bustle comes later.",
      "Opal sweeps later. The dog listens to the guitar first."
    ]
  },
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "Where does Gertrude perch while Otis plays?",
    options: [
      "On the closed sign",
      "On Opal’s broom",
      "On the strings of Otis’s guitar",
      "On Winn-Dixie’s head"
    ],
    correct: 3,
    feedback: [
      "The sign is in the window, while Gertrude is with the animals around Otis.",
      "Opal starts sweeping later, after the animals are back in their cages.",
      "Otis is using the guitar. Gertrude lands on the dog.",
      "The dog is calm enough for the bird to sit there."
    ]
  },
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "What does it mean that the animals sit like statues?",
    options: [
      "They turn into stone.",
      "They stand on high shelves like decorations.",
      "They make loud sounds together.",
      "They hold very still."
    ],
    correct: 3,
    feedback: [
      "The chapter is comparing their stillness to statues.",
      "The animals are out of their cages listening to the music.",
      "The shop is calm until Otis stops playing.",
      "The image of statues shows that even the loose animals are barely moving."
    ]
  },
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "When does Otis first stop playing?",
    options: [
      "When Opal finishes sweeping.",
      "When he notices Opal.",
      "When all the animals go back to their cages.",
      "When Winn-Dixie first lies down."
    ],
    correct: 1,
    feedback: [
      "She does the sweeping after the commotion is over.",
      "The room changes from quiet to noisy after he pauses at her arrival.",
      "They are still loose at the first pause. Getting them back comes later.",
      "The dog lies down while the music is still playing."
    ]
  },
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "What sound does Winn-Dixie make when the animals start rushing around?",
    options: [
      "He barks.",
      "He taps his boots.",
      "He stays completely quiet.",
      "He hums the tune."
    ],
    correct: 0,
    feedback: [
      "His barking adds to the noise after the guitar stops.",
      "Otis taps his boots while playing. Winn-Dixie is a dog.",
      "He is quiet at first, then barks when the animals scatter.",
      "The dog starts barking as the room grows noisy."
    ]
  },
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "What happens to Gertrude during the noisy rush?",
    options: [
      "She sweeps the floor with Opal.",
      "She stays as quiet as before.",
      "She shrieks.",
      "She plays a tune to calm everyone."
    ],
    correct: 2,
    feedback: [
      "The sweeping comes later. Gertrude contributes noise during the rush.",
      "She joins the commotion by making a loud sound.",
      "Her shrieking is part of the sudden noise when the music stops.",
      "Otis’s guitar, rather than Gertrude’s voice, restores the calm."
    ]
  },
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "What does Opal try before asking Otis to play again?",
    options: [
      "She turns off the lights and leaves.",
      "She quietly finishes all her sweeping.",
      "She helps try to catch the animals.",
      "She gives all the animals away."
    ],
    correct: 2,
    feedback: [
      "She stays and works with Otis to settle the store.",
      "She helps with the animals before starting that chore.",
      "Opal and Otis rush around before Opal thinks of using the music.",
      "The goal is to return them to their cages."
    ]
  },
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "What does Opal learn by seeing what happens when the music stops?",
    options: [
      "A broom makes the animals run.",
      "The animals can only hear when a cage is closed.",
      "Animals stay quiet whenever a person enters the store.",
      "The music was helping keep the animals still."
    ],
    correct: 3,
    feedback: [
      "Opal has not started sweeping when the animals scatter.",
      "They were listening to the guitar while outside their cages.",
      "They become noisy after Otis notices Opal and stops playing.",
      "Once the sound is gone, the animals scatter, so Opal asks Otis to start again."
    ]
  },
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "Who puts the animals back while the guitar is playing the second time?",
    options: [
      "The preacher",
      "Otis alone",
      "Opal",
      "Sweetie Pie"
    ],
    correct: 2,
    feedback: [
      "The preacher is not there. Opal helps with the animals.",
      "Otis’s job at that moment is to keep playing the guitar.",
      "Otis plays so Opal can do the work of returning the animals to their cages.",
      "She is not part of this first-day scramble at the shop."
    ]
  },
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "What clue tells Opal the animals did not escape on their own?",
    options: [
      "Opal sees all the cages are broken.",
      "Otis tells her he lets them out.",
      "Gertrude sits on the dog.",
      "The closed sign is in the window."
    ],
    correct: 1,
    feedback: [
      "Otis says he takes the animals out. The story does not blame broken cages.",
      "He explains that he opens the cages and plays for the animals on purpose.",
      "That shows the dog is calm, not who opened the cages.",
      "It tells her the shop is closed to customers, not how the animals got loose."
    ]
  },
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "Which action shows Otis understands how the animals might feel?",
    options: [
      "He gives them time outside their cages.",
      "He asks Opal to leave the pets alone for the whole day.",
      "He leaves the store when the animals get noisy.",
      "He keeps every cage closed whenever he plays."
    ],
    correct: 0,
    feedback: [
      "His own experience of being locked up helps him think about the animals.",
      "Opal helps put the animals back while he plays.",
      "He stays and plays again to help settle them.",
      "He gives them time out of the cages while they hear the music."
    ]
  },
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "Which job does Otis get Opal started on after the animals are back in their cages?",
    options: [
      "Sweeping the floor",
      "Reading to customers",
      "Playing guitar for the animals",
      "Feeding Winn-Dixie dinner"
    ],
    correct: 0,
    feedback: [
      "Sweeping is part of Opal’s work at the store.",
      "The job Otis starts her on that morning is cleaning.",
      "Otis is the guitar player. Opal handles the broom.",
      "It is early in the day, and the task is sweeping the shop."
    ]
  },
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "Who follows Opal while she sweeps?",
    options: [
      "Miss Franny",
      "Gloria",
      "The preacher",
      "Winn-Dixie"
    ],
    correct: 3,
    feedback: [
      "Miss Franny is at the library in Opal’s daily routine, not sweeping with her.",
      "Gloria is a friend Opal visits elsewhere.",
      "The preacher is someone Opal thinks about after leaving the shop.",
      "The dog trails Opal, and Gertrude in turn trails the dog."
    ]
  },
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "How does Otis respond when Opal finishes her work?",
    options: [
      "He blames her for putting the pets away.",
      "He says she should have stayed home.",
      "He asks her to clean the library too.",
      "He thanks her."
    ],
    correct: 3,
    feedback: [
      "Her help gets the animals back into their cages and the floor swept.",
      "He thanks her for what she has done.",
      "Her work for him is at the pet shop.",
      "Otis shows he appreciates her help at the store."
    ]
  },
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "What does Opal worry about after she leaves the shop?",
    options: [
      "Whether the guitar has enough strings",
      "What her father would think of her working for someone who has been in jail",
      "Whether Gloria will remember their tree",
      "Whether the library will open that day"
    ],
    correct: 1,
    feedback: [
      "The music worked. Her worry is about Otis’s past and her father’s reaction.",
      "She wonders how the preacher would feel about what Otis told her.",
      "The news that troubles her is about Otis.",
      "She thinks about what she has learned at work."
    ]
  },
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "Which detail gives Opal a reason to see Otis as kind?",
    options: [
      "He sends the animals away when they are noisy.",
      "He makes Opal catch the animals without his help.",
      "He plays music because he thinks the animals enjoy it.",
      "He speaks loudly so the animals have to listen."
    ],
    correct: 2,
    feedback: [
      "He plays again so Opal can get them back into their cages.",
      "His playing helps her return them to their cages.",
      "He spends time making the animals happy even before the shop opens.",
      "The animals settle because he plays music, not because he shouts."
    ]
  },
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "Which event comes between the animals scattering and Opal sweeping?",
    options: [
      "Opal returns the animals to their cages as Otis plays again.",
      "Opal hears music for the first time that morning.",
      "Opal leaves the shop after Otis thanks her.",
      "Winn-Dixie first lies down to listen."
    ],
    correct: 0,
    feedback: [
      "They settle the animals before she starts her cleaning job.",
      "She hears the music before Otis stops and the animals scatter.",
      "She leaves after her work is finished.",
      "That happens while Otis plays the first time."
    ]
  },
  {
    part: 12,
    partName: "Chapter 12: Otis plays for the animals",
    q: "Which sentence best describes the main events of Chapter 12?",
    options: [
      "Winn-Dixie refuses to stay in the shop.",
      "Otis’s music steadies the animals, and Opal learns something surprising about him.",
      "Opal teaches Otis to play guitar for customers.",
      "Opal must choose between the library and the pet shop."
    ],
    correct: 1,
    feedback: [
      "The dog comes in, listens, and follows Opal while she sweeps.",
      "Opal sees the music calm the shop and hears Otis say he has been in jail.",
      "Otis already knows how to play, and the shop is closed to customers at first.",
      "This scene follows her first workday at the pet shop."
    ]
  },

  // Chapter 13
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "Why do Opal and Winn-Dixie get up early each day?",
    options: [
      "To keep the Dewberry boys from getting to class late.",
      "To hear Otis play before Opal starts work.",
      "To water Gloria’s tree before sunrise.",
      "To be the first to visit Miss Franny."
    ],
    correct: 1,
    feedback: [
      "The morning plan is to hear Otis, not to get the boys to school.",
      "The music at Gertrude’s Pets becomes part of their morning routine.",
      "They go to Gloria’s later in the day.",
      "They visit the library after Opal’s work."
    ]
  },
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "Who sometimes joins Opal and Winn-Dixie at the morning music?",
    options: [
      "The preacher",
      "Sweetie Pie",
      "Gloria",
      "Miss Franny"
    ],
    correct: 1,
    feedback: [
      "The chapter follows Opal and the dog at the pet shop.",
      "She comes to listen and sits with Winn-Dixie.",
      "Opal visits Gloria after work and the library.",
      "Opal usually sees Miss Franny at the library later."
    ]
  },
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "What does Sweetie Pie do with Winn-Dixie while the music plays?",
    options: [
      "She makes him stay in a cage.",
      "She sends him outside to wait.",
      "She sits rocking him.",
      "She tugs him away from Opal to go home."
    ],
    correct: 2,
    feedback: [
      "Winn-Dixie sits with her while the music plays.",
      "The two stay inside to hear Otis.",
      "She enjoys being close to the dog as they listen.",
      "She spends time with him in the shop, then goes home later."
    ]
  },
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "What does Sweetie Pie often do after Otis’s music ends?",
    options: [
      "She keeps Otis’s record of work hours.",
      "She looks at the pets she might want.",
      "She begins Opal’s sweeping job.",
      "She goes straight to hear Miss Franny tell a story."
    ],
    correct: 1,
    feedback: [
      "Otis keeps track of Opal’s time.",
      "She tries to choose a pet once the music is over.",
      "Opal sweeps and puts shelves in order after the music.",
      "The library visit is part of Opal’s routine."
    ]
  },
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "Why does Sweetie Pie head home without choosing a pet?",
    options: [
      "She thinks all pets dislike music.",
      "She is afraid of Winn-Dixie.",
      "She still wants a dog like Winn-Dixie.",
      "She wants to work in the shop instead."
    ],
    correct: 2,
    feedback: [
      "She has seen the animals become calm while Otis plays.",
      "She likes him enough to rock him while they listen to the music.",
      "None of the other choices gives her what she is looking for.",
      "She looks at pets because she is trying to choose one."
    ]
  },
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "Besides sweeping, what work does Opal do in the shop?",
    options: [
      "She tells stories to all the customers.",
      "She puts shelves in order.",
      "She picks a pet for Sweetie Pie to take home.",
      "She keeps the time record for Otis."
    ],
    correct: 1,
    feedback: [
      "Hearing stories at the library comes after work.",
      "Cleaning and arranging shelves are both part of her usual work.",
      "Sweetie Pie tries to make her own choice.",
      "Otis records the time Opal works."
    ]
  },
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "How does Otis keep track of Opal’s work?",
    options: [
      "He records how much time she works.",
      "He counts how often Winn-Dixie barks.",
      "He counts the number of stories she tells.",
      "He asks the Dewberry boys to watch her."
    ],
    correct: 0,
    feedback: [
      "The chapter says Otis writes down her time as she does her chores.",
      "The dog’s barking is not how Otis measures Opal’s work.",
      "Her stories are separate from the chores Otis measures.",
      "The boys meet her elsewhere. Otis keeps the record himself."
    ]
  },
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "Which sequence matches Opal’s usual day in this chapter?",
    options: [
      "Library, then Gloria’s, then pet shop",
      "Gloria’s, then pet shop, then library",
      "Pet shop, then Gloria’s, then library",
      "Pet shop, then library, then Gloria’s"
    ],
    correct: 3,
    feedback: [
      "She goes to the library after finishing her work, not before it.",
      "Opal starts her morning at the shop. Gloria’s comes later.",
      "The library stop is between the shop and Gloria’s.",
      "She works after the music, visits Miss Franny, and then goes to see Gloria."
    ]
  },
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "What is the best meaning of routine in this chapter?",
    options: [
      "A group of things Opal does over and over",
      "A special trip she takes only once",
      "A song Otis plays without stopping",
      "A rule that she must never see Gloria"
    ],
    correct: 0,
    feedback: [
      "Music, work, the library, and visits to Gloria form a regular pattern.",
      "These are examples of things Opal does on many days.",
      "The music is just one part of a longer pattern in Opal’s day.",
      "Visiting Gloria is one of the things she usually does."
    ]
  },
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "Who sometimes follows Opal on the way to Gloria’s?",
    options: [
      "Dunlap and Stevie Dewberry",
      "The preacher and Sweetie Pie",
      "Gloria and Otis",
      "Otis and Miss Franny"
    ],
    correct: 0,
    feedback: [
      "They call after Opal and upset her while she is on her way to the garden.",
      "The people calling after her are the Dewberry boys.",
      "Gloria is the person Opal is on her way to see.",
      "Opal visits those two at the pet shop and library."
    ]
  },
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "What do the Dewberry boys call Gloria when they tease Opal?",
    options: [
      "A guitar player",
      "A witch",
      "An old friend of their mother’s",
      "A librarian"
    ],
    correct: 1,
    feedback: [
      "Otis is the guitar player. The boys are teasing Opal about Gloria.",
      "Opal gets angry because what they say does not match the Gloria she knows.",
      "That is not the claim that makes Opal angry.",
      "Miss Franny is the librarian. The boys call Gloria a witch."
    ]
  },
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "How does Opal feel when the boys keep saying unkind things about Gloria?",
    options: [
      "Proud of the boys",
      "Amused",
      "Bored with Gloria",
      "Angry"
    ],
    correct: 3,
    feedback: [
      "She thinks their remarks are mean.",
      "The remarks upset Opal instead of making her laugh.",
      "She still wants to see Gloria. The teasing is what bothers her.",
      "Opal is upset because she cares about Gloria and disagrees with the boys."
    ]
  },
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "What does Stevie say his mother thinks Opal should do?",
    options: [
      "Ask Miss Franny to come to Gloria’s.",
      "Take Sweetie Pie home from the pet shop.",
      "Spend time playing with other children.",
      "Stop working and take guitar lessons."
    ],
    correct: 2,
    feedback: [
      "Stevie wants Opal to play with children, according to what he says.",
      "Sweetie Pie’s visit to the shop is a separate part of the chapter.",
      "He repeats what he says his mother thinks about Opal’s visits with older friends.",
      "His remark is about whom Opal spends time with."
    ]
  },
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "Why does Opal say Stevie’s mother cannot tell her what to do?",
    options: [
      "Gloria has asked Opal to leave the garden.",
      "The preacher told Stevie to follow her.",
      "His mother asked Opal to play the guitar.",
      "Stevie’s mother is not Opal’s mother."
    ],
    correct: 3,
    feedback: [
      "Gloria still welcomes Opal. The argument comes while she is on her way there.",
      "The chapter does not give the preacher a part in the boys’ teasing.",
      "Stevie talks about playing with other children, not playing an instrument.",
      "Opal pushes back when Stevie speaks as if his mother’s view should control her choices."
    ]
  },
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "What does Stevie threaten to do when Opal talks back?",
    options: [
      "Take Winn-Dixie to the library.",
      "Make her plant a tree by herself.",
      "Keep her from going into the pet shop.",
      "Tell on her so the preacher will shame her at church."
    ],
    correct: 3,
    feedback: [
      "Winn-Dixie being taken away is not what Stevie threatens here.",
      "The boys argue about her choices and friends, not about gardening jobs.",
      "He threatens to tell rather than lock her out of the shop.",
      "Stevie says he will tell and tries to make Opal worry about the result."
    ]
  },
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "What does Gloria offer Opal when she gets to the garden tired from the teasing?",
    options: [
      "A cage for the dog and a guitar",
      "A cup of milk and a cookie",
      "A book and a list of chores",
      "A peanut butter sandwich and coffee"
    ],
    correct: 3,
    feedback: [
      "Those things belong with the pet shop scene, not Gloria’s welcome.",
      "The chapter names a sandwich and coffee.",
      "Gloria offers food and drink and later asks to hear stories.",
      "Those are small comforts after Opal’s tiring trip to the garden."
    ]
  },
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "What reason does Gloria give for why the boys bother Opal?",
    options: [
      "They may be trying to make friends.",
      "She says she asked them to bother Opal.",
      "She thinks they want to buy Gloria’s house.",
      "She thinks Otis sent them to deliver a message."
    ],
    correct: 0,
    feedback: [
      "Gloria looks for a kinder reason for their behavior than Opal does.",
      "Gloria offers her view of the boys. She has not sent them to tease Opal.",
      "Gloria guesses that the boys want to be friends.",
      "Their remarks come from the boys and are not a message from Otis."
    ]
  },
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "How does Opal respond to Gloria’s idea about being friends with the boys?",
    options: [
      "She asks Gloria to stop inviting her over.",
      "She goes back at once to ask them to play.",
      "She says she still does not want to be their friend.",
      "She says the boys have never been unkind."
    ],
    correct: 2,
    feedback: [
      "Opal still likes spending time with Gloria.",
      "She stays with Gloria and still disagrees about the boys.",
      "Opal is upset about their teasing and does not accept Gloria’s idea right away.",
      "Their words about Gloria are just what made her upset."
    ]
  },
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "What does Gloria ask when she and Opal finish talking about the boys?",
    options: [
      "Whether Otis will pay Opal more for her work.",
      "Whether the shop will be closed tomorrow.",
      "Whether Opal has any stories to share.",
      "Whether Miss Franny will stop telling stories."
    ],
    correct: 2,
    feedback: [
      "They are spending time in the garden, not planning changes to Opal’s job.",
      "The shop schedule is not the subject Gloria brings up.",
      "Gloria moves the conversation toward something they enjoy doing together.",
      "Gloria asks for stories from Opal herself."
    ]
  },
  {
    part: 13,
    partName: "Chapter 13: Opal’s summer routine",
    q: "Which idea brings together what Opal notices about Otis and what Gloria says about the boys?",
    options: [
      "There may be more to a person than the first thing you hear about them.",
      "People’s past choices tell you everything about them.",
      "Everyone enjoys teasing others.",
      "Friends all have to be the same age."
    ],
    correct: 0,
    feedback: [
      "Opal sees a different side of Otis at work, and Gloria invites her to consider another side of the boys.",
      "What Opal sees at work makes her question that idea.",
      "The teasing hurts Opal. Gloria is guessing at the boys’ purpose, not praising their words.",
      "Opal’s friendships include people of different ages."
    ]
  },

  // Chapter 14
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "What might Opal retell when she visits Gloria?",
    options: [
      "A story Gloria just read to the pet shop animals",
      "The news from a newspaper she and Otis write",
      "A sermon the Dewberry boys wrote for Opal",
      "A story Miss Franny recently told her"
    ],
    correct: 3,
    feedback: [
      "Gloria’s poor eyesight makes reading hard, and Otis plays for the animals.",
      "The chapter names library stories, imitations, and make-believe stories.",
      "The boys’ teasing is part of her day, but this is not one of her stories.",
      "Opal shares some of the stories she hears at the library."
    ]
  },
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "What does Opal sometimes imitate to entertain Gloria?",
    options: [
      "Dunlap giving a speech at church",
      "The preacher planting the little tree",
      "Otis playing music for the animals",
      "Gloria playing music in the library"
    ],
    correct: 2,
    feedback: [
      "The chapter mentions her imitation of Otis, not a speech by Dunlap.",
      "Opal and Gloria planted the tree themselves.",
      "Opal acts out something she sees when she goes to work.",
      "Gloria listens to Opal, and the pet shop musician is Otis."
    ]
  },
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "What does Opal do if she wants to share a story of her own?",
    options: [
      "She stops visiting Gloria until she has a new book.",
      "She asks Otis to write every word for her.",
      "She sometimes makes one up.",
      "She always reads one out of a book."
    ],
    correct: 2,
    feedback: [
      "She can share a made-up story during a visit.",
      "Opal can make up a story herself.",
      "She has several ways to entertain Gloria, including using her imagination.",
      "Her stories can come from her imagination as well as from things she has heard."
    ]
  },
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "How do Opal’s visits help Gloria now that reading is hard for her?",
    options: [
      "Gloria can still enjoy stories by listening to Opal.",
      "They give Gloria work at the library.",
      "They help Gloria avoid hearing any stories.",
      "They make Gloria’s eyesight as sharp as it used to be."
    ],
    correct: 0,
    feedback: [
      "Even if reading words on a page is hard, Gloria can hear the stories Opal tells.",
      "She enjoys the stories during visits in her yard.",
      "Gloria used to love to read and still gets to enjoy stories.",
      "Listening provides a way to enjoy stories, but it does not change her eyesight."
    ]
  },
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "Why does Opal choose to bring up Otis with Gloria?",
    options: [
      "She wants to complain that Otis never plays for the pets.",
      "She wants to ask an adult what to think about his past.",
      "She wants Gloria to teach Otis a song.",
      "She wants Gloria to take over the store."
    ],
    correct: 1,
    feedback: [
      "Opal sees him play for the animals regularly.",
      "Opal worries about what she heard and trusts Gloria enough to ask.",
      "Her question is whether his past makes him someone to fear.",
      "She is asking for advice, not looking for someone to run the shop."
    ]
  },
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "Where does Gloria lead Opal to find the large tree?",
    options: [
      "Into the center of the pet shop.",
      "Across town to the library.",
      "To the back of her yard.",
      "Outside the preacher’s bedroom."
    ],
    correct: 2,
    feedback: [
      "Otis works at the shop, but Gloria’s tree is at home.",
      "The tree is in Gloria’s own yard.",
      "Gloria walks with Opal farther into the yard to show her the tree.",
      "The conversation and the tree are in Gloria’s garden."
    ]
  },
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "What makes the eerie sound near the tree?",
    options: [
      "Gloria rings an alarm bell.",
      "The hanging bottles clank together.",
      "Otis plays a sad guitar song beside it.",
      "Winn-Dixie knocks over a cage."
    ],
    correct: 1,
    feedback: [
      "The chapter describes the bottles making the noise.",
      "When the bottles move, the glass makes the sound Opal notices.",
      "The sound is from the glass bottles, not a guitar.",
      "The scene is in the garden. There are no shop cages there."
    ]
  },
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "Who hung the bottles on the big tree?",
    options: [
      "Gloria",
      "Miss Franny",
      "Opal",
      "The Dewberry boys"
    ],
    correct: 0,
    feedback: [
      "She explains that she put her own bottles there.",
      "Miss Franny shares library stories. This tree is Gloria’s creation.",
      "Opal has only just been shown the tree.",
      "Gloria tells Opal that the bottles belong to her own past."
    ]
  },
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "What does Gloria mean by the ghosts connected to her tree?",
    options: [
      "Animals that got out of the pet shop",
      "Memories of things she did wrong",
      "Characters Opal forgot to include in a story",
      "People living secretly in the tree"
    ],
    correct: 1,
    feedback: [
      "Those animals were loose in the store, far from the bottle tree.",
      "Gloria is describing past mistakes in a way Opal can picture.",
      "The tree is about Gloria’s memories, not a problem with a story.",
      "Gloria talks about what the bottles stand for, not people hiding in the branches."
    ]
  },
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "Why is Opal surprised when Gloria says the bottles stand for her mistakes?",
    options: [
      "Opal knows Gloria as a kind person.",
      "Opal thinks Gloria’s yard has no trees.",
      "Opal has already seen Gloria take down every bottle.",
      "Opal cannot tell whose yard they are in."
    ],
    correct: 0,
    feedback: [
      "She is learning that someone kind now can have done things they regret.",
      "Opal helped plant a small tree there earlier.",
      "Gloria is showing what the bottles mean while they are still hanging.",
      "Gloria has led Opal to the back of her own yard."
    ]
  },
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "What does Gloria tell Opal about the bottles’ contents?",
    options: [
      "She drank what used to be inside them.",
      "They were full of water to help the tree grow.",
      "Opal’s mother filled the bottles that morning.",
      "They were always empty and came from the pet shop."
    ],
    correct: 0,
    feedback: [
      "She explains that they are bottles from her own past.",
      "Gloria talks about the drinks she once had and the mistakes she remembers.",
      "They are Gloria’s old bottles, not ones Mama brought over.",
      "Gloria tells Opal she drank what was in them before hanging them."
    ]
  },
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "What does Gloria say she drinks now that shows she has changed?",
    options: [
      "Whatever Opal’s mother brings to the garden",
      "Nothing at all, including water",
      "Only the drinks that used to fill the bottles",
      "Nothing stronger than coffee"
    ],
    correct: 3,
    feedback: [
      "Opal’s mother is someone they talk about. She is not at the visit.",
      "Gloria uses coffee to show the kinds of drinks she has now.",
      "The bottles represent an earlier time in Gloria’s life.",
      "Gloria tells Opal she no longer drinks the kinds of drinks the old bottles held."
    ]
  },
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "How does Gloria describe the part drinking played in her past mistakes?",
    options: [
      "It caused every mistake she ever made.",
      "It played a part in some mistakes, and some would have happened anyway.",
      "It made all of her choices kinder.",
      "It had no connection at all to her mistakes."
    ],
    correct: 1,
    feedback: [
      "She says she would have made some mistakes without drinking.",
      "Gloria explains that her choices had more than one cause.",
      "Gloria talks about trouble and mistakes she remembers.",
      "Gloria says it did play a part in some of them."
    ]
  },
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "According to Gloria, is the most important thing she learned necessarily the same for everyone?",
    options: [
      "Yes. Everyone must hang bottles to learn it.",
      "No. Gloria thinks no one can learn from mistakes.",
      "No. Different people may learn different important lessons.",
      "Yes. Everyone has to play music for animals."
    ],
    correct: 2,
    feedback: [
      "The bottle tree is Gloria’s way of thinking about her own past.",
      "Gloria is sharing advice she learned from reflecting on her choices.",
      "Gloria tells Opal that what matters most can be different for each person.",
      "The music is an example of Otis’s kindness, not a rule for everyone."
    ]
  },
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "Besides Otis, who does Gloria ask Opal to judge less harshly?",
    options: [
      "Winn-Dixie and Gertrude",
      "Miss Franny and Sweetie Pie",
      "Her father and Miss Franny",
      "Dunlap and Stevie Dewberry"
    ],
    correct: 3,
    feedback: [
      "Gloria is asking Opal to reconsider how she sees people.",
      "Opal enjoys their company. The advice also names the boys who tease her.",
      "Gloria’s extra advice is about the Dewberry boys.",
      "Gloria wants Opal to think more carefully before deciding what the boys are like."
    ]
  },
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "What thought about Mama stays with Opal when she looks at the tree?",
    options: [
      "She wonders if Mama has a bottle tree of her own.",
      "She is sure that Mama helped paint all of Gloria’s bottles.",
      "She remembers Mama reading to Gloria at this tree.",
      "She decides Mama has already come home."
    ],
    correct: 0,
    feedback: [
      "Seeing Gloria’s tree makes Opal wonder how Mama thinks about her past.",
      "Opal wonders about a tree Mama might have. She does not say Mama helped make Gloria’s.",
      "Opal is imagining a connection with Mama, not recalling a visit they had there.",
      "The tree brings up questions about Mama, not news that she has returned."
    ]
  },
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "What does Opal wonder about being a ghost to Mama?",
    options: [
      "Whether she is really invisible to Gloria.",
      "Whether Mama thinks about or misses her the way she thinks about Mama.",
      "Whether Mama can see her through a glass bottle.",
      "Whether the wind will turn her into a ghost."
    ],
    correct: 1,
    feedback: [
      "Gloria is there talking with her. Opal is thinking about her absent mother.",
      "Opal uses the idea of a ghost to think about how someone who is absent can still be in your thoughts.",
      "The question describes how Opal feels about being apart from Mama.",
      "The bottles make a sound in the wind, but Opal’s wondering is about her mother."
    ]
  },
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "How are the tree in Chapter 10 and the tree in Chapter 14 different?",
    options: [
      "The two trees are both full of bottles that Opal put up.",
      "The two trees are both small plants they put in the ground together.",
      "One tree is in the pet shop and one is in the library.",
      "One is a young tree Opal plants. The other is a big tree Gloria uses to remember past mistakes."
    ],
    correct: 3,
    feedback: [
      "Gloria hangs bottles on the big tree. The little tree has none.",
      "Only the little tree is newly planted in these chapters.",
      "Both trees are in Gloria’s garden.",
      "Opal and Gloria wait for the small plant to grow, while the bottle tree has a meaning already."
    ]
  },
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "Which event comes first in Gloria’s lesson about Otis?",
    options: [
      "Gloria and Winn-Dixie walk away from the tree.",
      "Opal wonders whether Mama has a bottle tree.",
      "Opal asks whether she should be afraid of him.",
      "Gloria explains what her bottles mean."
    ],
    correct: 2,
    feedback: [
      "They move away after the conversation has ended.",
      "That thought comes after hearing what the tree means to Gloria.",
      "The question leads Gloria to show the bottle tree and give her advice.",
      "She explains them after Opal brings up Otis."
    ]
  },
  {
    part: 14,
    partName: "Chapter 14: Gloria’s bottle tree",
    q: "Which sentence best explains how the bottle tree helps answer Opal’s question?",
    options: [
      "The tree tells Opal exactly what Otis did before he went to jail.",
      "The tree shows why Opal should listen only to what the boys say.",
      "The tree proves Otis has never done anything wrong.",
      "Gloria uses her own mistakes to show why Otis’s past is only one part of who he is."
    ],
    correct: 3,
    feedback: [
      "Gloria talks about how to think about people. She does not explain the details of Otis’s past.",
      "Gloria urges Opal to look at Otis’s actions for herself.",
      "Gloria’s advice makes room for mistakes and change. It does not erase the past.",
      "Opal sees that Gloria can have mistakes in her past and still act kindly today."
    ]
  },
];
