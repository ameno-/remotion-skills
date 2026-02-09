import React, { useState } from 'react';
import { useCurrentFrame, useVideoConfig, AbsoluteFill } from 'remotion';

// PromptStream - Terminal Animation for Claude Code Installation
// Interview Answers:
// - Title: Claude Code Installation
// - Commands: cd projects, npm install -g @anthropic-ai/claude-code
// - Theme: dark (Tokyo Night)
// - Duration: 10 seconds

const FRAMES = 300;

interface Command {
  input: string;
  output?: string[];
  isError?: boolean;
}

const COMMANDS: Command[] = [
  {
    input: 'cd projects',
    output: [],
  },
  {
    input: 'mkdir ai-assistant',
    output: [],
  },
  {
    input: 'cd ai-assistant',
    output: [],
  },
  {
    input: 'npm install -g @anthropic-ai/claude-code',
    output: [
      'added 142 packages in 3s',
      '',
      '✅ Claude Code installed globally',
    ],
  },
  {
    input: 'claude --version',
    output: ['Claude Code v1.0.4'],
  },
  {
    input: 'claude',
    output: [
      '👋 Hello! I\'m Claude Code.',
      'I\'m here to help you build software.',
      '',
      'How can I help you today?',
    ],
  },
];

const TERMINAL_THEME = {
  bg: '#1a1b26',
  chrome: '#24283b',
  prompt: '#7aa2f7',
  input: '#c0caf5',
  output: '#9ece6a',
  error: '#f7768e',
  comment: '#565f89',
};

const CommandLine: React.FC<{
  command: Command;
  startFrame: number;
  isActive: boolean;
}> = ({ command, startFrame, isActive }) => {
  const frame = useCurrentFrame();
  const TYPING_SPEED = 2;
  
  const typeDuration = command.input.length * TYPING_SPEED;
  const outputDelay = typeDuration + 15;
  
  const charsTyped = Math.max(0, Math.floor((frame - startFrame) / TYPING_SPEED));
  const visibleInput = command.input.slice(0, charsTyped);
  const showCursor = isActive && charsTyped < command.input.length;
  const showOutput = frame >= startFrame + outputDelay;
  
  if (frame < startFrame - 30) return null;
  
  return (
    <div style={{ marginBottom: 4 }}>
      <div>
        <span style={{ color: TERMINAL_THEME.prompt, fontFamily: "'JetBrains Mono', monospace" }}>
          ~/ai-assistant $
        </span>{' '}
        <span style={{ color: TERMINAL_THEME.input, fontFamily: "'JetBrains Mono', monospace" }}>
          {visibleInput}
        </span>
        {showCursor && (
          <span
            style={{
              display: 'inline-block',
              width: 8,
              height: 16,
              background: TERMINAL_THEME.input,
              verticalAlign: 'middle',
              marginLeft: 2,
            }}
          />
        )}
      </div>
      
      {showOutput && command.output?.map((line, i) => (
        <div
          key={i}
          style={{
            color: line.startsWith('✅') ? TERMINAL_THEME.output
              : line.startsWith('👋') ? TERMINAL_THEME.prompt
              : line.startsWith('Error') ? TERMINAL_THEME.error
              : TERMINAL_THEME.output,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 15,
            marginTop: 2,
            marginLeft: 20,
          }}
        >
          {line}
        </div>
      ))}
    </div>
  );
};

const TerminalScene: React.FC = () => {
  const frame = useCurrentFrame();
  
  let currentFrame = 0;
  const commandTimings = COMMANDS.map(cmd => {
    const typeDuration = cmd.input.length * 2;
    const outputDuration = (cmd.output?.length ?? 0) * 6;
    const total = typeDuration + 15 + outputDuration + 20;
    const timing = { start: currentFrame, typeDuration, outputDuration, total };
    currentFrame += total;
    return timing;
  });
  
  const currentCommandIndex = commandTimings.findIndex(
    (t, i) => frame >= t.start && frame < t.start + t.total
  );
  
  return (
    <AbsoluteFill style={{ background: TERMINAL_THEME.bg }}>
      {/* Terminal chrome */}
      <div
        style={{
          height: 36,
          background: TERMINAL_THEME.chrome,
          display: 'flex',
          alignItems: 'center',
          padding: '0 14px',
          gap: 8,
        }}
      >
        <div style={{ display: 'flex', gap: 6 }}>
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f56' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#27c93f' }} />
        </div>
        <div
          style={{
            flex: 1,
            textAlign: 'center',
            color: '#565f89',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12,
          }}
        >
          ~/ai-assistant — zsh
        </div>
      </div>
      
      {/* Terminal body */}
      <div style={{ padding: 24 }}>
        {/* Welcome message at start */}
        {frame > 10 && frame < 80 && (
          <div style={{ marginBottom: 20, color: TERMINAL_THEME.comment, fontFamily: "'JetBrains Mono', monospace", fontSize: 13 }}>
            <span style={{ color: TERMINAL_THEME.prompt }}>➜</span> Install Claude Code globally
          </div>
        )}
        
        {COMMANDS.map((cmd, i) => (
          <CommandLine
            key={i}
            command={cmd}
            startFrame={commandTimings[i].start}
            isActive={i === currentCommandIndex}
          />
        ))}
        
        {/* Blinking cursor at end */}
        {currentFrame > FRAMES - 60 && (
          <div style={{ marginTop: 8 }}>
            <span style={{ color: TERMINAL_THEME.prompt }}>~/ai-assistant $</span>{' '}
            <span
              style={{
                display: 'inline-block',
                width: 8,
                height: 16,
                background: TERMINAL_THEME.input,
                verticalAlign: 'middle',
                animation: 'blink 1s infinite',
              }}
            />
          </div>
        )}
      </div>
      
      {/* Title overlay */}
      <div style={{
        position: 'absolute',
        top: 20,
        right: 40,
        color: '#64748b',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 12,
        opacity: 0.6,
      }}>
        Claude Code
      </div>
    </AbsoluteFill>
  );
};

// Add blink animation
const style = document.createElement('style');
style.textContent = `
  @keyframes blink {
    0%, 50% { opacity: 1; }
    51%, 100% { opacity: 0; }
  }
`;
if (typeof document !== 'undefined') {
  document.head.appendChild(style);
}

export const TerminalSceneComponent: React.FC = () => {
  return <TerminalScene />;
};

export default TerminalSceneComponent;
