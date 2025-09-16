#!/usr/bin/env node

/**
 * Deployment Verification Script
 * Checks if all deployment requirements are met
 */

const fs = require('fs');
const path = require('path');

console.log('🚀 Verifying deployment configuration...\n');

const checks = [
  {
    name: 'Package.json build script',
    check: () => {
      const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
      return pkg.scripts && pkg.scripts.build === 'next build';
    }
  },
  {
    name: 'Vercel configuration file',
    check: () => fs.existsSync('vercel.json')
  },
  {
    name: 'Environment variables example',
    check: () => fs.existsSync('.env.example')
  },
  {
    name: 'GitHub Actions workflow',
    check: () => fs.existsSync('.github/workflows/ci.yml')
  },
  {
    name: 'Deployment documentation',
    check: () => fs.existsSync('DEPLOYMENT.md')
  },
  {
    name: 'Prisma schema exists',
    check: () => fs.existsSync('prisma/schema.prisma')
  },
  {
    name: 'Next.js configuration',
    check: () => fs.existsSync('next.config.js')
  },
  {
    name: 'TypeScript configuration',
    check: () => fs.existsSync('tsconfig.json')
  }
];

let passed = 0;
let failed = 0;

checks.forEach(({ name, check }) => {
  try {
    if (check()) {
      console.log(`✅ ${name}`);
      passed++;
    } else {
      console.log(`❌ ${name}`);
      failed++;
    }
  } catch (error) {
    console.log(`❌ ${name} - Error: ${error.message}`);
    failed++;
  }
});

console.log(`\n📊 Results: ${passed} passed, ${failed} failed`);

if (failed === 0) {
  console.log('\n🎉 All deployment checks passed! Ready for Vercel deployment.');
  console.log('\nNext steps:');
  console.log('1. Push code to GitHub repository');
  console.log('2. Connect repository to Vercel');
  console.log('3. Configure environment variables in Vercel dashboard');
  console.log('4. Deploy automatically on push to main branch');
} else {
  console.log('\n⚠️  Some checks failed. Please fix the issues before deploying.');
  process.exit(1);
}