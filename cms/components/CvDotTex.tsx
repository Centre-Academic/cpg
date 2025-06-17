import type { CvSections, LanguageConfig } from '../tools/cvDotTex/types';

import { Tool, useClient } from 'sanity';
import { TabList, TabPanel, Tab, Code, Card, Container, Flex, Button } from '@sanity/ui';
import { CopyIcon, ThumbsUpIcon } from '@sanity/icons';
import { useEffect, useState } from 'react';

interface CvDotTexToolOptions {
    languages: LanguageConfig[];
    queries: { [key: string]: string }[];
    generateLatex: (data: CvSections, language: LanguageConfig) => string;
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
    const [textCopied, setTextCopied] = useState(false);

    useEffect(() => {
        (async function () {
            const data = await client.fetch(
                `{ ${Object.entries(queries).map(
                        ([type, query]) => `'${type}': ${query}`,
                    ).join(',\n')} }`,
                { language: language.code },
            );

            setLatexCode(
                generateLatex(data, language),
            );
        })();
    }, [language]);

    async function copyText() {
        await navigator.clipboard.writeText(latexCode)

        setTextCopied(true);

        setTimeout(() => setTextCopied(false), 5000);
    }

    return (
        <Container width={3} paddingY={5}>
            <Flex justify='flex-end'>
                <Button
                    text={textCopied ? 'Copied!' : 'Copy text'}
                    icon={textCopied ? ThumbsUpIcon : CopyIcon}
                    tone={textCopied ? 'positive' : 'default'}
                    onClick={copyText}
                />
            </Flex>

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
                        <Code size={1} wrap='wrap'>{ latexCode }</Code>
                    </Card>
                </TabPanel>
            ))}
        </Container>
    );
}
