import fs from 'fs';
import path from 'path';

const subjectsDir = path.join(process.cwd(), 'src/data/subjects');
const files = fs.readdirSync(subjectsDir).filter(f => f.endsWith('.ts'));

for (const file of files) {
  const filePath = path.join(subjectsDir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Remove the stray question inserted between the last unit and `\n  ]\n};`
  content = content.replace(
    /(\n\s*\}\s*\n\s*\]\s*\n\s*\}\s*),\s*\{\s*id:\s*['"]q-bank-[^;]+?(\n\s*\]\s*\n\s*\};)/g,
    '$1$2'
  );

  // Recount questionsCount
  const countMatches = content.match(/id:\s*['"]q-[^'"]+['"]/g) || [];
  content = content.replace(/questionsCount:\s*\d+/, `questionsCount: ${countMatches.length}`);

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Cleaned trailing in ${file}: Questions = ${countMatches.length}`);
}
console.log('Fixed trailing questions in all subjects.');
