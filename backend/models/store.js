const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../data');
fs.mkdirSync(DATA_DIR, { recursive: true });

const store = (name) => {
  const file = path.join(DATA_DIR, `${name}.json`);
  return {
    read: () => {
      try { return JSON.parse(fs.readFileSync(file, 'utf8')); }
      catch { return []; }
    },
    write: (data) => fs.writeFileSync(file, JSON.stringify(data, null, 2)),
    readObj: () => {
      try { return JSON.parse(fs.readFileSync(file, 'utf8')); }
      catch { return {}; }
    },
    writeObj: (data) => fs.writeFileSync(file, JSON.stringify(data, null, 2)),
  };
};

module.exports = store;
