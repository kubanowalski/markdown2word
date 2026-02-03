import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { App } from './components/App';
import './taskpane.css';

// Office is ready
Office.onReady(() => {
    // Render the React app
    ReactDOM.render(<App />, document.getElementById('root'));
});
