import { marked, Tokens } from 'marked';

// Configure marked with GitHub Flavored Markdown
marked.setOptions({
    gfm: true,
    breaks: true,
    pedantic: false,
});

export interface ParsedMarkdown {
    tokens: Tokens.Generic[];
}

/**
 * Parse markdown text into tokens
 */
export function parseMarkdown(markdown: string): ParsedMarkdown {
    const tokens = marked.lexer(markdown);
    return { tokens };
}
