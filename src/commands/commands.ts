import { insertMarkdownAsHtml } from '../markdown/converter';

/**
 * Handle "Quick Paste" action from Ribbon
 * @param event Office.AddinCommands.Event
 */
async function pasteMarkdownAction(event: Office.AddinCommands.Event) {
    try {
        // Attempt to read from clipboard
        // Note: This might require specific permissions or might fail in some Office versions/platforms
        // depending on the browser runtime security polices required for navigator.clipboard.
        if (navigator.clipboard && navigator.clipboard.readText) {
            const text = await navigator.clipboard.readText();

            if (text) {
                await insertMarkdownAsHtml(text);
            } else {
                console.warn("Clipboard is empty");
            }
        } else {
            // Fallback or error handling
            console.error("Clipboard API not available in this context");
            // Możemy spróbować wyświetlić powiadomienie, ale w ExecuteFunction jest to ograniczone
        }
    } catch (error) {
        console.error("Error in pasteMarkdownAction:", error);
    }

    // Be sure to indicate when the add-in command function is complete
    event.completed();
}

// Register the function
Office.actions.associate("pasteMarkdownAction", pasteMarkdownAction);
