const fs = require('fs');
const path = require('path');

const appDir = path.join(__dirname, 'app');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else {
      if (file.endsWith('page.tsx')) {
        results.push(file);
      }
    }
  });
  return results;
}

const pageFiles = walk(appDir);

pageFiles.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  
  // Get route path
  let relativePath = path.relative(appDir, file);
  relativePath = relativePath.replace(/\\/g, '/');
  let routePath = '/' + relativePath.replace('/page.tsx', '').replace('page.tsx', '');
  if (routePath === '//') routePath = '/';
  
  // Check if it already has alternates
  if (content.includes('alternates: {')) {
    console.log(`Already has alternates: ${file}`);
    return;
  }
  
  const metadataRegex = /export const metadata:\s*Metadata\s*=\s*{/;
  if (metadataRegex.test(content)) {
    // Insert alternates
    content = content.replace(metadataRegex, match => {
      return `${match}\n  alternates: {\n    canonical: '${routePath}',\n  },`;
    });
    fs.writeFileSync(file, content);
    console.log(`Updated metadata for: ${file}`);
  } else {
    // Need to add metadata export
    // Check if Metadata is imported
    if (!content.includes('import { Metadata }') && !content.includes('import type { Metadata }')) {
      // Add import at the top
      content = `import { Metadata } from "next";\n` + content;
    }
    
    const metadataExport = `\nexport const metadata: Metadata = {\n  alternates: {\n    canonical: '${routePath}',\n  },\n};\n`;
    content = content + metadataExport;
    fs.writeFileSync(file, content);
    console.log(`Added metadata for: ${file}`);
  }
});
