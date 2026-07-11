// ------------------------------------------------------------------
// AL-QUDWAH content — shared data for all scenes.
// Real images are deferred — placeholders are scene-tagged.
// ------------------------------------------------------------------

export const CALCOM_LINK = 'faris-al-hammadi/private-consultation';
export const CALCOM_URL = `https://cal.com/${CALCOM_LINK}`;

export const classes = [
    {
        id: 1,
        number: '01 / 03',
        arabic: 'بناء الشخصية',
        headline: 'Faith',
        title: 'FAITH',
        subtitle: '',
        description: 'Learn with clarity. Live with conviction.',
        tags: ['Ages 14–25', 'In-Person'],
        tone: 'tone-scholar',
        imageLabel: 'character_building',
        cardImage: 'card/card-faith-transparent.png',
        accent: 'sage',
        courseId: 'fc711240-d8ce-4067-bb71-5cbe0eb36f08',
    },
    {
        id: 2,
        number: '02 / 03',
        arabic: 'مهارات الحياة',
        headline: 'Fitness',
        title: 'FITNESS',
        subtitle: '',
        description: 'Strength in body. Discipline in life.',
        tags: ['Ages 14–25', 'Online / In-Person'],
        tone: 'tone-athlete',
        imageLabel: 'Life_Skills',
        cardImage: 'card/card-fitness-transparent.png',
        accent: 'primary',
        courseId: '926b9737-400e-4827-9fee-7a6d18bb303b',
    },
    {
        id: 3,
        number: '03 / 03',
        arabic: 'استشارة شخصية',
        headline: 'Fulfillment',
        title: 'FULFILLMENT',
        subtitle: '',
        description: 'Brotherhood in community. Purpose in direction.',
        tags: ['1-on-1', '60 minutes'],
        tone: 'tone-scholar',
        imageLabel: 'private_consult',
        cardImage: 'card/card-fulfillment-transparent.png',
        accent: 'gold',
        courseId: '098dc476-5768-43a5-93b7-603bb79206ff',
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

/** Hero carousel — active programs only (matches website courses / classes section). */
export const heroClasses = classes.filter((c) => !c.comingSoon);

export const methodSteps = [
    {
        n: 'Step 1',
        ar: 'معرفة النفس',
        title: 'Know Yourself',
        body: 'Understand your habits, struggles, strengths, and the kind of man you are becoming.',
    },
    {
        n: 'Step 2',
        ar: 'بناء الأساس',
        title: 'Build Your Foundation',
        body: 'Strengthen salah, routine, character, discipline, and your connection with Allah.',
    },
    {
        n: 'Step 3',
        ar: 'التطبيق العملي',
        title: 'Train Through Action',
        body: 'Apply what you learn in your body, decisions, friendships, family, and daily life.',
    },
    {
        n: 'Step 4',
        ar: 'القيادة بالقدوة',
        title: 'Lead by Example',
        body: 'Become someone others can trust, respect, and benefit from.',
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
    { id: 4, name: 'The Method' },
    { id: 5, name: 'The Classes' },
    { id: 6, name: 'The Words' },
    { id: 7, name: 'The Voices' },
    { id: 8, name: 'Connect' },
];
