// submit.js
const form = document.getElementById('loginForm');
const consent = document.getElementById('consentBox');
const msg = document.getElementById('message');

// Replace this with your Apps Script Web App URL (do not include trailing slash)
const GAS_URL = 'https://script.google.com/macros/s/REPLACE_WITH_YOUR_ID/exec';

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  msg.textContent = '';

  if (!consent.checked) {
    msg.style.color = 'red';
    msg.textContent = 'You must consent before submitting. Do NOT enter real credentials.';
    return;
  }

  // Collect data (label clearly as test data)
  const payload = {
    timestamp: new Date().toISOString(),
    username: document.getElementById('username').value.trim(),
    password_hint: document.getElementById('password').value.trim().slice(0,6) + '…', // never store full password
    note: 'TEST-DATA: participant confirmed consent. DO NOT STORE REAL PASSWORDS.'
  };

  try {
    // send to Google Apps Script
    const res = await fetch(GAS_URL, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(payload)
    });

    const j = await res.json();

    if (j.status === 'ok') {
      msg.style.color = 'green';
      msg.textContent = 'Submitted — thanks. Reminder: do NOT enter real credentials.';
      form.reset();
    } else {
      msg.style.color = 'red';
      msg.textContent = 'Server error: ' + (j.error || 'unknown');
    }
  } catch (err) {
    msg.style.color = 'red';
    msg.textContent = 'Network error: ' + err.message;
  }
});
