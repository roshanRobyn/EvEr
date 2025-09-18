#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🧹 Clearing React Native and Expo caches...');

try {
  // Clear Metro bundler cache
  console.log('Clearing Metro bundler cache...');
  execSync('npx expo start --clear', { stdio: 'inherit' });
} catch (error) {
  console.log('Metro cache clear failed, continuing...');
}

try {
  // Clear npm cache
  console.log('Clearing npm cache...');
  execSync('npm cache clean --force', { stdio: 'inherit' });
} catch (error) {
  console.log('npm cache clear failed, continuing...');
}

try {
  // Remove node_modules and reinstall
  console.log('Removing node_modules...');
  if (fs.existsSync('node_modules')) {
    execSync('rm -rf node_modules', { stdio: 'inherit' });
  }
  
  console.log('Reinstalling dependencies...');
  execSync('npm install', { stdio: 'inherit' });
} catch (error) {
  console.log('Dependency reinstall failed:', error.message);
}

console.log('✅ Cache clearing complete!');
console.log('Now try running: expo start');