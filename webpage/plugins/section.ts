import type { Section } from '@/app.types';

export default defineNuxtPlugin(() => {
    const section = useState<Section>('section');

    const sectionNames = useAppConfig().root.sections.map(s => s.name);
    const regex = new RegExp(`^root-?(?<section>${sectionNames.join('|')})?___([a-z]{2})$`);
    const { groups } = (useRoute().name as string).match(regex)!;

    section.value = groups!.section as Section || 'home';
});
