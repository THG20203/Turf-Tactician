const express = require('express');
const path = require('node:path');

const app = express();
const isDev = process.argv.includes('--dev');
const port = Number(process.env.PORT || 4173);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.get('/', (req, res) => {
  res.render('pages/index', { title: 'Turf Tactician' });
});
app.use(express.static(path.join(__dirname, 'public')));

const server = app.listen(port, '127.0.0.1', () => {
  const url = `http://127.0.0.1:${port}/`;
  console.log(`Turf Tactician running at ${url}`);
  if (isDev) {
    const bs = require('browser-sync').create();
    bs.init({
      proxy: url,
      host: '127.0.0.1',
      port: 4174,
      ui: false,
      open: false,
      files: [
        path.join(__dirname, 'views/**/*.ejs'),
        path.join(__dirname, 'public/css/*.css'),
        path.join(__dirname, 'public/js/*.js')
      ]
    });
  }
});
server.on('error', (err) => {
  console.error(`Unable to start Turf Tactician on port ${port}: ${err.message}`);
  process.exit(1);
});
