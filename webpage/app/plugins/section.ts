export default defineNuxtPlugin(() => {
    const section = useState<Section>('section');
    const { root } = useAppConfig();

    const { name } = useRoute();

    if (!name) return;

    const sectionNames = root.sections.map(s => s.name);
    const regex = new RegExp(`^root-?(?<section>${sectionNames.join('|')})?___([a-z]{2})$`);

    const matches = (name as string).match(regex);

    if (matches?.groups) {
        section.value = matches.groups.section as Section;
    }
});
