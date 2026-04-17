const fs = require('fs');
const content = fs.readFileSync('public/Home-list.svg', 'utf8');
const match = content.match(/data:image\/(jpeg|png);base64,([^"']+)/);
if(match) {
  fs.writeFileSync('public/Home-list-clean.jpg', Buffer.from(match[2], 'base64'));
  console.log('Extracted successfully!');
} else {
  console.log('No base64 jpeg found.');
}
