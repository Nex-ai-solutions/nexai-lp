const fs = require('fs');
const path = require('path');

const appDir = path.join(__dirname, 'app');

const files = [
  'industries/[slug]/page.tsx',
  'projects/[slug]/page.tsx',
  'resources/authors/[slug]/page.tsx',
  'resources/blog/[slug]/page.tsx',
  'resources/case-studies/[slug]/page.tsx',
  'resources/guides/[slug]/page.tsx',
  'resources/news/[slug]/page.tsx',
  'solutions/[slug]/page.tsx'
];

files.forEach(relativePath => {
  const file = path.join(appDir, relativePath);
  let content = fs.readFileSync(file, 'utf8');
  const basePath = '/' + relativePath.replace('/[slug]/page.tsx', '');
  
  // Find generateMetadata block
  const generateMetadataMatch = content.match(/export (async )?function generateMetadata[\s\S]*?\n\}/);
  if (generateMetadataMatch) {
    let block = generateMetadataMatch[0];
    
    // If it already has alternates, skip
    if (block.includes('alternates:')) {
      console.log(`Already has alternates: ${relativePath}`);
      return;
    }
    
    // Find the return object that has title: or description:
    block = block.replace(/return\s+\{\s*(title:|\n\s*title:)/, (match, p1) => {
      return `return {\n    alternates: { canonical: \`${basePath}/\${slug}\` },\n    title:`;
    });
    
    content = content.replace(generateMetadataMatch[0], block);
    fs.writeFileSync(file, content);
    console.log(`Updated ${relativePath}`);
  } else {
    console.log(`No generateMetadata found in ${relativePath}`);
  }
});
