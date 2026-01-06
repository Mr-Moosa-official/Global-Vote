import { PlaceHolderImages, type ImagePlaceholder } from './placeholder-images';

export interface Candidate {
  id: string;
  name: string;
  party: string;
  bio: string;
  platform: { title: string; description: string }[];
  avatar: ImagePlaceholder;
  gallery: ImagePlaceholder[];
}

export const candidates: Candidate[] = [
  {
    id: 'evelyn-reed',
    name: 'Evelyn Reed',
    party: 'Innovate Forward',
    bio: 'A visionary leader with 20 years of experience in technology and public policy, Evelyn Reed champions digital transformation and sustainable development. Her mission is to create a more connected and equitable world for future generations.',
    platform: [
      { title: 'Global Digital Infrastructure', description: 'Invest in high-speed internet access for all nations to bridge the digital divide.' },
      { title: 'Renewable Energy Initiative', description: 'Lead a global transition to 100% renewable energy sources by 2050.' },
      { title: 'Education Reform', description: 'Modernize educational systems with a focus on critical thinking and digital literacy.' },
    ],
    avatar: PlaceHolderImages.find(img => img.id === 'candidate-1')!,
    gallery: [
        PlaceHolderImages.find(img => img.id === 'candidate-1-gallery-1')!,
        PlaceHolderImages.find(img => img.id === 'candidate-1-gallery-2')!,
    ],
  },
  {
    id: 'kenji-tanaka',
    name: 'Kenji Tanaka',
    party: 'Unity Alliance',
    bio: 'Kenji Tanaka is a seasoned diplomat and economist known for his ability to build consensus and foster international cooperation. He advocates for fair trade policies and a strengthened global community to tackle shared challenges.',
    platform: [
        { title: 'Fair Trade Agreements', description: 'Restructure international trade deals to benefit developing economies and protect labor rights.' },
        { title: 'Global Health Security', description: 'Increase funding and cooperation for pandemic prevention and response.' },
        { title: 'Cultural Exchange Programs', description: 'Promote understanding and peace through expanded international cultural and educational exchanges.' },
    ],
    avatar: PlaceHolderImages.find(img => img.id === 'candidate-2')!,
    gallery: [
        PlaceHolderImages.find(img => img.id === 'candidate-2-gallery-1')!,
        PlaceHolderImages.find(img => img.id === 'candidate-2-gallery-2')!,
    ],
  },
  {
    id: 'aisha-bello',
    name: 'Aisha Bello',
    party: 'Green Horizon',
    bio: 'An environmental scientist and passionate activist, Aisha Bello has dedicated her life to combating climate change. She proposes bold, science-backed policies to protect our planet and ensure a sustainable future for all.',
    platform: [
        { title: 'Carbon Neutrality Mandate', description: 'Implement a global mandate for all signatory nations to achieve carbon neutrality by 2045.' },
        { title: 'Ocean Conservation', description: 'Establish and enforce protected marine areas covering 30% of the world\'s oceans.' },
        { title: 'Sustainable Agriculture', description: 'Support regenerative farming practices to restore soil health and reduce emissions.' },
    ],
    avatar: PlaceHolderImages.find(img => img.id === 'candidate-3')!,
    gallery: [
        PlaceHolderImages.find(img => img.id === 'candidate-3-gallery-1')!,
        PlaceHolderImages.find(img => img.id === 'candidate-3-gallery-2')!,
    ],
  },
  {
    id: 'mateo-garcia',
    name: 'Mateo Garcia',
    party: 'People\'s Voice',
    bio: 'Mateo Garcia is a human rights lawyer and community organizer who has fought tirelessly for social justice. His platform is built on the principles of equality, empowerment, and direct democracy.',
    platform: [
        { title: 'Universal Basic Income', description: 'Pilot a global UBI program to eradicate poverty and provide economic security.' },
        { title: 'Corporate Accountability', description: 'Introduce international laws to hold corporations accountable for human rights and environmental violations.' },
        { title: 'Empower Local Communities', description: 'Shift decision-making power from centralized bodies to local and regional councils.' },
    ],
    avatar: PlaceHolderImages.find(img => img.id === 'candidate-4')!,
    gallery: [
        PlaceHolderImages.find(img => img.id === 'candidate-4-gallery-1')!,
        PlaceHolderImages.find(img => img.id === 'candidate-4-gallery-2')!,
    ],
  },
];

export const electionResults = [
  { name: 'Evelyn Reed', votes: 45678, fill: 'var(--color-reed)' },
  { name: 'Kenji Tanaka', votes: 38912, fill: 'var(--color-tanaka)' },
  { name: 'Aisha Bello', votes: 60123, fill: 'var(--color-bello)' },
  { name: 'Mateo Garcia', votes: 51432, fill: 'var(--color-garcia)' },
];
