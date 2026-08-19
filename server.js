const express = require('express');
const axios = require('axios');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

const THINGSPEAK_READ_KEY = process.env.THINGSPEAK_READ_KEY || 'V5AP14XEIR1RG4EQ';
const THINGSPEAK_CHANNEL_ID = process.env.THINGSPEAK_CHANNEL_ID || '';
const THINGSPEAK_BASE_URL = 'https://api.thingspeak.com';

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// GET channel info
app.get('/api/channel-info', async (req, res) => {
  try {
    const channelId = req.query.channelId || THINGSPEAK_CHANNEL_ID;
    if (!channelId) return res.status(400).json({ error: 'Channel ID diperlukan' });

    const url = `${THINGSPEAK_BASE_URL}/channels/${channelId}/feeds.json`;
    const response = await axios.get(url, {
      params: { api_key: THINGSPEAK_READ_KEY, results: 1 }
    });
    res.json(response.data.channel || {});
  } catch (err) {
    res.status(500).json({ error: 'Gagal mengambil info channel', details: err.message });
  }
});

// GET latest data
app.get('/api/latest', async (req, res) => {
  try {
    const channelId = req.query.channelId || THINGSPEAK_CHANNEL_ID;
    if (!channelId) return res.status(400).json({ error: 'Channel ID diperlukan' });

    const url = `${THINGSPEAK_BASE_URL}/channels/${channelId}/feeds/last.json`;
    const response = await axios.get(url, {
      params: { api_key: THINGSPEAK_READ_KEY }
    });
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: 'Gagal mengambil data terbaru', details: err.message });
  }
});

// GET historical feeds
app.get('/api/feeds', async (req, res) => {
  try {
    const channelId = req.query.channelId || THINGSPEAK_CHANNEL_ID;
    if (!channelId) return res.status(400).json({ error: 'Channel ID diperlukan' });

    const results = req.query.results || 50;
    const url = `${THINGSPEAK_BASE_URL}/channels/${channelId}/feeds.json`;
    const response = await axios.get(url, {
      params: { api_key: THINGSPEAK_READ_KEY, results }
    });
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: 'Gagal mengambil data historis', details: err.message });
  }
});

// GET field-specific data
app.get('/api/field/:fieldNum', async (req, res) => {
  try {
    const channelId = req.query.channelId || THINGSPEAK_CHANNEL_ID;
    if (!channelId) return res.status(400).json({ error: 'Channel ID diperlukan' });

    const { fieldNum } = req.params;
    const results = req.query.results || 20;
    const url = `${THINGSPEAK_BASE_URL}/channels/${channelId}/fields/${fieldNum}.json`;
    const response = await axios.get(url, {
      params: { api_key: THINGSPEAK_READ_KEY, results }
    });
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: `Gagal mengambil data field ${req.params.fieldNum}`, details: err.message });
  }
});

// GET channel status
app.get('/api/status', async (req, res) => {
  try {
    const channelId = req.query.channelId || THINGSPEAK_CHANNEL_ID;
    if (!channelId) return res.status(400).json({ error: 'Channel ID diperlukan' });

    const url = `${THINGSPEAK_BASE_URL}/channels/${channelId}/status.json`;
    const response = await axios.get(url, {
      params: { api_key: THINGSPEAK_READ_KEY }
    });
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: 'Gagal mengambil status', details: err.message });
  }
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`✅ Server berjalan di http://localhost:${PORT}`);
  console.log(`📡 ThingSpeak Read Key: ${THINGSPEAK_READ_KEY}`);
});
