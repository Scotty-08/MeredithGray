// Every word on the site lives here. The stories are Mom's own answers,
// with only small typing fixes. To add more, edit this file.
import teacher from './assets/teacher.webp'
import paxton from './assets/paxton.webp'
import school from './assets/school.webp'
import couch from './assets/couch.webp'
import prom from './assets/prom.webp'
import lodge from './assets/lodge.webp'
import lemonade from './assets/lemonade.webp'
import christmas from './assets/christmas.webp'
import cookie from './assets/cookie.webp'
import patio from './assets/patio.webp'
import poutine from './assets/poutine.webp'

export const home = {
  name: 'Meredith',
  intro:
    'I am passionate about understanding people, making them feel like they are cared about, and then teaching things to help them grow.',
  introMore: 'I want to lift up people who have had a hard start to life.',
  photoStory:
    'The picture of my husband, kids and I was taken on a random summer day. We had a neighbor take our picture. It was a good day because my son was home from college. We were happy to be together.',
}

export const downtown = {
  then: {
    button: 'Eileen’s Cafe',
    text: 'I grew up in Omaha. I especially love downtown Omaha. My grandma owned a small cafe downtown and we spent many hours there growing up. I wanted to be one of the people who worked downtown and came in for lunch in their fancy business dresses.',
    photo: paxton,
    alt: 'The front doors and marquee of the Paxton building in downtown Omaha today',
    caption: 'The Paxton building today, where Eileen’s Cafe used to be.',
  },
  now: {
    button: 'My school',
    text: 'Today, I get to teach downtown. It is one of my many dreams that came true.',
    photo: school,
    alt: 'The brick school in downtown Omaha where Meredith teaches, with a yellow school bus parked out front',
  },
}

export const teaching = {
  photo: { src: teacher, alt: 'Meredith’s school portrait, smiling in front of a blue backdrop' },
  story: [
    'I have wanted to be a teacher for as long as I can remember.',
    'Even in elementary school, I can remember studying what my teachers were doing so that I could learn teacher tricks from them.',
  ],
  wish: 'Before each student leaves I want them to know that they are capable, valuable and loved.',
  belief:
    'When you give people a belief in themselves and in others and add to that skills to deal with challenges, big changes occur. The change occurs little by little but continues for years. Over time, great growth and success occurs.',
  years: [
    { stars: 20, label: '2nd grade, 20 years' },
    { stars: 1, label: '6th grade, one year when there was a shortage' },
    { stars: 0, label: 'Currently a multilingual learner elementary teacher' },
  ],
}

// Mom's Gallup strengths, each matched to something she wrote.
export const strengths = [
  { name: 'Responsibility', quote: 'I taught 2nd grade 20 years, 6th grade one year when there was a shortage.' },
  { name: 'Includer', quote: 'We were founding members of a special needs optimist club. One of the club’s major events was a prom.' },
  { name: 'Relator', quote: 'Sit outside, listen to nature, talk with neighbors as they walk by and just enjoy time together.' },
  { name: 'Connectedness', quote: 'My grandma owned a small cafe downtown. Today, I get to teach downtown.' },
  { name: 'Learner', quote: 'I can remember studying what my teachers were doing so that I could learn teacher tricks from them.' },
]

export const hubby = {
  garden:
    'When we were first married he planted, “I heart Meredith” along the side of our house in moss roses. It was not the word heart but moss roses in a heart shape.',
  oasis:
    'My husband Ted grows the flowers. He makes a beautiful oasis for us to sit outside, listen to nature, talk with neighbors as they walk by and just enjoy time together.',
  petals:
    'When we were dating he sent me roses frequently. I saved the rose petals and we used them to decorate the tables at our reception.',
  prom: [
    'The picture of us dressed up was taken on our way to a special needs prom that my husband and I were part of helping at.',
    'We were founding members of a special needs optimist club. One of the club’s major events was a prom.',
  ],
  meeting: [
    'We met on a blind date at Anthony’s. My aunt and uncle thought he was younger and I was older than we actually were. Thank goodness for that because they were right about one thing, we were made for each other.',
    'We danced the night away. The band had a hula hoop contest that I won. The prize was getting up on the stage and singing Wild Thing with the band while playing the tambourine. It was a great night.',
    'A few days later Ted invited me to an Amy Grant, Michael W. Smith and CeCe Winans Christmas concert. That was a treat.',
  ],
  falling: [
    'The Sunday after we met we walked around Fontenelle Forest and talked for hours. That’s when I knew I was starting to fall for him.',
    'When we dated we frequently went on long walks. As we continued to get to know each other, we had so many of the same unique life goals and a positive way of looking at people.',
  ],
  proposal: [
    'Just 5 months after we met, Ted proposed. On Easter afternoon, he took me to Big Lake Park for an egg hunt. He was clearly nervous. His nervousness increased when some children went to play on the playground.',
    'He proposed to me in the park and I was absolutely ecstatic.',
  ],
  wedding: [
    'Four months later we were married at the church where generations of my family had been married. My favorite part of the day was a carriage ride Ted surprised me with that day.',
    'It was raining all day that day. The rain broke just long enough to go from the church to the reception site. It was my favorite time of the day because we were alone for that brief moment in time.',
    'I loved all of our friends and family who were there. That moment alone was something special.',
  ],
  photos: {
    prom: { src: prom, alt: 'Meredith and Ted hugging on the red deck, dressed up, with a corsage on her wrist', caption: 'Privileged to be Part of Communities' },
    couch: { src: couch, alt: 'Meredith asleep on Ted’s shoulder on the couch', caption: 'Together Through All of Life’s Challenges' },
    lodge: { src: lodge, alt: 'Meredith and Ted laughing together in front of a lodge', caption: 'Revisiting our Honeymoon Spot 25 Years Later' },
  },
  letter: '', // Mom's letter to Ted. The section shows up once this has words in it.
}

export const kidos = {
  quote: 'It was a good day because my son was home from college. We were happy to be together.',
  // Fill in `caption` and it appears when the photo is opened.
  photos: [
    { src: christmas, name: 'Christmas tree', alt: 'The two kids standing in front of a Christmas tree with a sign that says love', caption: '' },
    { src: lemonade, name: 'Lemonade stand', alt: 'The two kids leaning through a cardboard lemonade stand', caption: '' },
    { src: cookie, name: 'Chocolate cookie', alt: 'Biting into a giant chocolate cookie at the kitchen table', caption: '' },
    { src: patio, name: 'Sunny patio', alt: 'The two kids leaning back in patio chairs in the sun', caption: '' },
    { src: poutine, name: 'Poutine', alt: 'The two kids at a restaurant table with a box of poutine', caption: '' },
  ],
  stories: [], // { title: '', text: '' }
}
