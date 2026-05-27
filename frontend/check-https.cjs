const https = require('https');
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
https.get('https://localhost:5173/', (res) => {
  console.log('status', res.statusCode);
  let data = '';
  res.on('data', chunk => { data += chunk; if (data.length > 500) res.destroy(); });
  res.on('end', () => {
    console.log(data.slice(0, 300));
  });
}).on('error', err => {
  console.error('ERROR', err.message);
});
