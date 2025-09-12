'use client';

import styles from './page.module.css';
import { useState } from 'react';
import ToneSelector from '../lib/components/ToneSelector';
import formatResult from '../lib/utils/formatResult';

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [tone, setTone] = useState('default');
  const [conversationHistory, setConversationHistory] = useState([]);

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
    <main className={styles.mainPage}>
      <h1>My Next.js Chatbot</h1>
      <div className={styles.modulesContainer}>
        <div className={styles.promptContainer}>
          <textarea
            value={prompt}
            onChange={(e) => {
              setPrompt(e.target.value);
              e.target.style.height = 'auto';
              e.target.style.height = e.target.scrollHeight + 'px';
            }}
            onKeyDown={(e) => {
              // Check if Enter key is pressed without Shift key
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendPrompt()
              }
            }}
            placeholder='Type your prompt...'
          />
          <button className={styles.generateButton} onClick={sendPrompt}>Generate</button>
        </div>
        <div className={styles.toneContainer}>
          <ToneSelector
            selectedTone={tone}
            onToneChange={setTone}
            className={styles.toneDropbox}
          />
        </div>
        <div id="result-container" className={styles.resultContainer}></div>
      </div>
    </main>
  );
}