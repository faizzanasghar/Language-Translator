import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/', (req, res) => {
  res.json({ 
    message: '✅ Translation Backend is Running',
    endpoint: 'POST /translate',
    usage: 'Send POST request with { text, source, target }',
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Translation server is running' });
});

// Translation endpoint
app.post('/translate', async (req, res) => {
  try {
    const { text, source, target } = req.body;

    // Validate input
    if (!text || !source || !target) {
      return res.status(400).json({
        error: 'Missing required fields: text, source, target',
      });
    }

    // Map our language codes to Yandex codes (they're mostly the same)
    const yandexLangMap = {
      'en': 'en',
      'es': 'es',
      'fr': 'fr',
      'de': 'de',
      'it': 'it',
      'pt': 'pt',
      'ru': 'ru',
      'ja': 'ja',
      'zh': 'zh',
      'ur': 'ur',
      'ar': 'ar',
      'hi': 'hi',
    };

    const yandexTarget = yandexLangMap[target] || target;
    const yandexSource = yandexLangMap[source] || source;

    // Using Yandex Translate API (free tier available)
    const formData = new URLSearchParams();
    formData.append('text', text);
    formData.append('lang', `${yandexSource}-${yandexTarget}`);

    const response = await fetch('https://translate.yandex.net/api/v1.5/tr.json/translate', {
      method: 'POST',
      headers: {
        'User-Agent': 'Mozilla/5.0',
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Yandex API error: ${response.status}`);
    }

    const data = await response.json();
    console.log('Yandex Response:', JSON.stringify(data, null, 2));

    if (data.text && data.text.length > 0) {
      res.json({
        success: true,
        translatedText: data.text[0],
      });
    } else {
      console.log('No translation in response');
      // Fallback to MyMemory if Yandex fails
      return await translateWithMyMemory(text, source, target, res);
    }
  } catch (error) {
    console.error('Translation error:', error);
    // Fallback to MyMemory if Yandex fails
    try {
      const { text, source, target } = req.body;
      return await translateWithMyMemory(text, source, target, res);
    } catch (fallbackError) {
      res.status(500).json({
        success: false,
        error: error.message || 'Translation failed',
      });
    }
  }
});

// Fallback to MyMemory
async function translateWithMyMemory(text, source, target, res) {
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}&de=translator@example.com`;
  const response = await fetch(url);
  const data = await response.json();

  if (data.responseStatus === 200 && data.responseData && data.responseData.translatedText) {
    res.json({
      success: true,
      translatedText: data.responseData.translatedText,
    });
  } else {
    res.status(400).json({
      success: false,
      error: 'Translation failed',
    });
  }
}

// Start server
app.listen(PORT, () => {
  console.log(`✅ Translation server running on http://localhost:${PORT}`);
  console.log(`📍 Backend ready to receive requests`);
});
