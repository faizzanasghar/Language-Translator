import { useState, useEffect } from 'react';
import { FaSyncAlt, FaCopy, FaSun, FaMoon } from 'react-icons/fa';
import './App.css';

function App() {
  const [text, setText] = useState('');
  const [translated, setTranslated] = useState('');
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('es');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  const languages = {
    en: 'English',
    es: 'Spanish',
    fr: 'French',
    de: 'German',
    it: 'Italian',
    pt: 'Portuguese',
    ru: 'Russian',
    ja: 'Japanese',
    zh: 'Chinese',
    ur: 'Urdu',
    ar: 'Arabic',
    hi: 'Hindi',
  };

  const handleTranslate = async () => {
    if (!text.trim()) {
      setError('Please enter some text to translate');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await fetch('http://localhost:3001/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: text,
          source: sourceLang,
          target: targetLang,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success && data.translatedText) {
        setTranslated(data.translatedText);
      } else {
        setError(data.error || 'Translation failed. Please try again.');
      }
    } catch (err) {
      setError('Error connecting to translation service. Make sure the backend is running on port 3001.');
      console.error('Translation error details:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSwapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
  };

  const handleCopy = () => {
    if (translated) {
      navigator.clipboard.writeText(translated);
      alert('Copied to clipboard!');
    }
  };

  const handleClear = () => {
    setText('');
    setTranslated('');
    setError('');
  };

  // sync body class for dark mode
  useEffect(() => {
    document.body.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <div className={"app" + (darkMode ? ' dark' : '')}>
      <header className="header">
        <div className="header-left">
          <h1>🌍 Language Translator</h1>
          <p>Translate text instantly between languages</p>
        </div>
        <button
          className="theme-toggle"
          onClick={() => setDarkMode((prev) => !prev)}
          title="Toggle dark/light mode"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </header>

      <main className="main-container">
        <div className="translator-section">
          {/* Source Language Selection */}
          <div className="language-selector">
            <label>From:</label>
            <select 
              value={sourceLang} 
              onChange={(e) => setSourceLang(e.target.value)}
              disabled={loading}
            >
              {Object.entries(languages).map(([code, name]) => (
                <option key={code} value={code}>{name}</option>
              ))}
            </select>
          </div>

          {/* Swap Button */}
          <button 
            className="swap-btn" 
            onClick={handleSwapLanguages}
            disabled={loading}
            title="Swap languages"
          >
            <FaSyncAlt />
          </button>

          {/* Target Language Selection */}
          <div className="language-selector">
            <label>To:</label>
            <select 
              value={targetLang} 
              onChange={(e) => setTargetLang(e.target.value)}
              disabled={loading}
            >
              {Object.entries(languages).map(([code, name]) => (
                <option key={code} value={code}>{name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Input and Output Areas */}
        <div className="content-area">
          <div className="input-section">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter text to translate..."
              disabled={loading}
              className="textarea"
            />
            <div className="char-count">{text.length} / 500 characters</div>
          </div>

          <div className="output-section">
            <textarea
              value={translated}
              readOnly
              placeholder="Translation will appear here..."
              className="textarea"
            />
            {translated && <button className="copy-btn" onClick={handleCopy} title="Copy to clipboard"><FaCopy /></button>}
          </div>
        </div>

        {/* Error Message */}
        {error && <div className="error-message">{error}</div>}

        {/* Buttons */}
        <div className="button-group">
          <button 
            className="translate-btn" 
            onClick={handleTranslate}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner" />
                Translating...
              </>
            ) : (
              'Translate'
            )}
          </button>
          <button 
            className="clear-btn" 
            onClick={handleClear}
            disabled={loading}
          >
            Clear
          </button>
        </div>
      </main>
      <footer className="footer">
        <p>Powered by Yandex Translate &amp; MyMemory • Built with ❤️</p>
      </footer>
    </div>
  );
}

export default App;