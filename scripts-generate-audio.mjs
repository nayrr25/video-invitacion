import {unlinkSync, writeFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';

const sampleRate = 48000;
const duration = 50;
const channels = 2;
const totalSamples = sampleRate * duration;
const out = new Int16Array(totalSamples * channels);

const notes = [220, 277.18, 329.63, 392, 440, 392, 329.63, 277.18];
const bass = [110, 146.83, 164.81, 196];

const env = (x) => {
  const attack = Math.min(1, x / 0.08);
  const decay = Math.max(0, 1 - x / 1.9);
  return attack * decay;
};

for (let i = 0; i < totalSamples; i++) {
  const t = i / sampleRate;
  const beat = Math.floor(t / 1.65);
  const local = t % 1.65;
  const n = notes[beat % notes.length];
  const b = bass[Math.floor(t / 6.6) % bass.length];
  const shimmer =
    Math.sin(2 * Math.PI * n * t) * 0.22 +
    Math.sin(2 * Math.PI * n * 2 * t) * 0.08 +
    Math.sin(2 * Math.PI * (n * 1.5) * t) * 0.05;
  const low = Math.sin(2 * Math.PI * b * t) * 0.12;
  const pad =
    Math.sin(2 * Math.PI * 55 * t) * 0.04 +
    Math.sin(2 * Math.PI * 82.41 * t) * 0.035;
  const fadeIn = Math.min(1, t / 4);
  const fadeOut = Math.min(1, (duration - t) / 7);
  const value = (shimmer * env(local) + low + pad) * fadeIn * fadeOut * 0.75;
  const pan = Math.sin(t * 0.18) * 0.18;
  out[i * 2] = Math.max(-1, Math.min(1, value * (1 - pan))) * 32767;
  out[i * 2 + 1] = Math.max(-1, Math.min(1, value * (1 + pan))) * 32767;
}

const dataSize = out.length * 2;
const buffer = Buffer.alloc(44 + dataSize);
buffer.write('RIFF', 0);
buffer.writeUInt32LE(36 + dataSize, 4);
buffer.write('WAVE', 8);
buffer.write('fmt ', 12);
buffer.writeUInt32LE(16, 16);
buffer.writeUInt16LE(1, 20);
buffer.writeUInt16LE(channels, 22);
buffer.writeUInt32LE(sampleRate, 24);
buffer.writeUInt32LE(sampleRate * channels * 2, 28);
buffer.writeUInt16LE(channels * 2, 32);
buffer.writeUInt16LE(16, 34);
buffer.write('data', 36);
buffer.writeUInt32LE(dataSize, 40);
Buffer.from(out.buffer).copy(buffer, 44);
writeFileSync('public/audio/original-acoustic-bed.wav', buffer);

const voiceText =
  'Les invitamos a nuestra celebración de revelación de género, el día sábado 6 de junio a partir de las 2:30. Sé parte de esta dinámica donde si crees que es niña traes unos pañales Huggies y si crees que es niño traes un paquete de toallas húmedas.';

spawnSync('say', ['-v', 'Paulina', '-r', '128', '-o', 'public/audio/voiceover-es-mx.aiff', voiceText], {
  stdio: 'inherit',
});

spawnSync(
  'afconvert',
  ['-f', 'WAVE', '-d', 'LEI16@22050', 'public/audio/voiceover-es-mx.aiff', 'public/audio/voiceover-es-mx.wav'],
  {stdio: 'inherit'},
);

unlinkSync('public/audio/voiceover-es-mx.aiff');
