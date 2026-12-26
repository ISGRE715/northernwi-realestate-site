// node exp/djb.js <file> [...] : the site's 8-hex hash (djb2-xor over UTF-16 code units) plus sha1/md5 prefixes, to see which one a file name carries
const fs = require('fs'), crypto = require('crypto');
const djb = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) { h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; } return ('00000000' + h.toString(16)).slice(-8); };
module.exports = djb;
if (require.main === module) {
  process.argv.slice(2).forEach((f) => {
    const buf = fs.readFileSync(f), s = buf.toString('utf8');
    console.log(f.split('/').pop(), '| chars', s.length, '| bytes', buf.length, '| djb2', djb(s), '| sha1', crypto.createHash('sha1').update(buf).digest('hex').slice(0, 8), '| md5', crypto.createHash('md5').update(buf).digest('hex').slice(0, 8), '| sha256', crypto.createHash('sha256').update(buf).digest('hex').slice(0, 8));
  });
}
