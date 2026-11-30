import { readFileSync, writeFileSync } from 'node:fs';

// 1. Read the file and extract all numbers
const rawData = readFileSync('currents.json', 'utf8');
const numberMatches = rawData.match(/[0-9]+\.[0-9]+/g) || [];
const currents: number[] = numberMatches.map(Number);

// 2. Find the average voltage to use as a smart threshold
const max = Math.max(...currents);
const min = Math.min(...currents);
const threshold = (max + min) / 2; // Should be around 2.5

// 3. Create a clean array of just 1s and 0s
const bits = currents.map(val => (val >= threshold ? 1 : 0));

// 4. Decode Manchester (Each bit takes 2 samples)
let binary = '';
for (let i = 0; i < bits.length - 1; i += 2) {
    const first = bits[i];
    const second = bits[i + 1];

    // In Manchester encoding: 01 is a 1 (rising), 10 is a 0 (falling)
    if (first === 0 && second === 1) {
        binary += '1';
    } else if (first === 1 && second === 0) {
        binary += '0';
    }
}

// 5. Save to file
writeFileSync('binary-data.txt', binary, 'utf8');
console.log('Successfully wrote binary-data.txt!');
console.log('Total bits decoded:', binary.length);
console.log('First 50 bits:', binary.slice(0, 50));