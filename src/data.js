import mainLogo from './assets/guess-series-logo.svg'
import gtwLogo from './assets/guess-logo.png'
import gbfLogo from './assets/gbf-logo.png'
import gbaLogo from './assets/gba-logo.png'
import broccoli from './assets/showcase/broccoli.webp'
import donut from './assets/showcase/donut.webp'
import banana from './assets/showcase/banana.webp'
import pasta from './assets/showcase/pasta.webp'
import lion from './assets/showcase/lion.webp'
import whale from './assets/showcase/whale.webp'
import elephant from './assets/showcase/elephant.webp'
import tortoise from './assets/showcase/tortoise.webp'

export const SITE = 'https://www.guessgame.space'
export { mainLogo }
export const play = (id) => `https://play.google.com/store/apps/details?id=com.linusliew.${id}`

export const games = [
  {
    id: 'gtw', slug: 'guess-translate-word', name: 'Guess Translate Word', logo: gtwLogo, theme: 'gtw', category: 'EducationalApplication',
    tagline: 'Hello, 你好, apa khabar.',
    blurb: 'See a word in another language and guess what it means. Pick the right meaning from a few choices and build up the everyday words you will actually use, from greetings to food and family.',
    features: ['Short rounds that fit a coffee break', 'Hints show the language and how to say it', 'Track your streak as you learn'],
    chipsLabel: 'Game modes',
    chips: ['English', '中文', 'Bahasa Melayu', 'हिन्दी', 'اردو', '한국어', '日本語'],
    preview: [],
    metaTitle: 'Guess Translate Word: Free Vocabulary Game for Android',
    metaDesc: 'Learn everyday words in English, Chinese, Malay, Hindi, Urdu, Korean and Japanese. Guess Translate Word is a free Android word game with short rounds. Download on Google Play.',
    heading: 'Learn new words by guessing what they mean',
    long: [
      'Guess Translate Word is a free vocabulary game for Android. A word appears in another language, you pick the meaning from a few choices, and you get instant feedback.',
      'It is built for short sessions. Play one round while you wait for coffee, or keep your streak going across the week. Everyday words come first: greetings, food, family and the phrases you will actually use.',
      'Choose a game mode for the language you want to practise: English, Chinese, Malay, Hindi, Urdu, Korean or Japanese. The app itself is available in 13 languages, so you can play in the language you are most comfortable with.',
    ],
    steps: ['Pick the language you want to practise.', 'Read the word and look at the hint showing the language and how to say it.', 'Choose the correct meaning from the options.', 'Build your streak and come back for the next round.'],
    faq: [
      ['Is Guess Translate Word free?', 'Yes. It is free to download from Google Play.'],
      ['Which languages can I learn?', 'The game modes cover English, Chinese, Malay, Hindi, Urdu, Korean and Japanese.'],
      ['Which languages does the app support?', 'The app is available in 13 languages: English, Chinese, Malay, Hindi, Urdu, Korean, Japanese, Indonesian, Thai, German, French, Spanish and Bengali.'],
      ['Is it available on iPhone?', 'Not at the moment. The Guess series is available for Android on Google Play.'],
    ],
  },
  {
    id: 'gbf', slug: 'guess-better-food', name: 'Guess Better Food', logo: gbfLogo, theme: 'gbf', category: 'GameApplication',
    tagline: 'Broccoli or donut?',
    blurb: 'Two foods appear and you pick the better one: healthier, more delicious or more energy. Learn what is on your plate.',
    features: ['Three modes with hundreds of levels', 'Green is correct, red is wrong', 'Climb the leaderboard and play offline'],
    chipsLabel: 'Game modes',
    chips: ['Healthy', 'Delicious', 'Energy'],
    preview: [{ n: 'Broccoli', i: broccoli }, { n: 'Donut', i: donut }, { n: 'Banana', i: banana }, { n: 'Pasta', i: pasta }],
    metaTitle: 'Guess Better Food: Free Healthy vs Delicious Food Quiz Game',
    metaDesc: 'Two foods, one choice. Pick the healthier, more delicious or higher-energy food in Guess Better Food, a free Android quiz game with hundreds of levels. Play offline.',
    heading: 'Which food is better? Make your guess',
    long: [
      'Guess Better Food is a free quick-choice quiz game for Android. Two foods appear on screen and you tap the one that wins: broccoli or donut, banana or pasta.',
      'There are three modes. Healthy asks which food is better for you, Delicious asks which tastes better, and Energy asks which gives you more energy. Each mode has hundreds of levels.',
      'Answers turn green when you are right and red when you are wrong, so you learn something new with every round. You can play offline and climb the leaderboard.',
    ],
    steps: ['Choose a mode: Healthy, Delicious or Energy.', 'Look at the two foods on screen.', 'Tap the one you think is better.', 'See green for correct or red for wrong, then move to the next level.'],
    faq: [
      ['Is Guess Better Food free?', 'Yes. It is free to download from Google Play.'],
      ['Can I play without internet?', 'Yes, you can play offline.'],
      ['What are the game modes?', 'Healthy, Delicious and Energy, each with hundreds of levels.'],
      ['Which languages is it available in?', 'The app is available in 13 languages, including English, Chinese, Malay, Hindi, Korean, Japanese, German, French and Spanish.'],
    ],
  },
  {
    id: 'gba', slug: 'guess-better-animal', name: 'Guess Better Animal', logo: gbaLogo, theme: 'gba', category: 'GameApplication',
    tagline: 'Lion or cat?',
    blurb: 'Two animals appear and you pick the better one: stronger, bigger or longer-lived. Learn fun animal facts as you play.',
    features: ['Three modes with hundreds of levels', 'Green is correct, red is wrong', 'Climb the leaderboard and play offline'],
    chipsLabel: 'Game modes',
    chips: ['Strong', 'Size', 'Age'],
    preview: [{ n: 'Lion', i: lion }, { n: 'Whale', i: whale }, { n: 'Elephant', i: elephant }, { n: 'Tortoise', i: tortoise }],
    metaTitle: 'Guess Better Animal: Free Animal Facts Quiz Game for Android',
    metaDesc: 'Which animal is stronger, bigger or lives longer? Guess Better Animal is a free Android quiz game with fun animal facts and hundreds of levels. Play offline.',
    heading: 'Which animal is stronger, bigger or older?',
    long: [
      'Guess Better Animal is a free animal quiz game for Android. Two animals appear on screen and you tap the one that wins: lion or cat, whale or elephant.',
      'There are three modes. Strong asks which animal is stronger, Size asks which is bigger, and Age asks which lives longer. Each mode has hundreds of levels, and every round teaches you a fun animal fact.',
      'Green means correct and red means wrong. You can play offline and climb the leaderboard, which makes it a good game for kids and curious adults alike.',
    ],
    steps: ['Choose a mode: Strong, Size or Age.', 'Look at the two animals on screen.', 'Tap the one you think wins.', 'See green for correct or red for wrong, then move to the next level.'],
    faq: [
      ['Is Guess Better Animal free?', 'Yes. It is free to download from Google Play.'],
      ['Can I play without internet?', 'Yes, you can play offline.'],
      ['What are the game modes?', 'Strong, Size and Age, each with hundreds of levels.'],
      ['Which languages is it available in?', 'The app is available in 13 languages, including English, Chinese, Malay, Hindi, Korean, Japanese, German, French and Spanish.'],
    ],
  },
]
export const appLanguages = [
  { native: 'English', en: 'English' }, { native: '中文', en: 'Chinese' }, { native: 'Bahasa Malaysia', en: 'Malay' },
  { native: 'हिन्दी', en: 'Hindi' }, { native: 'اردو', en: 'Urdu' }, { native: '한국어', en: 'Korean' },
  { native: '日本語', en: 'Japanese' }, { native: 'Bahasa Indonesia', en: 'Indonesian' }, { native: 'ไทย', en: 'Thai' },
  { native: 'Deutsch', en: 'German' }, { native: 'Français', en: 'French' }, { native: 'Español', en: 'Spanish' },
  { native: 'বাংলা', en: 'Bengali' },
]
export const steps = [
  { t: 'See the pair', d: 'Four words, two foods or two animals appear on screen.' },
  { t: 'Make your guess', d: 'Tap the one you think is right before the round ends.' },
  { t: 'Learn and climb', d: 'Get instant feedback, build streaks and top the leaderboard.' },
]
