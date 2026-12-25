import { execSync } from 'node:child_process';
import { google } from 'googleapis';
import fs from 'node:fs';

const stamp = new Date().toISOString().slice(0, 10);
const file = `/tmp/nook-${stamp}.sql`;

execSync(`pg_dump "${process.env.DATABASE_URL}" -Fc -f ${file}`);

const auth = new google.auth.GoogleAuth({
  credentials: JSON.parse(process.env.GDRIVE_CREDENTIALS),
  scopes: ['https://www.googleapis.com/auth/drive.file'],
});
const drive = google.drive({ version: 'v3', auth });

await drive.files.create({
  requestBody: {
    name: `nook-backup-${stamp}.dump`,
    parents: [process.env.GDRIVE_FOLDER_ID],
  },
  media: { mimeType: 'application/octet-stream', body: fs.createReadStream(file) },
});

console.log('✅ Backup subido');