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
  if (file.includes('[slug]')) {
    let content = fs.readFileSync(file, 'utf8');
    
    // Remove the added static metadata
    const staticMetadataRegex = /\nexport const metadata: Metadata = \{\n  alternates: \{\n    canonical: '.*',\n  \},\n\};\n/;
    if (content.match(staticMetadataRegex)) {
      content = content.replace(staticMetadataRegex, '');
      console.log(`Removed static metadata from: ${file}`);
    }
    
    // Get base path
    let relativePath = path.relative(appDir, file);
    relativePath = relativePath.replace(/\\/g, '/');
    let basePath = '/' + relativePath.replace('/[slug]/page.tsx', '');
    
    // Inject canonical into generateMetadata
    // Look for return { ... }; or return { title: ..., description: ... };
    // It's safer to use regex replacement on the return statement of generateMetadata
    const generateMetadataRegex = /export (async )?function generateMetadata\([^)]+\)(:\s*Promise<Metadata>)?\s*\{[^}]*return\s+\{([^}]+)\};/m;
    
    if (generateMetadataRegex.test(content)) {
      // Check if already has alternates
      if (!content.includes('alternates:')) {
        content = content.replace(generateMetadataRegex, (match, p1, p2, inner) => {
          return match.replace(inner, `${inner}, alternates: { canonical: \`${basePath}/\${slug}\` }`);
        });
        console.log(`Updated generateMetadata for: ${file}`);
      }
    }
    
    fs.writeFileSync(file, content);
  }
});
