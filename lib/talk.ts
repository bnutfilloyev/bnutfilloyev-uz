/** The ML Gap talk in text: what the 32 slides say, in the same order. */
export type TalkSection = { id: string; heading: string; paras: string[]; rows?: { head: [string, string]; body: [string, string][] }; after?: string }

export const TALK_TITLE = '99.9% in the Lab. 19 Million in Real Life.'

export const talk: TalkSection[] = [
  {
    id: 'accuracy',
    heading: 'Why is 99.9% accuracy not enough?',
    paras: [
      'More than 19 million people use MyID. Now imagine a system that is 99.9% accurate. The investor is happy. The manager is happy. The machine learning engineer asks: on which dataset?',
      '0.1% of 19,000,000 is 19,000 people who cannot get in, and every one of them will find you on Telegram. This is an illustration, not a metric of the real system.',
    ],
  },
  {
    id: 'lab-and-life',
    heading: 'What is different between the lab and real life?',
    paras: ['The test set is an exam. Production is life.'],
    rows: {
      head: ['In the lab', 'In real life'],
      body: [
        ['Perfect lighting', 'Tashkent sun, 2 PM, July. Or a stairwell with no light, January'],
        ['A brand-new flagship phone', 'A cracked phone from 2017'],
        ['An engineer looking straight into the camera', 'A grandma, her grandson holding the phone'],
      ],
    },
    after: 'Then there is your ID photo. It was taken years ago. Since then: a beard, glasses, a mortgage and two kids. The model is still looking for that teenager.',
  },
  {
    id: 'false-accept-false-reject',
    heading: 'What are false accept and false reject?',
    paras: [
      'A false accept means a stranger gets in: fraud on your account. A false reject means you do not get in: no pension today. One threshold decides between them. Push one error down and the other goes up.',
      'A system that rejects everybody is 100% secure and 0% useful.',
    ],
  },
  {
    id: 'threshold',
    heading: 'Who should set the threshold?',
    paras: [
      'The threshold is not a machine learning decision. It is a decision about business, risk and people. Engineers build the model. The whole organisation draws the line.',
    ],
  },
  {
    id: 'spoofing',
    heading: 'How do people attack a face check?',
    paras: ['Fraudsters are the most loyal beta testers: they work for free, at weekends, and never sugarcoat feedback. Their methods evolved in four steps.'],
    rows: {
      head: ['Attack', 'What it is'],
      body: [
        ['Print', 'A photo on paper. The oldest trick in the book'],
        ['Replay', 'A video on a screen held up to the camera'],
        ['Mask', 'Paper first, then silicone. Real eyes, rubber skin'],
        ['Injection', 'Deepfakes and virtual cameras. Nothing is in front of the camera at all'],
      ],
    },
  },
  {
    id: 'defence',
    heading: 'How do you defend a face check, and how do you test it?',
    paras: [
      'Never trust a single signal. Look at texture, depth, motion, the device and the video channel. If one layer fails, the next one holds.',
      'Then attack it yourself: print it, replay it, mask it, and break it before someone else does.',
    ],
  },
  {
    id: 'apcer-bpcer',
    heading: 'What are APCER and BPCER?',
    paras: ['They are the two classification error rates that ISO/IEC 30107-3 defines for liveness detection (presentation attack detection). It is the same tug-of-war as false accept and false reject, one step earlier.'],
    rows: {
      head: ['Metric', 'What it measures, and who gets hurt'],
      body: [
        ['APCER', 'Attack presentation classification error rate: the share of attacks that got through as real people. The bank gets hurt, and so do you'],
        ['BPCER', 'Bona fide presentation classification error rate: the share of genuine attempts rejected as attacks. The grandma gets hurt'],
      ],
    },
    after: 'APCER is reported for each type of presentation attack, because a system that stops every printed photo can still fail on masks. Injection never reaches the camera, so it needs its own tests.',
  },
  {
    id: 'test-set',
    heading: 'Who are you testing on?',
    paras: [
      'If the test set is just your team, your model is brilliant at recognising tired engineers aged 25 to 35 with glasses. Test across age, gender, lighting, device and region. There is no average user.',
      'And it does not end at launch. Deploy is the wedding. Monitoring is the marriage.',
    ],
  },
  {
    id: 'palm',
    heading: 'Why use palm veins?',
    paras: [
      'Your face is on Instagram. Your palm veins are not. (Yet.) Veins sit under the skin, so a normal camera cannot see them. That takes near-infrared light.',
      'The constraint is a turnstile. 8:00 AM, Chilanzar metro, forty people behind you, all late for work. Two seconds is an eternity. The hardest problem there is not machine learning. It is explaining to a human how to hold their hand. Sometimes the best model update is better UX.',
    ],
  },
]

export const lessons = [
  { head: 'Metrics are not the product.', text: '99.9% is a slide. The product is each one of 19 million people.' },
  { head: 'Your users are not your test set.', text: 'Real life is always smarter and more creative than your dataset.' },
  { head: 'Your most motivated user is a fraudster.', text: 'Design for them.' },
]

export const steps = [
  { n: '01', name: 'Capture',  q: 'Is the frame usable?',   d: 'Blur, light, pose.' },
  { n: '02', name: 'Liveness', q: 'Is it a live person?',   d: 'Not paper, screen, mask or deepfake.' },
  { n: '03', name: 'Match',    q: 'Is it you?',             d: 'Compared with your reference photo.' },
  { n: '04', name: 'Decision', q: 'Yes, no, or try again.', d: 'The threshold decides.' },
]

export const closing = 'You do not close the gap between the lab and real life with GPUs. You close it with humility.'
