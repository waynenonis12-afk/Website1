/**
 * Coaching Programs Configuration
 * All program details and pricing information
 */

export const PROGRAMS = [
  {
    id: 'private-training',
    title: 'Private Personal Training',
    price: 1100,
    duration: '10 Personal Training Sessions',
    features: [
      'Private studio environment',
      'Personalised fat loss strategy',
      'Strength + conditioning coaching',
      'Health optimisation support'
    ],
    cta: 'Enquire Now',
    highlight: false
  },
  {
    id: 'online-coaching',
    title: 'Online Coaching Program',
    price: 200,
    duration: 'Per Month',
    features: [
      'Remote accountability & support',
      'Customised training guidance',
      'Nutrition strategy',
      'Fat loss systems built for busy schedules'
    ],
    cta: 'Start Online Coaching',
    highlight: false
  }
];

export const CREDENTIALS = [
  'Trainer since 2002',
  'FISAF Certified',
  'Experience at leading commercial gyms in Singapore',
  'Private studio at Clarke Quay – The Central',
  'Specialised fat loss systems with health optimisation'
];

export const PHILOSOPHY = {
  hitApproach: {
    title: 'H.I.T Approach',
    description: `The key to successful fat loss is understanding H.I.T: Hormones, Inflammation, and Toxins.

Fat loss is not just about calories — it is about creating the right internal environment for your body to release fat efficiently while improving overall health.`
  },
  threeCriticalStages: {
    title: '3 Critical Stages',
    description: `Effective fat loss requires mastering 3 critical stages:

1. Fat Release
2. Fat Transportation
3. Fat Burning

My coaching is designed to optimise each stage for long-term, sustainable transformation.`
  }
};
