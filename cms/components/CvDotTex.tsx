import type { CvSections, LanguageConfig } from '../tools/cvDotTex/types';

import { Tool, useClient } from 'sanity';
import { TabList, TabPanel, Tab, Card, Container, Flex, Button, Text, Checkbox } from '@sanity/ui';
import { Code } from '@sanity/ui/code';
import { CopyIcon } from '@sanity/icons/Copy';
import { ThumbsUpIcon } from '@sanity/icons/ThumbsUp';
import { useEffect, useState } from 'react';

interface CvDotTexToolOptions {
    languages: LanguageConfig[];
    queries: { [key: string]: string }[];
    generateLatex: (data: CvSections, language: LanguageConfig, hideSensitiveData: boolean) => string;
}

export default function CvDotTex({ tool }: { tool: Tool<CvDotTexToolOptions> }) {
    const {
        languages,
        queries,
        generateLatex,
    } = tool.options!;
    const client = useClient({ apiVersion: '2025-05-05' })
        .withConfig({ perspective: 'published' });

    const [language, setLanguage] = useState(languages[0]);
    const [latexCode, setLatexCode] = useState('');
    const [textCopied, setTextCopied] = useState(false);
    const [hideSensitiveData, setHideSensitiveData] = useState(false);

    useEffect(() => {
        (async function () {
            const data = await client.fetch(
                `{ ${Object.entries(queries).map(
                        ([type, query]) => `'${type}': ${query}`,
                    ).join(',\n')} }`,
                { language: language.code },
            );

            setLatexCode(
                generateLatex(data, language, hideSensitiveData),
            );
        })();
    }, [language, hideSensitiveData, queries, client, generateLatex]);

    async function copyText() {
        await navigator.clipboard.writeText(latexCode)

        setTextCopied(true);

        setTimeout(() => setTextCopied(false), 5000);
    }

    return (
        <Container width={3} paddingY={5}>
            <Flex justify='flex-end' align='center' gap={3}>
                <Checkbox
                    id='hideSensitiveData'
                    checked={hideSensitiveData}
                    onChange={() => setHideSensitiveData(!hideSensitiveData)}
                />
                <Text>
                    <label htmlFor="hideSensitiveData">Hide sensitive data</label>
                </Text>
                <Button
                    text={textCopied ? 'Copied!' : 'Copy text'}
                    icon={textCopied ? ThumbsUpIcon : CopyIcon}
                    tone={textCopied ? 'positive' : 'default'}
                    onClick={copyText}
                />
            </Flex>

            <TabList gap={2}>
                {languages.map(({ code, name }, index) => (
                    <Tab
                        key={index}
                        aria-controls={`lang-${code}`}
                        id={`lang-${code}-tab`}
                        label={name}
                        onClick={() => setLanguage(languages.find(language => language.code === code)!)}
                        selected={language.code === code}
                        style={{ textTransform: 'capitalize' }}
                    />
                ))}
            </TabList>

            {languages.map(({ code }, index) => (
                <TabPanel
                    key={index}
                    aria-labelledby={`lang-${code}`}
                    hidden={language.code !== code}
                    id={`lang-${code}-panel`}
                >
                    <Card border marginTop={2} padding={4} radius={3}>
                        <Code size={1} wrap='wrap'>{ latexCode }</Code>
                    </Card>
                </TabPanel>
            ))}
        </Container>
    );
}
