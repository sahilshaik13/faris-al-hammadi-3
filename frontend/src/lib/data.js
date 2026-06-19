// ------------------------------------------------------------------
// AL-QUDWAH content — shared data for all scenes.
// Real images are deferred — placeholders are scene-tagged.
// ------------------------------------------------------------------

export const CALENDLY_URL = 'https://calendly.com/continuumlabsai/one-on-one-consult';

export const classes = [
    {
        id: 1,
        number: '01 / 05',
        arabic: 'بناء الشخصية',
        title: 'CHARACTER',
        subtitle: 'BUILDING',
        description:
            'Forge the inner man. Discipline, honour, faith — built daily through deliberate practice and brotherhood.',
        tags: ['Ages 14–25', 'In-Person'],
        tone: 'tone-scholar',
        imageLabel: 'character_building',
        accent: 'sage',
    },
    {
        id: 2,
        number: '02 / 05',
        arabic: 'مهارات الحياة',
        title: 'LIFE',
        subtitle: 'SKILLS',
        description:
            'From kettlebell to conversation. The skills that turn a boy into a man capable of carrying weight in every arena.',
        tags: ['Ages 14–25', 'Online / In-Person'],
        tone: 'tone-athlete',
        imageLabel: 'Life_Skills',
        accent: 'primary',
    },
    {
        id: 3,
        number: '03 / 05',
        arabic: 'استشارة شخصية',
        title: 'PRIVATE',
        subtitle: 'CONSULT',
        description:
            'A direct line to Faris. Build a 90-day map for body, character and direction — no script, no theatre.',
        tags: ['1-on-1', '60 minutes'],
        tone: 'tone-scholar',
        imageLabel: 'private_consult',
        accent: 'gold',
    },
    {
        id: 4,
        number: '--',
        arabic: 'قريباً',
        title: 'DIGITAL',
        subtitle: 'RETREAT',
        description:
            'A fully immersive digital experience designed for deep focus and personal growth.',
        tags: ['Coming Soon'],
        tone: 'tone-athlete',
        imageLabel: 'Image 6 — Kettlebell squat',
        accent: 'primary',
        comingSoon: true,
    },
    {
        id: 5,
        number: '--',
        arabic: 'قريباً',
        title: 'MASTER',
        subtitle: 'CLASS',
        description:
            'Advanced tactical and spiritual leadership class coming next quarter.',
        tags: ['Coming Soon'],
        tone: 'tone-outdoor',
        imageLabel: 'retreat_class',
        accent: 'sage',
        comingSoon: true,
    },
];

/** Hero fullscreen background — independent from the active carousel card image. */
export const heroBackgroundOrder = [2, 4, 0, 1, 3];

export const methodSteps = [
    {
        n: '01',
        ar: 'التعرف على النفس',
        title: 'Know Yourself',
        body: 'Understand your values, identity, and where you stand today.',
    },
    {
        n: '02',
        ar: 'بناء الأساس',
        title: 'Build the Foundation',
        body: 'Character, discipline, and the daily practices that create strength.',
    },
    {
        n: '03',
        ar: 'التطبيق الحقيقي',
        title: 'Live It Publicly',
        body: 'Walk the values in every arena — gym, home, school, street.',
    },
    {
        n: '04',
        ar: 'القيادة',
        title: 'Lead Others',
        body: "Once you've walked the path, you become the proof for others.",
    },
];

export const retreatSection = {
    badge: 'Beyond the Screen',
    title: 'RETREAT',
    titleAccent: 'WITH FARIS.',
    arabic: 'خلوة مع فارس',
    description:
        'Leave the noise behind. Four days of archery, camping, training, and horsemanship — built to forge discipline, brotherhood, and a man who leads by example.',
};

export const retreatGallery = [
    {
        title: 'Archery',
        subtitle: 'Steady aim. Calm mind. Conviction under pressure.',
        imageLabel: 'retreat_archery',
        alt: 'Archery at the Al-Qudwah retreat',
        objectPosition: 'center',
    },
    {
        title: 'Camping',
        subtitle: 'Brotherhood under the open sky — unplugged and intentional.',
        imageLabel: 'retreat_camping',
        alt: 'Camping at the Al-Qudwah retreat',
        objectPosition: 'center',
    },
    {
        title: 'Strength Training',
        subtitle: 'Build the body that carries your values into every arena.',
        imageLabel: 'retreat_gym',
        alt: 'Strength training at the Al-Qudwah retreat',
        objectPosition: 'center',
    },
    {
        title: 'Horsemanship',
        subtitle: 'Lead with control, mercy, and confidence.',
        imageLabel: 'retreat_horse',
        alt: 'Horsemanship at the Al-Qudwah retreat',
        objectPosition: 'center',
    },
];

/** @deprecated Use retreatGallery */
export const retreatCards = retreatGallery;

export const testimonials = [
    {
        lang: 'en',
        bg: 'bg-[#0A0A0A]',
        quote:
            "Changed how I see myself. I used to think fitness was about looking good. Faris showed me it's about building the person you want to be.",
        name: 'Ahmad K.',
        role: 'Student',
        meta: '19, Dubai',
        initials: 'AK',
    },
    {
        lang: 'ar',
        bg: 'bg-[#0d1a0f]',
        quote:
            'لأول مرة في حياتي فهمت معنى الرجولة الحقيقية. ليست في العضلات — في القيم.',
        name: 'محمد ع.',
        role: 'طالب',
        meta: '١٧ سنة',
        initials: 'MA',
    },
    {
        lang: 'en',
        bg: 'bg-[#0A0A0A]',
        quote:
            'The camping trip rewired my priorities completely. Three days with no phone, real conversations, real challenges. I came back a different person.',
        name: 'Omar S.',
        role: 'University',
        meta: '22, Abu Dhabi',
        initials: 'OS',
    },
    {
        lang: 'en',
        bg: 'bg-[#100d08]',
        quote:
            "I've followed a lot of people online. Faris is the only one who actually lives what he teaches. You can feel the difference.",
        name: 'Khalid M.',
        role: 'Graduate',
        meta: '20',
        initials: 'KM',
    },
];

export const sceneList = [
    { id: 1, name: 'Hero' },
    { id: 2, name: 'The Duality' },
    { id: 3, name: 'The Retreat' },
    { id: 4, name: 'The Words' },
    { id: 5, name: 'The Classes' },
    { id: 6, name: 'The Method' },
    { id: 7, name: 'The Voices' },
    { id: 8, name: 'Connect' },
];
