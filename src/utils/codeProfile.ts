export type ProfileTrackId = 'backend' | 'mobile' | 'gamedev' | 'ai';

export type TerminalTokenKind =
  | 'prompt'
  | 'keyword'
  | 'string'
  | 'type'
  | 'number'
  | 'operator'
  | 'plain';

export interface CodeToken {
  text: string;
  kind: TerminalTokenKind;
}

export type CodeLine = CodeToken[];

export interface CodeProfileTrack {
  id: ProfileTrackId;
  label: string;
  filename: string;
  runningHeader: string;
  technologies: readonly string[];
  lines: CodeLine[];
}

export const SCRAMBLE_ALPHABET =
  '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz#$%&*+/<>[]{}~^';

const PROMPT = 'C:\\Users\\emrea> ';

const CLI_KEYWORDS = new Set([
  'run',
  'University',
  'Status',
  'Languages',
  'Systems',
  'Building',
  'Shipped',
  'Built',
  'Models',
  'Stack',
  'Engine',
  'Tools',
  'Focus',
]);

// Longest-first multi-word and single-word technical identifiers so multi-word
// names like "ASP.NET Core" and "Godot Engine" highlight as single tokens.
const TECH_IDENTIFIERS = [
  'ASP.NET Core',
  'Godot Engine',
  'State Machines',
  'Custom Physics',
  'REST APIs',
  'Streamlit',
  'Firebase',
  'SQLite',
  'TypeScript',
  'GDScript',
  'Flutter',
  'Python',
  'Android',
  'React',
  'Java',
  'Dart',
  'SQL',
  'Git',
  'iOS',
  'C#',
];

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const TECH_PATTERN = TECH_IDENTIFIERS.map(escapeRegex).join('|');
const KEYWORD_PATTERN = Array.from(CLI_KEYWORDS).map(escapeRegex).join('|');

// Ordered custom lexer for terminal CLI output:
// 1. Quoted string literals ("...")
// 2. Executable script filenames (backend.java, mobile.dart, gamedev.gd)
// 3. Technical identifiers / languages / engines (ASP.NET Core, Java, C#, ...)
// 4. Dimension & numeric literals (2D, 3D, standalone numbers)
// 5. CLI command & field keywords (run, University, Status, ...)
// 6. Punctuation / operators (-, —, ,, &, (, ))
const TOKEN_REGEX = new RegExp(
  [
    '(?<string>"[^"]*")',
    '(?<file>\\b[a-zA-Z0-9_-]+\\.(?:java|dart|gd|ts|py|cs|sql)\\b)',
    `(?<tech>(?<![A-Za-z0-9_])(?:${TECH_PATTERN})(?![A-Za-z0-9_]))`,
    '(?<number>\\b\\d+(?:D|d|x|ms|s)?\\b)',
    `(?<keyword>\\b(?:${KEYWORD_PATTERN})\\b)`,
    '(?<operator>[(),&—\\-])',
  ].join('|'),
  'g'
);

/**
 * Custom syntax highlighter lexer for terminal CLI lines.
 * Preserves every character (including alignment spaces) so output length and
 * progressive scramble-decode indexing remain exact.
 */
export function tokenizeTerminalLine(rawLine: string): CodeLine {
  if (rawLine.length === 0) return [];

  const tokens: CodeToken[] = [];
  let remainder = rawLine;

  if (remainder.startsWith(PROMPT)) {
    tokens.push({ text: PROMPT, kind: 'prompt' });
    remainder = remainder.slice(PROMPT.length);
  } else if (remainder.startsWith(PROMPT.trimEnd())) {
    const trimmedPrompt = PROMPT.trimEnd();
    tokens.push({ text: trimmedPrompt, kind: 'prompt' });
    remainder = remainder.slice(trimmedPrompt.length);
  }

  if (remainder.length === 0) {
    return tokens;
  }

  let lastIndex = 0;
  TOKEN_REGEX.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = TOKEN_REGEX.exec(remainder)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({
        text: remainder.slice(lastIndex, match.index),
        kind: 'plain',
      });
    }

    const groups = match.groups ?? {};
    let kind: TerminalTokenKind = 'plain';
    if (groups.string) {
      kind = 'string';
    } else if (groups.file || groups.tech) {
      kind = 'type';
    } else if (groups.number) {
      kind = 'number';
    } else if (groups.keyword) {
      kind = 'keyword';
    } else if (groups.operator) {
      kind = 'operator';
    }

    tokens.push({ text: match[0], kind });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < remainder.length) {
    tokens.push({
      text: remainder.slice(lastIndex),
      kind: 'plain',
    });
  }

  return tokens;
}

function buildHighlightedLines(rawLines: readonly string[]): CodeLine[] {
  return rawLines.map(tokenizeTerminalLine);
}

export const CODE_PROFILE_TRACKS: readonly CodeProfileTrack[] = [
  {
    id: 'backend',
    label: 'Backend',
    filename: 'backend.java',
    runningHeader: 'running backend.java',
    technologies: [
      'Java',
      'Python',
      'ASP.NET Core',
      'SQL',
      'React',
      'REST APIs',
      'Git',
    ],
    lines: buildHighlightedLines([
      `${PROMPT}run backend.java`,
      'University  - "Abdullah Gül University" (Computer Engineering)',
      'Status      - "Open to Software Internships & Roles"',
      'Languages   - Java, Python, C#, TypeScript, SQL',
      'Systems     - ASP.NET Core, REST APIs, React, Git',
      'Focus       - "Scalable APIs, OOP & relational databases"',
      PROMPT,
    ]),
  },
  {
    id: 'mobile',
    label: 'Mobile',
    filename: 'mobile.dart',
    runningHeader: 'running mobile.dart',
    technologies: [
      'Flutter',
      'Dart',
      'Firebase',
      'REST APIs',
      'SQL',
      'Android',
      'iOS',
    ],
    lines: buildHighlightedLines([
      `${PROMPT}run mobile.dart`,
      'University  - "Abdullah Gül University" (Computer Engineering)',
      'Status      - "Open to Software Internships & Roles"',
      'Shipped     - "Ascend" (Google Play) & "SafeZone"',
      'Stack       - Flutter, Dart, Firebase, REST APIs, SQL',
      'Focus       - "Fast Android & iOS apps with clean architecture"',
      PROMPT,
    ]),
  },
  {
    id: 'gamedev',
    label: 'Game Dev',
    filename: 'gamedev.gd',
    runningHeader: 'running gamedev.gd',
    technologies: [
      'Godot Engine',
      'GDScript',
      'Python',
      'State Machines',
      '2D & 3D Physics',
    ],
    lines: buildHighlightedLines([
      `${PROMPT}run gamedev.gd`,
      'University  - "Abdullah Gül University" (Computer Engineering)',
      'Status      - "Open to Internships & Indie Game Collabs"',
      'Engine      - Godot Engine (2D & 3D)',
      'Tools       - GDScript, Python, State Machines, Custom Physics',
      'Focus       - "Responsive gameplay loops & interactive mechanics"',
      PROMPT,
    ]),
  },
  {
    id: 'ai',
    label: 'AI / RAG',
    filename: 'rag.py',
    runningHeader: 'running rag.py',
    technologies: [
      'Python',
      'RAG',
      'Embeddings',
      'Local LLMs',
      'SQLite',
      'Streamlit',
    ],
    lines: buildHighlightedLines([
      `${PROMPT}run rag.py`,
      'University  - "Abdullah Gül University" (Computer Engineering)',
      'Status      - "Open to Software Internships & Roles"',
      'Built       - "Device Manual RAG Assistant" — offline PDF Q&A',
      'Stack       - Python, Embeddings, SQLite, Streamlit',
      'Focus       - "Grounded answers, private data & local models"',
      PROMPT,
    ]),
  },
];

export function getProfileTrack(id: ProfileTrackId): CodeProfileTrack {
  return (
    CODE_PROFILE_TRACKS.find((track) => track.id === id) ??
    CODE_PROFILE_TRACKS[0]
  );
}

/**
 * Counts total character positions across all lines (including 1 step per line break).
 */
export function countProfileChars(lines: readonly CodeLine[]): number {
  return lines.reduce((sum, line, idx) => {
    const lineLen = line.reduce((lSum, token) => lSum + token.text.length, 0);
    return sum + lineLen + (idx < lines.length - 1 ? 1 : 0);
  }, 0);
}

export interface RenderedTokenSegment {
  text: string;
  kind: TerminalTokenKind;
  isScrambling: boolean;
}

export interface RenderedCodeLine {
  lineNumber: number;
  segments: RenderedTokenSegment[];
  hasCursor: boolean;
}

function pickScrambleChar(
  globalCharIndex: number,
  scrambleTick: number
): string {
  const seed =
    Math.imul(globalCharIndex + 1, 2654435761) ^
    Math.imul(scrambleTick + 1, 2246822519);
  const idx = (seed >>> 0) % SCRAMBLE_ALPHABET.length;
  return SCRAMBLE_ALPHABET[idx];
}

/**
 * Progressive wave scramble-decode renderer:
 * - Characters at index < settledChars are locked into their true final text.
 * - Characters in [settledChars, settledChars + scrambleWindow) appear right at the writing front
 *   and rapidly cycle through random letters, numbers, and symbols (preserving spaces).
 * - Characters at index >= settledChars + scrambleWindow are not written yet.
 */
export function sliceScrambledProfileLines(
  lines: readonly CodeLine[],
  settledChars: number,
  scrambleWindow: number,
  scrambleTick: number
): RenderedCodeLine[] {
  if (lines.length === 0) return [];

  const totalChars = countProfileChars(lines);
  const clampedSettled = Math.max(0, Math.min(totalChars, settledChars));
  const isComplete = clampedSettled >= totalChars;
  const revealedLimit = isComplete
    ? totalChars
    : Math.min(totalChars, clampedSettled + Math.max(0, scrambleWindow));

  const result: RenderedCodeLine[] = [];
  let cursorPos = 0;

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const lineStart = cursorPos;
    const lineTextLength = line.reduce((sum, token) => sum + token.text.length, 0);

    if (i > 0 && lineStart > revealedLimit) {
      break;
    }

    const segments: RenderedTokenSegment[] = [];
    let localPos = lineStart;

    for (const token of line) {
      let settledBuf = '';
      let scrambleBuf = '';

      const flushSettled = () => {
        if (settledBuf.length > 0) {
          segments.push({ text: settledBuf, kind: token.kind, isScrambling: false });
          settledBuf = '';
        }
      };

      const flushScramble = () => {
        if (scrambleBuf.length > 0) {
          segments.push({ text: scrambleBuf, kind: token.kind, isScrambling: true });
          scrambleBuf = '';
        }
      };

      for (let c = 0; c < token.text.length; c += 1) {
        const ch = token.text[c];
        const pos = localPos + c;

        if (pos >= revealedLimit) {
          break;
        }

        if (pos < clampedSettled || ch === ' ') {
          flushScramble();
          settledBuf += ch;
        } else {
          flushSettled();
          scrambleBuf += pickScrambleChar(pos, scrambleTick);
        }
      }

      flushSettled();
      flushScramble();

      localPos += token.text.length;
      if (localPos >= revealedLimit) {
        break;
      }
    }

    const lineEnd = lineStart + lineTextLength;
    const isLastLine = i === lines.length - 1;
    const hasCursor = isComplete
      ? isLastLine
      : revealedLimit >= lineStart && revealedLimit <= lineEnd;

    result.push({
      lineNumber: i + 1,
      segments,
      hasCursor,
    });

    cursorPos = lineEnd + (isLastLine ? 0 : 1);
  }

  if (result.length > 0 && !result.some((l) => l.hasCursor)) {
    result[result.length - 1].hasCursor = true;
  }

  return result;
}
