import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CODE_PROFILE_TRACKS,
  SCRAMBLE_ALPHABET,
  countProfileChars,
  getProfileTrack,
  sliceScrambledProfileLines,
  tokenizeTerminalLine,
} from './codeProfile';

test('all terminal tracks use CLI prompt output rather than source code', () => {
  assert.equal(CODE_PROFILE_TRACKS.length, 4);

  const backend = getProfileTrack('backend');
  assert.equal(backend.runningHeader, 'running backend.java');
  assert.ok(backend.technologies.includes('Java'));

  const mobile = getProfileTrack('mobile');
  assert.equal(mobile.runningHeader, 'running mobile.dart');
  assert.ok(mobile.technologies.includes('Flutter'));

  const gamedev = getProfileTrack('gamedev');
  assert.equal(gamedev.runningHeader, 'running gamedev.gd');
  assert.ok(gamedev.technologies.includes('Godot Engine'));

  const ai = getProfileTrack('ai');
  assert.equal(ai.runningHeader, 'running rag.py');
  assert.ok(ai.technologies.includes('Python'));

  for (const track of CODE_PROFILE_TRACKS) {
    const fullText = track.lines
      .map((line) => line.map((t) => t.text).join(''))
      .join('\n');
    assert.ok(fullText.includes('C:\\Users\\emrea>'));
    assert.ok(fullText.includes('Abdullah Gül University'));
    assert.equal(fullText.includes('public class'), false);
    assert.equal(fullText.includes('extends Node'), false);
  }
});

test('tokenizeTerminalLine highlights keywords, strings, tech types, numbers, and preserves exact text', () => {
  const cmdLine = 'C:\\Users\\emrea> run backend.java';
  const cmdTokens = tokenizeTerminalLine(cmdLine);
  assert.equal(cmdTokens.map((t) => t.text).join(''), cmdLine);
  assert.ok(cmdTokens.some((t) => t.kind === 'prompt' && t.text === 'C:\\Users\\emrea> '));
  assert.ok(cmdTokens.some((t) => t.kind === 'keyword' && t.text === 'run'));
  assert.ok(cmdTokens.some((t) => t.kind === 'type' && t.text === 'backend.java'));

  const uniLine = 'University  - "Abdullah Gül University" (Computer Engineering)';
  const uniTokens = tokenizeTerminalLine(uniLine);
  assert.equal(uniTokens.map((t) => t.text).join(''), uniLine);
  assert.ok(uniTokens.some((t) => t.kind === 'keyword' && t.text === 'University'));
  assert.ok(uniTokens.some((t) => t.kind === 'string' && t.text === '"Abdullah Gül University"'));
  assert.ok(uniTokens.some((t) => t.kind === 'operator' && t.text === '-'));

  const langLine = 'Languages   - Java, Python, C#, TypeScript, SQL';
  const langTokens = tokenizeTerminalLine(langLine);
  assert.equal(langTokens.map((t) => t.text).join(''), langLine);
  for (const expectedTech of ['Java', 'Python', 'C#', 'TypeScript', 'SQL']) {
    assert.ok(
      langTokens.some((t) => t.kind === 'type' && t.text === expectedTech),
      `expected ${expectedTech} to be highlighted as type`
    );
  }

  const engineLine = 'Engine      - Godot Engine (2D & 3D)';
  const engineTokens = tokenizeTerminalLine(engineLine);
  assert.equal(engineTokens.map((t) => t.text).join(''), engineLine);
  assert.ok(engineTokens.some((t) => t.kind === 'type' && t.text === 'Godot Engine'));
  assert.ok(engineTokens.some((t) => t.kind === 'number' && t.text === '2D'));
  assert.ok(engineTokens.some((t) => t.kind === 'number' && t.text === '3D'));
});

test('sliceScrambledProfileLines writes progressively with localized scramble wave', () => {
  const backend = getProfileTrack('backend');
  const total = countProfileChars(backend.lines);

  const earlyTick0 = sliceScrambledProfileLines(backend.lines, 5, 6, 0);
  const earlyTick1 = sliceScrambledProfileLines(backend.lines, 5, 6, 1);
  assert.equal(earlyTick0.length, 1);

  const settledText = earlyTick0[0].segments
    .filter((s) => !s.isScrambling)
    .map((s) => s.text)
    .join('');
  assert.equal(settledText.slice(0, 5), 'C:\\Us');

  const scramble0 = earlyTick0[0].segments
    .filter((s) => s.isScrambling)
    .map((s) => s.text)
    .join('');
  const scramble1 = earlyTick1[0].segments
    .filter((s) => s.isScrambling)
    .map((s) => s.text)
    .join('');

  assert.ok(scramble0.length > 0 && scramble0.length <= 6);
  assert.notEqual(scramble0, scramble1);
  for (const ch of scramble0) {
    assert.ok(SCRAMBLE_ALPHABET.includes(ch));
  }

  const complete = sliceScrambledProfileLines(backend.lines, total, 6, 5);
  assert.equal(complete.length, backend.lines.length);
  assert.equal(complete[complete.length - 1].hasCursor, true);
  assert.equal(
    complete.some((line) => line.segments.some((seg) => seg.isScrambling)),
    false
  );
  // Ensure settled syntax kinds include keywords, strings, and types
  const allKinds = new Set(
    complete.flatMap((line) => line.segments.map((seg) => seg.kind))
  );
  assert.ok(allKinds.has('keyword'));
  assert.ok(allKinds.has('string'));
  assert.ok(allKinds.has('type'));
});
