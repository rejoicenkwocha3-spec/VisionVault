export const BRAND = 'VisionVault';
export const ANNOUNCE = { text: 'New from VisionVault Labs: a research group working on the data frontier of Physical AI.', href: '/data-labs', cta: 'Learn more.' };

export type NavLink = { label: string; href: string; desc?: string };
export type NavGroup = { title: string; links: NavLink[] };
export const MEGA: Record<string, NavGroup[]> = {
  Platform: [{ title: 'Platform', links: [
    { label: 'Annotation & labeling', href: '/annotate', desc: 'Multimodal labeling with review workflows' },
    { label: 'Post-training alignment', href: '/post-training-alignment', desc: 'RLHF, rubrics and pairwise evaluation' },
    { label: 'Data indexing & curation', href: '/curation', desc: 'Search, filter and balance datasets' },
    { label: 'Data agents', href: '/data-agents', desc: 'Natural-language queries over your data' },
    { label: 'Merlin', href: '/merlin', desc: 'Our assistant for data operations' },
    { label: 'Cloud integrations', href: '/cloud-integrations', desc: 'Your data stays in your cloud' },
    { label: 'Security', href: '/security', desc: 'SOC 2, HIPAA and GDPR aligned' },
  ] }],
  Solutions: [
    { title: 'Data-as-a-service', links: [
      { label: 'Data annotation', href: '/data-annotation' }, { label: 'Data collection', href: '/data-collection' }, { label: 'Physical AI data', href: '/physical-ai-data' } ] },
    { title: 'Physical AI', links: [
      { label: 'Autonomous vehicles & ADAS', href: '/autonomous-vehicles-and-adas' }, { label: 'Robotics & humanoids', href: '/robotics-and-humanoids' },
      { label: 'Drones & aerial autonomy', href: '/drones-and-aerial-systems' }, { label: 'Industrial & manufacturing', href: '/smart-spaces' }, { label: 'World models & VLA', href: '/world-models' } ] },
    { title: 'Modalities', links: [
      { label: 'Multimodal', href: '/multimodal' }, { label: 'Image', href: '/image' }, { label: 'Video', href: '/video' }, { label: '3D & LiDAR', href: '/lidar' },
      { label: 'Documents & text', href: '/document' }, { label: 'Audio', href: '/audio' }, { label: 'DICOM & NIfTI', href: '/dicom' } ] },
    { title: 'Enterprise', links: [
      { label: 'Surgical video', href: '/surgical-video' }, { label: 'ID verification', href: '/id-verification' }, { label: 'Smart cities & security', href: '/video-intelligence-and-smart-cities' },
      { label: 'Sports AI', href: '/sports-ai' }, { label: 'Defense', href: '/defense-ai' }, { label: 'Voice AI', href: '/audio-ai' }, { label: 'Healthcare', href: '/healthcare-ai' }, { label: 'Frontier & generative AI', href: '/frontier-and-generative-ai' } ] },
  ],
  Resources: [{ title: 'Resources', links: [
    { label: 'Blog', href: '/blog' }, { label: 'Glossary', href: '/glossary' }, { label: 'Webinars', href: '/webinars' }, { label: 'In-person events', href: '/events' },
    { label: 'Documentation', href: '/docs' }, { label: 'VV-MM1 dataset', href: '/multimodal-dataset-emm1' }, { label: 'VisionVault Labs', href: '/data-labs' } ] }],
};
export const FOOTER: NavGroup[] = [
  ...MEGA.Platform, MEGA.Solutions[0], { title: 'Physical AI', links: MEGA.Solutions[1].links.slice(0, 4) }, MEGA.Solutions[2], MEGA.Solutions[3],
  { title: 'Company', links: [{ label: 'Pricing', href: '/pricing' }, { label: 'Customers', href: '/customers' }, { label: 'About us', href: '/about-us' }, { label: 'Careers', href: '/careers' }, { label: 'Press', href: '/press' }, { label: 'Contact us', href: '/contact-us' }] },
  ...MEGA.Resources,
];
