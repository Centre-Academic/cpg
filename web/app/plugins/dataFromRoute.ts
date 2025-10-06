export default defineNuxtPlugin(() => {
    const { name } = useRoute();
    if (!name) return;

    const page = useState<string>('page');
    const section = useState<Section>('section');

    const { root } = useAppConfig();

    const sectionNames = root.sections.map(s => s.name);
    const regex = new RegExp(`^root-?(?<page>[a-zA-Z]+)?___([a-z]{2})$`);
    const matches = (name as string).match(regex);

    page.value = matches?.groups?.page || 'home';

    if (matches?.groups && matches.groups.page && sectionNames.includes(matches.groups.page)) {
        section.value = matches.groups.page as Section;
    }
});
