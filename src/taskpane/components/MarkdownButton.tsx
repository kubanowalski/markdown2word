import * as React from 'react';
import { insertMarkdownAsHtml } from '../../markdown/converter';

interface MarkdownButtonProps {
    onStatusChange: (message: string, type: 'success' | 'error' | 'info') => void;
}

export const MarkdownButton: React.FC<MarkdownButtonProps> = ({ onStatusChange }) => {
    const [isLoading, setIsLoading] = React.useState(false);

    const handleClick = async () => {
        try {
            setIsLoading(true);
            onStatusChange('Reading clipboard...', 'info');

            // Check if clipboard API is available
            if (!navigator.clipboard) {
                throw new Error('Clipboard API not available. Please use HTTPS.');
            }

            // Read text from clipboard
            const markdownText = await navigator.clipboard.readText();

            if (!markdownText || markdownText.trim() === '') {
                onStatusChange('Clipboard is empty. Please copy some markdown first.', 'error');
                return;
            }

            onStatusChange('Converting and inserting...', 'info');

            // Convert and insert directly as HTML
            // This is much more robust than custom OOXML generation
            await insertMarkdownAsHtml(markdownText);

            onStatusChange('✓ Markdown successfully inserted!', 'success');
        } catch (error) {
            console.error('Error processing markdown:', error);
            const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
            onStatusChange(`Error: ${errorMessage}`, 'error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <button
            className="md-button"
            onClick={handleClick}
            disabled={isLoading}
        >
            {isLoading ? (
                <>
                    <div className="spinner"></div>
                    Processing...
                </>
            ) : (
                <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                    </svg>
                    Markdown2Word
                </>
            )}
        </button>
    );
};
