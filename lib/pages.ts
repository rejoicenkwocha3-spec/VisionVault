export type Viz = 'lidar' | 'curate' | 'eval' | 'dots' | 'arms' | 'teleop' | 'warehouse';
export type Feature = { h: string; p: string };
export type PageDef = {
  slug: string; label: string; group: string; title: string; sub: string; tone?: 'light' | 'mist' | 'dark';
  viz: Viz; stats?: [string, string][]; features: Feature[]; chips?: string[]; faq: { q: string; a: string }[];
  quote?: { text: string; name: string; role: string };
};
const vizRot: Viz[] = ['lidar', 'curate', 'eval', 'dots'];
export const vizFor = (i: number, base: Viz): Viz => (i === 0 ? base : vizRot[(i + vizRot.indexOf(base)) % vizRot.length]);

const faq = (topic: string): { q: string; a: string }[] => [
  { q: `How does VisionVault handle ${topic}?`, a: `${topic[0].toUpperCase() + topic.slice(1)} runs on the same workspace as the rest of your data: one ontology, one review pipeline and one audit trail, so nothing has to be exported or re-imported between tools.` },
  { q: 'Does my data have to leave my cloud?', a: 'No. VisionVault is API/SDK-first and can read directly from your own storage. Files stay where they are; we index metadata and render assets through short-lived signed URLs.' },
  { q: 'Can we bring our own models?', a: 'Yes. Import predictions from any model, use them to pre-label, and compare them against human labels to see exactly where they disagree.' },
  { q: 'How quickly can a team get started?', a: 'Most teams create a project, upload a first dataset and label their first batch within an afternoon. Self-serve plans start immediately; larger rollouts get onboarding help.' },
];
const S = (slug: string, label: string, group: string, title: string, sub: string, viz: Viz, features: Feature[], extra: Partial<PageDef> = {}): PageDef =>
  ({ slug, label, group, title, sub, viz, features, faq: faq(label.toLowerCase()), tone: 'light', ...extra });

export const PAGES: PageDef[] = [
  S('annotate', 'Annotation & labeling', 'Platform', 'Achieve high-quality data labeling 10x faster', 'Annotate and review images, video, audio, text and DICOM with custom workflows, AI-assisted automation and human-in-the-loop evaluation.', 'lidar', [
    { h: 'Generate multimodal labels, fast', p: 'Manage and automate labeling, track lineage and scale annotation operations with complete visibility into every label that reaches training.' },
    { h: 'Set up flexible workflows', p: 'Build multi-stage review pipelines, assign roles and tasks, and watch each project move from annotation through review to completion.' },
    { h: 'Monitor real-time performance', p: 'A live dashboard tracks project progress and the throughput and agreement of every labeler on the team.' },
    { h: 'Customise ontologies for every use case', p: 'Nest classifications as deeply as the problem demands to establish accurate ground-truth datasets.' },
  ], { chips: ['Text', 'Audio', 'Video', 'Image', 'Document', 'LiDAR', 'DICOM', 'Geospatial', 'HTML'], stats: [['10x', 'faster labeling'], ['2 wks', 'typical time to production'], ['99%', 'label agreement targets']],
    quote: { text: 'Our previous labeling setup took almost two months and heavy support. With VisionVault we were operational in two weeks, and the data was good when we got back.', name: 'Priya Raman', role: 'Principal Product Manager' } }),
  S('post-training-alignment', 'Post-training alignment', 'Platform', 'Align models with human judgement at scale', 'Orchestrate RLHF, rubric-based evaluation and pairwise comparison so every model release is measured against what people actually prefer.', 'eval', [
    { h: 'Pairwise comparison and ranking', p: 'Show reviewers two outputs side by side and capture a graded preference, with notes, in a single keystroke.' },
    { h: 'Rubric-based evaluation', p: 'Score outputs against criteria you define — realism, safety, factuality — and see where each model falls short.' },
    { h: 'AI-assisted judging', p: 'Use an LLM judge for a fast first pass, then route disagreements and low-confidence cases to human experts.' },
    { h: 'Close the loop into training', p: 'Failures found in production flow straight back into datasets, ready for the next fine-tuning run.' },
  ], { stats: [['5-pt', 'preference scale'], ['3x', 'faster review cycles'], ['1', 'loop from prod to training']] }),
  S('curation', 'Data indexing & curation', 'Platform', 'Find the data that moves your model forward', 'Index every asset, search by meaning and metadata, and curate balanced datasets instead of labeling everything.', 'curate', [
    { h: 'Search across modalities', p: 'Query images, clips and documents with plain language or metadata filters and see results instantly.' },
    { h: 'Surface edge cases', p: 'Outlier and near-duplicate detection highlights the rare scenes that matter and the redundancy that does not.' },
    { h: 'Balance your distribution', p: 'See coverage by region, condition or class and target collection where the gaps are.' },
    { h: 'Dashboards and analytics', p: 'Track volume, quality metrics and tag coverage across every dataset in a single view.' },
  ], { stats: [['100M', 'assets indexed'], ['<1s', 'typical search latency'], ['40%', 'less data labeled']] }),
  S('data-agents', 'Data agents', 'Platform', 'Ask your data a question, get a dataset', 'Describe what you need in plain language. Data agents translate it into a precise, auditable query and return the matching assets.', 'curate', [
    { h: 'Natural-language to structured query', p: 'Requests are converted into validated filters, never free-form code, so results are predictable and reviewable.' },
    { h: 'Built on your metadata', p: 'Agents work with your tags, captions and custom fields, and tell you honestly when a field does not exist.' },
    { h: 'Human approval by default', p: 'Preview every query and its result count before it is saved as a collection or sent for labeling.' },
  ]),
  S('merlin', 'Merlin', 'Platform', 'Merlin, your assistant for data operations', 'An in-product assistant that captions assets, drafts ontologies and explains what is happening across your pipelines.', 'eval', [
    { h: 'Auto-caption and tag', p: 'Merlin describes each image and proposes tags you can accept, edit or discard.' },
    { h: 'Draft ontologies', p: 'Describe the task and get a starting set of classes and attributes.' },
    { h: 'Explain and recommend', p: 'Ask why a project is slow or where labels disagree and get concrete next steps.' },
  ]),
  S('cloud-integrations', 'Cloud integrations', 'Platform', 'Your data stays in your cloud', 'Connect object storage, warehouses and ML tooling without migrating a single file.', 'dots', [
    { h: 'Bring-your-own-bucket', p: 'Point VisionVault at S3, GCS or Azure Blob using scoped credentials and keep full ownership.' },
    { h: 'SDK and API first', p: 'Everything in the UI is available programmatically for CI, training pipelines and automation.' },
    { h: 'Zero data migration', p: 'Metadata is indexed in place and assets stream through signed URLs only when needed.' },
  ]),
  S('security', 'Security', 'Platform', 'Security and compliance you can audit', 'Enterprise-grade controls, with HIPAA, SOC 2 and GDPR-aligned practices documented in our trust center.', 'dots', [
    { h: 'Isolation by default', p: 'Row-level security means every record is private to its owner or workspace.' },
    { h: 'Access control', p: 'Role-based permissions, multi-factor authentication and SSO on Enterprise.' },
    { h: 'Encryption and audit', p: 'Data is encrypted in transit and at rest, and administrative actions are logged.' },
  ], { tone: 'dark', stats: [['SOC 2', 'aligned controls'], ['HIPAA', 'ready workflows'], ['GDPR', 'data-protection tooling']] }),

  S('data-annotation', 'Data annotation', 'Data-as-a-service', 'Expert annotators, managed end to end', 'Vetted domain specialists matched to your task, working inside your VisionVault projects with your ontology and your QA rules.', 'arms', [
    { h: 'Specialists, not crowds', p: 'Clinicians, engineers and linguists are screened and trained on your guidelines before they touch production data.' },
    { h: 'Quality you can measure', p: 'Consensus, gold-set checks and multi-stage review give you agreement scores per annotator and per class.' },
    { h: 'One platform, no hand-offs', p: 'Labels land directly in your project with full lineage — no spreadsheets, no re-imports.' },
  ]),
  S('data-collection', 'Data collection', 'Data-as-a-service', 'Training-ready data, collected for you', 'In-field operators and teleoperation facilities capture the exact scenarios your model is missing.', 'teleop', [
    { h: 'In-field capture', p: 'Operators follow your capture plan with calibrated sensors across locations and conditions.' },
    { h: 'Teleoperation facilities', p: 'Demonstrations for manipulation and navigation are recorded with synchronised video, state and action streams.' },
    { h: 'Delivered into the platform', p: 'Every session is indexed, quality-checked and ready to curate on arrival.' },
  ]),
  S('physical-ai-data', 'Physical AI data', 'Data-as-a-service', 'End-to-end data for physical AI', 'From collection through annotation to deployment feedback — one partner for the whole data loop.', 'warehouse', [
    { h: 'Collect', p: 'Targeted capture of the scenarios, sensors and environments your robots will meet.' },
    { h: 'Annotate and curate', p: 'Sensor-fusion labeling and curation turn raw logs into training-ready sets.' },
    { h: 'Learn from deployment', p: 'Failures in the field are triaged and fed back so the next model is better.' },
  ]),

  S('physical-ai', 'Physical AI', 'Physical AI', 'Built for Physical AI', 'Data infrastructure for the multimodal sensor streams that robots, vehicles and machines run on.', 'dots', [
    { h: 'Synchronised sensors', p: 'LiDAR, camera, radar, depth and force/torque on one timeline.' },
    { h: 'Scenario curation', p: 'Search millions of frames for the rare moments that cause failures.' },
    { h: 'Simulation to reality', p: 'Compare synthetic and real data distributions and close the gap deliberately.' },
  ], { stats: [['6+', 'sensor types supported'], ['1', 'unified timeline'], ['10x', 'more ground truth']] }),
  S('autonomous-vehicles-and-adas', 'Autonomous vehicles & ADAS', 'Physical AI', 'Perception data for autonomous vehicles and ADAS', 'Build perception systems across synchronised LiDAR, camera and radar with 3D scene visualisation.', 'lidar', [
    { h: '3D cuboids across frames', p: 'Track objects through point-cloud sequences with interpolation and automatic ID persistence.' },
    { h: 'Sensor fusion in one view', p: 'Project 3D labels onto every camera and check calibration drift visually.' },
    { h: 'Scenario mining', p: 'Find cut-ins, occlusions and night rain across your entire fleet log.' },
  ]),
  S('robotics-and-humanoids', 'Robotics & humanoids', 'Physical AI', 'Data for robots that manipulate and move', 'Train perception, manipulation and embodied AI across RGB, depth, LiDAR and force/torque inputs.', 'arms', [
    { h: 'Demonstration management', p: 'Store, replay and rate teleoperated demonstrations with synchronised state and action.' },
    { h: 'Keypoint and mask labeling', p: 'Label grasp points, affordances and object states frame by frame.' },
    { h: 'Policy evaluation', p: 'Compare rollouts side by side and capture structured human judgement.' },
  ]),
  S('drones-and-aerial-systems', 'Drones & aerial autonomy', 'Physical AI', 'Aerial data for autonomous navigation and inspection', 'Manage multi-sensor datasets for autonomous flight, infrastructure inspection and monitoring.', 'dots', [
    { h: 'Geospatial context', p: 'Browse flights on a map and filter by region, altitude and weather.' },
    { h: 'High-resolution labeling', p: 'Tile large imagery and label small objects without losing context.' },
    { h: 'Change detection', p: 'Compare passes over the same site and route anomalies to review.' },
  ]),
  S('smart-spaces', 'Industrial & manufacturing', 'Physical AI', 'AI for factories, warehouses and job sites', 'Train systems that monitor and respond to complex physical environments across retail, construction and logistics.', 'warehouse', [
    { h: 'Defect and safety detection', p: 'Label defects, PPE and hazards across long video with temporal context.' },
    { h: 'Multi-camera scenes', p: 'Follow people and objects through a site across several viewpoints.' },
    { h: 'Active learning', p: 'Prioritise the frames the model finds hardest so every label counts.' },
  ]),
  S('world-models', 'World models & VLA', 'Physical AI', 'Infrastructure for world models and VLA', 'From vision-language-action models to world simulators, the multimodal data layer these systems require.', 'curate', [
    { h: 'Video at scale', p: 'Index and filter huge video corpora by content, motion and quality.' },
    { h: 'Language-grounded labels', p: 'Attach instructions, captions and rationales to clips and actions.' },
    { h: 'Evaluation harness', p: 'Compare generations against references with pairwise and rubric scoring.' },
  ]),

  S('multimodal', 'Multimodal', 'Modalities', 'One workspace for every modality', 'Label and curate images, video, audio, text and 3D together, with shared ontologies and context.', 'curate', [
    { h: 'Customisable layouts', p: 'Arrange any mix of viewers on screen for the task at hand.' },
    { h: 'Shared context', p: 'Labelers see the transcript beside the clip and the image beside the report.' },
    { h: 'One data model', p: 'A single schema across modalities keeps search and analytics consistent.' },
  ]),
  S('image', 'Image', 'Modalities', 'Precise image annotation', 'Bounding boxes, polygons, polylines, keypoints and bitmasks, accelerated by promptable segmentation.', 'lidar', [
    { h: 'Full toolset', p: 'Boxes, polygons, keypoints and masks with keyboard-first shortcuts.' },
    { h: 'Model-assisted', p: 'Pre-label with your own model or click-to-segment and correct instead of drawing.' },
    { h: 'Quality gates', p: 'Automatic checks catch tiny boxes, overlaps and missing attributes.' },
  ]),
  S('video', 'Video', 'Modalities', 'Video-native annotation', 'Preserve temporal context and skip frame-splitting with a platform designed for video from the ground up.', 'curate', [
    { h: 'Track across time', p: 'Label once and propagate with interpolation and tracking.' },
    { h: 'Events and actions', p: 'Mark segments, actions and state changes on a scrubbable timeline.' },
    { h: 'Long-form friendly', p: 'Streaming playback keeps hour-long recordings responsive.' },
  ]),
  S('lidar', '3D & LiDAR', 'Modalities', '3D and LiDAR, unified', 'Master complex 3D scenes with every sensor on a single timeline.', 'lidar', [
    { h: 'Point-cloud viewer', p: 'Fast navigation of dense sweeps with intensity and height colouring.' },
    { h: 'Cuboids and segmentation', p: 'Label objects and surfaces in 3D with projection to camera.' },
    { h: 'Model testing', p: 'Overlay predictions and compare against ground truth in context.' },
  ]),
  S('document', 'Documents & text', 'Modalities', 'Documents and text, labeled in context', 'Highlight spans, classify files and draw boxes on scanned pages and PDFs.', 'curate', [
    { h: 'Span highlighting', p: 'Select entities and relations directly on the text.' },
    { h: 'Layout-aware', p: 'Mark tables, forms and figures on page images alongside the OCR text.' },
    { h: 'Classification', p: 'Tag whole files with nested categories and attributes.' },
  ]),
  S('audio', 'Audio', 'Modalities', 'Millisecond-accurate audio labeling', 'Multi-channel annotation with nested ontologies and customisable attributes.', 'eval', [
    { h: 'Waveform and spectrogram', p: 'Zoom to the millisecond and label events, speakers and noise.' },
    { h: 'Multi-channel', p: 'Annotate each channel independently and align them on one timeline.' },
    { h: 'Transcript linking', p: 'Tie segments to transcripts and review both together.' },
  ]),
  S('dicom', 'DICOM & NIfTI', 'Modalities', 'Medical imaging annotation', 'Three-dimensional annotation with multi-plane views for radiology and surgical AI.', 'lidar', [
    { h: 'Multi-planar viewer', p: 'Axial, coronal and sagittal views synchronised in one workspace.' },
    { h: 'Series-aware', p: 'Work through large studies with windowing and slice navigation.' },
    { h: 'Privacy first', p: 'De-identification and access controls designed for clinical data.' },
  ]),

  S('enterprise', 'Enterprise', 'Enterprise', 'Quality data and evaluation for the AI you ship', 'Annotation, evaluation and RLHF with the security, support and scale enterprise teams require.', 'dots', [
    { h: 'Multiple workspaces', p: 'Separate teams, projects and data with central governance.' },
    { h: 'SSO and audit', p: 'Single sign-on, role-based access and activity logs.' },
    { h: 'Dedicated support', p: 'A named solutions architect and an enterprise SLA.' },
  ], { tone: 'mist' }),
  S('surgical-video', 'Surgical video', 'Enterprise', 'Surgical video AI', 'Annotate phases, instruments and anatomy in long operative recordings.', 'curate', [{ h: 'Phase and step recognition', p: 'Label procedure stages on a timeline.' }, { h: 'Instrument tracking', p: 'Follow tools through occlusion and smoke.' }, { h: 'Clinician review', p: 'Route uncertain cases to surgeons.' }]),
  S('id-verification', 'ID verification', 'Enterprise', 'Data for identity verification models', 'Label documents, faces and liveness attempts with strict privacy controls.', 'lidar', [{ h: 'Document fields', p: 'Mark text regions and security features.' }, { h: 'Fraud signals', p: 'Tag tampering and spoof types.' }, { h: 'Privacy controls', p: 'Restrict and log access to sensitive images.' }]),
  S('video-intelligence-and-smart-cities', 'Smart cities & security', 'Enterprise', 'Video intelligence for cities and security', 'Detect, count and track across thousands of camera hours.', 'warehouse', [{ h: 'Counting and flow', p: 'Label people, vehicles and trajectories.' }, { h: 'Event detection', p: 'Annotate incidents and near-misses.' }, { h: 'Edge to cloud', p: 'Curate from fleets of cameras.' }]),
  S('sports-ai', 'Sports AI', 'Enterprise', 'Sports analytics data', 'Label players, ball and events in fast-moving broadcast and tracking footage.', 'curate', [{ h: 'Player tracking', p: 'Persistent IDs through crowded scenes.' }, { h: 'Event tagging', p: 'Mark passes, shots and set pieces.' }, { h: 'Pose and keypoints', p: 'Skeleton labels for biomechanics.' }]),
  S('defense-ai', 'Defense', 'Enterprise', 'Mission-ready data for defense AI', 'Secure deployments for sensitive imagery and multi-sensor datasets.', 'dots', [{ h: 'Private deployments', p: 'VPC and on-prem options for restricted environments.' }, { h: 'Multi-sensor', p: 'EO, IR and radar in one view.' }, { h: 'Chain of custody', p: 'Full lineage on every label.' }]),
  S('audio-ai', 'Voice AI', 'Enterprise', 'Data for voice and speech AI', 'Transcription, diarisation and evaluation for conversational systems.', 'eval', [{ h: 'Transcript review', p: 'Correct ASR output against the waveform.' }, { h: 'Speaker diarisation', p: 'Separate and label speakers.' }, { h: 'Voice quality evaluation', p: 'Pairwise comparison of synthetic voices.' }]),
  S('healthcare-ai', 'Healthcare', 'Enterprise', 'Healthcare AI data', 'HIPAA-aligned workflows for imaging, video and signals.', 'lidar', [{ h: 'Radiology and pathology', p: 'Multi-plane and gigapixel viewers.' }, { h: 'Signals', p: 'ECG with a PACS-style interface.' }, { h: 'Compliance', p: 'Access control and audit trails for PHI.' }]),
  S('frontier-and-generative-ai', 'Frontier & generative AI', 'Enterprise', 'Evaluation and RLHF for generative AI', 'Human feedback, rubrics and red-teaming for the models you ship.', 'eval', [{ h: 'Preference data', p: 'Pairwise and ranked comparisons from expert raters.' }, { h: 'Rubrics', p: 'Structured scoring against your criteria.' }, { h: 'Red-teaming', p: 'Collect and triage adversarial prompts.' }]),

  S('data-labs', 'VisionVault Labs', 'Resources', 'VisionVault Labs', 'A research group at the data frontier of Physical AI.', 'dots', [{ h: 'Open research', p: 'Datasets, benchmarks and papers shared with the community.' }, { h: 'Applied experiments', p: 'Testing new curation and evaluation techniques on real customer problems.' }, { h: 'Collaborations', p: 'Partnering with universities and robotics labs.' }], { tone: 'dark' }),
  S('multimodal-dataset-emm1', 'VV-MM1 dataset', 'Resources', 'VV-MM1: a multimodal dataset', 'A research dataset pairing video, audio, text and depth for training and evaluation.', 'curate', [{ h: 'Aligned modalities', p: 'Every sample ships with time-synchronised streams.' }, { h: 'Documented splits', p: 'Clear train, validation and test partitions.' }, { h: 'Open licence', p: 'Free for research with attribution.' }]),
];

export const PAGE_BY_SLUG = Object.fromEntries(PAGES.map((p) => [p.slug, p]));

export const CASES = {
  forterra: { name: 'Forterra', title: 'Forterra sped up model iteration by 50%', body: 'Forterra builds autonomous ground systems for demanding terrain. Moving to VisionVault gave the team ten times more ground truth at higher quality for less engineering effort, and a shared view of data health from field to training.', stats: [['50%', 'faster model iteration'], ['10x', 'more real-world data']], quote: 'We have more confidence that our vehicles can complete their missions.' },
  uipath: { name: 'UiPath', title: 'UiPath achieved near 99% model accuracy', body: 'UiPath annotates and manages image and text data in one workspace. With real pipeline visibility the team grew its dataset tenfold and cut table-extraction errors by a factor of four.', stats: [['10x', 'dataset growth'], ['4x', 'error reduction']], quote: 'We chose VisionVault for its flexibility and the infrastructure behind it.' },
  mmi: { name: 'MMI', title: 'MMI is building the future of digital surgery', body: 'MMI works at the intersection of robotics, computer vision and AI. As their vision effort scaled, manual data handling became a bottleneck. VisionVault became the backbone of their workflow so the team can iterate faster and focus on innovation.', stats: [['2x', 'faster iteration'], ['1', 'workflow for all data']], quote: 'VisionVault lets us focus on what matters.' },
} as const;
