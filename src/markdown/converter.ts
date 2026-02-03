import { marked } from 'marked';

/**
 * Konwertuje tekst markdown na HTML i dodaje style CSS inline (metodą post-processingu)
 */
export async function insertMarkdownAsHtml(markdown: string): Promise<void> {
    const html = await marked.parse(markdown);

    // Inject styles into tags
    const styledHtml = injectStyles(html);

    return Word.run(async (context) => {
        const selection = context.document.getSelection();
        selection.insertHtml(styledHtml, Word.InsertLocation.replace);
        await context.sync();
    });
}

function injectStyles(html: string): string {
    const styles = {
        h1: 'font-size: 24pt; font-family: "Segoe UI", sans-serif; font-weight: bold; color: #2E74B5; margin-top: 24pt; margin-bottom: 12pt;',
        h2: 'font-size: 18pt; font-family: "Segoe UI", sans-serif; font-weight: bold; color: #2E74B5; margin-top: 18pt; margin-bottom: 6pt;',
        h3: 'font-size: 14pt; font-family: "Segoe UI", sans-serif; font-weight: bold; color: #1F4E79; margin-top: 12pt; margin-bottom: 6pt;',
        h4: 'font-size: 12pt; font-family: "Segoe UI", sans-serif; font-weight: bold; color: #1F4E79; margin-top: 10pt; margin-bottom: 0;',
        p: 'font-family: "Calibri", sans-serif; font-size: 11pt; margin-bottom: 10pt; line-height: 1.15;',
        code: 'font-family: "Consolas", "Courier New", monospace; font-size: 10pt; background-color: #F3F4F4; padding: 2px 4px; border-radius: 3px; color: #E74C3C;',
        pre: 'font-family: "Consolas", "Courier New", monospace; font-size: 10pt; background-color: #F3F4F4; padding: 10px; border: 1px solid #D1D5DB; margin-bottom: 10pt;',
        blockquote: 'border-left: 4px solid #D1D5DB; padding-left: 10px; margin-left: 0; color: #555555; font-style: italic;',
        table: 'border-collapse: collapse; width: 100%; margin-bottom: 12pt; border: 1px solid #000000;',
        th: 'border: 1px solid #000000; padding: 6px; background-color: #F3F4F4; font-weight: bold; text-align: left;',
        td: 'border: 1px solid #000000; padding: 6px; vertical-align: top;',
        ul: 'margin-bottom: 10pt; padding-left: 20pt;',
        ol: 'margin-bottom: 10pt; padding-left: 20pt;',
        li: 'margin-bottom: 4pt; font-family: "Calibri", sans-serif; font-size: 11pt;'
    };

    return html
        .replace(/<h1>/g, `<h1 style="${styles.h1}">`)
        .replace(/<h2>/g, `<h2 style="${styles.h2}">`)
        .replace(/<h3>/g, `<h3 style="${styles.h3}">`)
        .replace(/<h4>/g, `<h4 style="${styles.h4}">`)
        .replace(/<p>/g, `<p style="${styles.p}">`)
        .replace(/<code>/g, `<code style="${styles.code}">`)
        .replace(/<pre>/g, `<pre style="${styles.pre}">`)
        .replace(/<blockquote>/g, `<blockquote style="${styles.blockquote}">`)
        .replace(/<table>/g, `<table style="${styles.table}">`)
        .replace(/<th>/g, `<th style="${styles.th}">`)
        .replace(/<td>/g, `<td style="${styles.td}">`)
        .replace(/<ul>/g, `<ul style="${styles.ul}">`)
        .replace(/<ol>/g, `<ol style="${styles.ol}">`)
        .replace(/<li>/g, `<li style="${styles.li}">`);
}
