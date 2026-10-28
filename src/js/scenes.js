export { scenes, scenesPool };

const scenes = {
  devil: {
    name: 'Scene 0',
    title: 'Зустріч з чортом',
    description: 'lorem ipsum dolor sit amet lorem ipsum dolor sit amet.',
    image: 'devil.jpg',
    eventId: 'devil',
    choices: {
      yes: {
        text: 'Accept the deal',
        effects: { coins: -1 },
        next: 'random',
      },
      no: {
        text: 'Decline',
        effects: {},
        next: 'random',
      },
    },
  },

  beggar: {
    name: 'Scene 1',
    title: 'The Beggar',
    description: 'This is the first scene.',
    image: 'beggar.jpg',
    eventId: 'beggar',
    repeatable: true,
    choices: {
      yes: {
        text: 'Give a coin',
        effects: { coins: -1 },
        next: 'random',
      },

      no: {
        text: 'Refuse',
        effects: { coins: +1 },
        next: 'random',
      },
    },
  },

  forest: {
    name: 'Scene 3',
    description: 'Ти бачиш стежку що веде в темний ліс. Чи підеш ти туди?',
    image: 'forest.jpg',
    eventId: 'forest',
    repeatable: true,
    choices: {
      yes: {
        text: 'Give a coin',
        effects: { coins: +1 },
        next: 'mysteriousMeeting',
      },

      no: {
        text: 'Refuse',
        effects: { coins: -1 },
        next: 'random',
      },
    },
  },
  mysteriousMeeting: {
    name: 'Scene 4',
    description:
      'Ти зустрів загадкову постать у темному лісі. Вона пропонує тобі угоду. Чи приймеш ти її?',
    image: 'dog.jpg',
    eventId: 'mysteriousMeeting',
    choices: {
      yes: {
        text: 'Accept the deal',
        effects: { coins: +1 },
        next: 'random',
      },
      no: {
        text: 'Decline',
        effects: { coins: -1 },
        next: 'random',
      },
    },
  },
  blacksmith: {
    name: 'Scene 5',
    title: 'The blacksmith',
    description: 'This is the first scene.',
    image: 'blacksmith.jpg',
    eventId: 'blacksmith',
    repeatable: true,
    choices: {
      yes: {
        text: 'Give a coin',
        effects: { coins: -1 },
        next: 'random',
      },

      no: {
        text: 'Refuse',
        effects: { coins: +1 },
        next: 'random',
      },
    },
  },
};

const scenesPool = ['beggar', 'devil', 'forest', 'blacksmith'];
