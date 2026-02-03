/**
 * OOXML Builder - Creates Office Open XML fragments for Word
 */

export interface TextRun {
    text: string;
    bold?: boolean;
    italic?: boolean;
    code?: boolean;
    strikethrough?: boolean;
}

/**
 * Create a paragraph with formatted text runs
 */
export function createParagraph(runs: TextRun[], style?: string): string {
    const runXml = runs.map(run => {
        const props: string[] = [];

        if (run.bold) props.push('<w:b/>');
        if (run.italic) props.push('<w:i/>');
        if (run.strikethrough) props.push('<w:strike/>');
        if (run.code) {
            props.push('<w:rFonts w:ascii="Courier New" w:hAnsi="Courier New"/>');
            props.push('<w:shd w:val="clear" w:color="auto" w:fill="F5F5F5"/>');
        }

        const propsXml = props.length > 0 ? `<w:rPr>${props.join('')}</w:rPr>` : '';
        const textXml = escapeXml(run.text);

        return `<w:r>${propsXml}<w:t xml:space="preserve">${textXml}</w:t></w:r>`;
    }).join('');

    const styleXml = style ? `<w:pPr><w:pStyle w:val="${style}"/></w:pPr>` : '';

    return `<w:p>${styleXml}${runXml}</w:p>`;
}

/**
 * Create a heading
 */
export function createHeading(runs: TextRun[], level: number): string {
    const style = `Heading${level}`;
    return createParagraph(runs, style);
}

/**
 * Create a list item
 */
export function createListItem(runs: TextRun[], numId: number, ilvl: number): string {
    const runXml = runs.map(run => {
        const props: string[] = [];

        if (run.bold) props.push('<w:b/>');
        if (run.italic) props.push('<w:i/>');
        if (run.code) {
            props.push('<w:rFonts w:ascii="Courier New" w:hAnsi="Courier New"/>');
            props.push('<w:shd w:val="clear" w:color="auto" w:fill="F5F5F5"/>');
        }

        const propsXml = props.length > 0 ? `<w:rPr>${props.join('')}</w:rPr>` : '';
        const textXml = escapeXml(run.text);

        return `<w:r>${propsXml}<w:t xml:space="preserve">${textXml}</w:t></w:r>`;
    }).join('');

    return `<w:p><w:pPr><w:numPr><w:ilvl w:val="${ilvl}"/><w:numId w:val="${numId}"/></w:numPr></w:pPr>${runXml}</w:p>`;
}

/**
 * Create a code block
 */
export function createCodeBlock(code: string, language?: string): string {
    const lines = code.split('\n');
    return lines.map(line => {
        const run: TextRun = { text: line, code: true };
        return createParagraph([run]);
    }).join('');
}

/**
 * Create a blockquote
 */
export function createBlockquote(runs: TextRun[]): string {
    const runXml = runs.map(run => {
        const props: string[] = ['<w:i/>'];

        if (run.bold) props.push('<w:b/>');
        if (run.code) {
            props.push('<w:rFonts w:ascii="Courier New" w:hAnsi="Courier New"/>');
        }

        const propsXml = `<w:rPr>${props.join('')}</w:rPr>`;
        const textXml = escapeXml(run.text);

        return `<w:r>${propsXml}<w:t xml:space="preserve">${textXml}</w:t></w:r>`;
    }).join('');

    return `<w:p><w:pPr><w:ind w:left="720"/></w:pPr>${runXml}</w:p>`;
}

/**
 * Create a hyperlink
 */
export function createHyperlink(text: string, url: string): string {
    return `<w:hyperlink r:id="rId${generateId()}"><w:r><w:rPr><w:rStyle w:val="Hyperlink"/></w:rPr><w:t>${escapeXml(text)}</w:t></w:r></w:hyperlink>`;
}

/**
 * Create a table
 */
export function createTable(rows: string[][]): string {
    const tableRows = rows.map((row, rowIndex) => {
        const cells = row.map(cellText => {
            const run: TextRun = { text: cellText };
            const cellContent = createParagraph([run]);
            return `<w:tc><w:tcPr><w:tcW w:w="2000" w:type="dxa"/></w:tcPr>${cellContent}</w:tc>`;
        }).join('');

        const rowProps = rowIndex === 0
            ? '<w:trPr><w:tblHeader/></w:trPr>'
            : '';

        return `<w:tr>${rowProps}${cells}</w:tr>`;
    }).join('');

    return `<w:tbl><w:tblPr><w:tblStyle w:val="TableGrid"/><w:tblW w:w="5000" w:type="pct"/></w:tblPr>${tableRows}</w:tbl>`;
}

/**
 * Escape XML special characters
 */
function escapeXml(text: string): string {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

/**
 * Generate a simple ID for hyperlinks
 */
let idCounter = 100;
function generateId(): number {
    return idCounter++;
}
