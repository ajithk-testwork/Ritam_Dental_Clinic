export interface OrthodonticSlide {
  id: string;
  index: string;
  label: string;
  title: string;
  summary: string;
  points: string[];
  accentNote: string;
  /**
   * Slot for the cropped WebP asset from Dr. Sneha's uploaded Instagram carousel.
   * Left undefined until the seven Instagram screenshot files are uploaded so no
   * fabricated or stock graphics replace the authentic educational artwork.
   */
  imageSrc?: string;
  imageAlt: string;
}

export interface ClinicVideoReel {
  id: string;
  src: string;
  title: string;
  caption: string;
  tag: string;
}

export const DR_SNEHA_MEDIA = {
  portrait: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_2.32.37_PM_7f8c232d.jpeg',
  awardCandid: '/assets/aistudio/WhatsApp_Image_2026-12-23_at_2.32.37_PM__1__5b7186d5.jpeg',
  name: 'Dr. Sneha Devarakonda',
  role: 'Orthodontist — Ritam Dental',
  awardNote: '1st Place · 12th STAR Summit 2025, Saveetha Dental College',
} as const;

export const ORTHODONTIC_SLIDES: OrthodonticSlide[] = [
  {
    id: 'retainers-not-optional',
    index: '01',
    label: 'RETENTION',
    title: 'Retainers Are Not Optional',
    summary:
      'Active braces or aligners move teeth into position, while retainers help hold them there so your orthodontic results stay stable over the long term.',
    points: [
      'Retainers support teeth after braces are removed',
      'Helps maintain long-term orthodontic alignment',
      'Wear guidance is tailored to your retention phase',
    ],
    accentNote: 'Protecting the result is part of completing treatment.',
    imageAlt: 'Orthodontic educational slide: Retainers are not optional',
  },
  {
    id: 'treatment-time',
    index: '02',
    label: 'TIMELINE',
    title: "Treatment Time Isn't Determined by Braces Alone",
    summary:
      'Progress depends on more than the appliance itself. Consistent appointments, daily oral hygiene, elastic wear, and patient cooperation all shape how treatment unfolds.',
    points: [
      'Keeping regular review appointments',
      'Maintaining thorough daily oral hygiene',
      'Following elastic wear and cooperation guidance',
    ],
    accentNote: 'Your habits outside the clinic actively support progress.',
    imageAlt: "Orthodontic educational slide: Treatment time isn't determined by braces alone",
  },
  {
    id: 'goal-beyond-straight',
    index: '03',
    label: 'OUTCOME',
    title: "The Goal Isn't Just Straight Teeth",
    summary:
      'Orthodontic care looks beyond appearance alone—aiming for healthy, functional, and long-lasting smiles that support how upper and lower teeth meet and chew.',
    points: [
      'Focus on overall oral health and function',
      'Thoughtful attention to how teeth come together',
      'Designed around lasting stability',
    ],
    accentNote: 'Function and comfort matter alongside alignment.',
    imageAlt: "Orthodontic educational slide: The goal isn't just straight teeth",
  },
  {
    id: 'little-details',
    index: '04',
    label: 'PRECISION',
    title: 'The Little Details Matter',
    summary:
      'Small orthodontic adjustments, careful tooth positioning, and bite refinement play a meaningful role in bringing the overall treatment together cleanly.',
    points: [
      'Incremental fine-tuning across visits',
      'Careful individual tooth positioning',
      'Refining the bite for balanced contact',
    ],
    accentNote: 'Refinement visits are where precision shows.',
    imageAlt: 'Orthodontic educational slide: The little details matter',
  },
  {
    id: 'your-role',
    index: '05',
    label: 'PARTNERSHIP',
    title: 'Your Role in Treatment',
    summary:
      'Successful orthodontic care is a shared responsibility between orthodontist and patient—supported by attentive daily cleaning, flossing, and rinsing.',
    points: [
      'Thorough brushing around teeth and appliances',
      'Consistent flossing to reach hidden areas',
      'Rinsing to support clean gums during care',
    ],
    accentNote: 'Great care is built together between visits.',
    imageAlt: 'Orthodontic educational slide: Your role in treatment',
  },
  {
    id: 'plan-changes',
    index: '06',
    label: 'ADAPTABILITY',
    title: 'Sometimes, the Plan Changes',
    summary:
      'Every smile responds at its own pace. Orthodontic treatment plans may be thoughtfully refined along the way based on how your teeth respond to care.',
    points: [
      'Teeth respond individually to orthodontic forces',
      'Regular reviews guide timely plan refinements',
      'Adjustments keep care aligned with your needs',
    ],
    accentNote: 'Refining the plan reflects attentive monitoring.',
    imageAlt: 'Orthodontic educational slide: Sometimes, the plan changes',
  },
  {
    id: 'what-would-you-add',
    index: '07',
    label: 'CONVERSATION',
    title: 'What Would You Add to This List?',
    summary:
      'Have a question about braces, aligners, retainers, or daily care? Bring your questions to your consultation so we can walk through them clearly together.',
    points: [
      'Ask about braces or aligner options for your needs',
      'Discuss bite, chewing, and long-term retention',
      'Share concerns so your plan feels clear from day one',
    ],
    accentNote: 'Understanding your journey starts with a conversation.',
    imageAlt: 'Orthodontic educational slide: What would you add to this list?',
  },
];

export const CLINIC_REELS: ClinicVideoReel[] = [
  {
    id: 'what-orthodontist-does',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-23_at_2.35.23_PM_06f7d590.mp4',
    title: 'What Does an Orthodontist Do?',
    caption:
      'Alignment, how upper and lower teeth meet, chewing function, and children’s teeth eruption checks.',
    tag: 'Dr. Sneha',
  },
  {
    id: 'plaque-disclosing',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-23_at_2.17.39_PM_a0efda90.mp4',
    title: 'Spotting Missed Brushing Areas',
    caption:
      'How chewable plaque-disclosing tablets help kids and adults see where extra brushing is needed.',
    tag: 'Hygiene Tip',
  },
  {
    id: 'overbrushing',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-23_at_2.13.20_PM_6882a980.mp4',
    title: 'Overbrushing & Bleeding Gums',
    caption:
      'Why gentle brushing with a soft-bristle toothbrush for two minutes twice a day protects gums.',
    tag: 'Care Guide',
  },
  {
    id: 'clinic-tour',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-23_at_2.37.26_PM_54643a61.mp4',
    title: 'Inside Ritam Dental',
    caption:
      'A quick walk-through of our T. Nagar clinic space, treatment suite, and recognition wall.',
    tag: 'Clinic Tour',
  },
];
