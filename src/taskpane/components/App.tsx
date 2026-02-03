import * as React from 'react';
import { MarkdownButton } from './MarkdownButton';

export const App: React.FC = () => {
    const [statusMessage, setStatusMessage] = React.useState<{
        text: string;
        type: 'success' | 'error' | 'info';
    } | null>(null);

    const handleStatusChange = (message: string, type: 'success' | 'error' | 'info') => {
        setStatusMessage({ text: message, type });

        // Auto-clear success messages after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                setStatusMessage(null);
            }, 5000);
        }
    };

    return (
        <div className="app-container">
            <div className="icon-container">
                <svg viewBox="0 0 24 24" fill="white">
                    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                </svg>
            </div>

            <div className="header">
                <h1>Markdown2Word</h1>
                <p>Convert markdown to beautifully formatted Word content</p>
            </div>

            {statusMessage && (
                <div className={`status-message ${statusMessage.type}`}>
                    {statusMessage.text}
                </div>
            )}

            <div className="button-container">
                <MarkdownButton onStatusChange={handleStatusChange} />
            </div>

            <div className="features">
                <h3>Supported Markdown:</h3>
                <ul>
                    <li>Headers (h1-h6)</li>
                    <li>Bold, italic, strikethrough</li>
                    <li>Ordered & unordered lists</li>
                    <li>Tables with headers</li>
                    <li>Code blocks & inline code</li>
                    <li>Blockquotes</li>
                    <li>Links</li>
                </ul>
            </div>
        </div>
    );
};
