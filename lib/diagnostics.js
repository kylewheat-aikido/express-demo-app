// Demo: code scanning (SAST) finding - OS command injection.
const { exec } = require('child_process');

// Pings a host supplied by the caller and returns the raw output.
function pingHost(host, cb) {
  exec('ping -c 1 ' + host, (err, stdout) => cb(err, stdout));
}

module.exports = { pingHost };
