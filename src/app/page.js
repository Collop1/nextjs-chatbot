'use client';

import styles from './page.module.css';
/* 
className={styles.logo}
*/

import { useState } from 'react';
import ToneSelector from '../lib/components/ToneSelector';
import formatResult from '../lib/utils/formatResult';

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');
  const [tone, setTone] = useState('default');

  async function sendPrompt() {
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, tone }),
    });
    const data = await res.json();
    const formattedResult = formatResult(data.content || data.error);
    const resultContainer = document.getElementById('result-container');
    resultContainer.appendChild(formattedResult);
  }

  return (
    //TODO: Make your UI look better by adding additional elements and styles as you wish! Possibly add your styles to a new css file called chatbot.css, and import that file in this page
    <main style={{ padding: '2rem' }}>
      <h1>My Next.js Chatbot</h1>
      <ToneSelector
        selectedTone={tone}
        onToneChange={setTone}
      />
      <textarea
        rows='5'
        cols='50'
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder='Type your prompt...'
      />
      <br />
      <button onClick={sendPrompt}>Generate</button>
      <div id="result-container"></div>
    </main>
  );
}