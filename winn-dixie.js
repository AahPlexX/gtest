// Original practice for Kate DiCamillo’s Because of Winn-Dixie, Chapters 10–14.
const WINN_DIXIE_PARTS = [
  {"id": 10, "title": "Chapter 10: Opal and Gloria plant a tree"},
  {"id": 11, "title": "Chapter 11: Winn-Dixie and the thunderstorm"},
  {"id": 12, "title": "Chapter 12: Otis plays for the animals"},
  {"id": 13, "title": "Chapter 13: Opal’s summer routine"},
  {"id": 14, "title": "Chapter 14: Gloria’s bottle tree"}
];

const WINN_DIXIE_QUESTIONS = [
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
