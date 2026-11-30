import { readFileSync } from 'node:fs';

const binary: string = readFileSync('binary-data.txt', 'utf8').trim();

let text = '';
for (let i = 0; i + 8 <= binary.length; i += 8) {
    const byteStr: string = binary.slice(i, i + 8);
    const codePoint = Number.parseInt(byteStr, 2);
    text += String.fromCodePoint(codePoint);
}

console.log('Decoded Message:', text);