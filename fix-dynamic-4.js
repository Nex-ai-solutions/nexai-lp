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
  
  if (content.includes('alternates: { canonical:')) {
    console.log(`Already has canonical: ${relativePath}`);
    return;
  }
  
  // Find generateMetadata return statement
  if (relativePath === 'industries/[slug]/page.tsx') {
    content = content.replace(
      'return { title: industry.seoTitle, description: industry.seoDescription };',
      `return { alternates: { canonical: \`${basePath}/\${slug}\` }, title: industry.seoTitle, description: industry.seoDescription };`
    );
  } else {
    content = content.replace(
      /return \{\s*title:/,
      `return {\n    alternates: { canonical: \`${basePath}/\${slug}\` },\n    title:`
    );
  }
  
  fs.writeFileSync(file, content);
  console.log(`Updated ${relativePath}`);
});
