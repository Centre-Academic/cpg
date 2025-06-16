import type { CvSections, Translator } from '../tools/cvDotTex/types';

import { Tool, useClient } from 'sanity';
import { TabList, TabPanel, Tab, Code, Card, Container, Flex, Grid, Heading, Inline, Stack, Text } from '@sanity/ui';
import { useEffect, useState } from 'react';

interface LanguageConfig {
    id: string;
    code: string;
    name: string;
    i18n: Translator;
}

interface CvDotTexToolOptions {
    languages: LanguageConfig[];
    queries: { [key: string]: string }[];
    generateLatex: (data: CvSections, language: string, T: Translator) => string;
}

export default function CvDotTex({ tool }: { tool: Tool<CvDotTexToolOptions> }) {
    const {
        languages,
        queries,
        generateLatex,
    } = tool.options!;
    const client = useClient({ apiVersion: '2025-05-05' });
    
    const [language, setLanguage] = useState(languages[0]);
    const [latexCode, setLatexCode] = useState('');

    useEffect(() => {
        (async function () {
            const data = await client.fetch(
                `{ ${Object.entries(queries).map(
                        ([type, query]) => `'${type}': ${query}`,
                    ).join(',\n')} }`,
                { language: language.code },
            );

            setLatexCode(
                generateLatex(data, language.name, language.i18n)
            );
        })();
    }, [language]);

    return (
        <Container paddingY={5}>
            <TabList space={2}>
                {languages.map(({ id, name }, index) => (
                    <Tab
                        key={index}
                        aria-controls={`lang-${id}`}
                        id={`lang-${id}-tab`}
                        label={name}
                        onClick={() => setLanguage(languages.find(language => language.id === id)!)}
                        selected={language.id === id}
                        style={{ textTransform: 'capitalize' }}
                    />
                ))}
            </TabList>

            {languages.map(({ id }, index) => (
                <TabPanel
                    key={index}
                    aria-labelledby={`lang-${id}`}
                    hidden={language.id !== id}
                    id={`lang-${id}-panel`}
                >
                    <Card border marginTop={2} padding={4} radius={3}>
                        <Code size={1}>{ latexCode }</Code>
                    </Card>
                </TabPanel>
            ))}
        </Container>
    );
}
