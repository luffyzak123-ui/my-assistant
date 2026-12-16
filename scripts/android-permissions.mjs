// Adds the Android permissions the app needs (microphone for voice input)
// to the Capacitor-generated AndroidManifest.xml.
// Runs in the GitHub build after `npx cap add android`.
import fs from 'node:fs';

const manifestPath = 'android/app/src/main/AndroidManifest.xml';
let xml = fs.readFileSync(manifestPath, 'utf8');

const permissions = [
  'android.permission.RECORD_AUDIO',
  'android.permission.MODIFY_AUDIO_SETTINGS'
];

const missing = permissions.filter((p) => !xml.includes(p));
if (missing.length) {
  const lines = missing.map((p) => `    <uses-permission android:name="${p}" />`).join('\n');
  xml = xml.replace('<application', `${lines}\n\n    <application`);
  fs.writeFileSync(manifestPath, xml);
  console.log('Added permissions:\n' + lines);
} else {
  console.log('Permissions already present.');
}
