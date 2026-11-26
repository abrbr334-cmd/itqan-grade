import fs from 'fs';
import path from 'path';

const subjectsDir = path.join(process.cwd(), 'src/data/subjects');
const files = fs.readdirSync(subjectsDir).filter(f => f.endsWith('.ts'));

for (const file of files) {
  const filePath = path.join(subjectsDir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Fix cases where q-extra was placed inside options: [ ... ]
  // Pattern: inside options: [ ... { id: 'q-extra-... } ... ]
  content = content.replace(
    /(options:\s*\[[^\]]*?),\s*\{\s*id:\s*['"]q-extra-[^}]+difficulty:[^}]+(?:\}\s*,\s*\{\s*id:\s*['"]q-extra-[^}]+difficulty:[^}]+)*\s*\}\s*(\])/g,
    '$1$2'
  );

  // Fix cases where q-extra was placed inside matchingPairs: [ ... ]
  content = content.replace(
    /(matchingPairs:\s*\[[^\]]*?),\s*\{\s*id:\s*['"]q-extra-[^}]+difficulty:[^}]+(?:\}\s*,\s*\{\s*id:\s*['"]q-extra-[^}]+difficulty:[^}]+)*\s*\}\s*(\])/g,
    '$1$2'
  );

  // Update questionsCount in subject header
  const countMatches = content.match(/id:\s*['"]q-[^'"]+['"]/g) || [];
  content = content.replace(/questionsCount:\s*\d+/, `questionsCount: ${countMatches.length}`);

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Cleaned ${file}: Now has ${countMatches.length} valid questions`);
}
console.log('Cleanup finished.');
