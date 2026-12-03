import React from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';

export default function ThemeToggle({ mode, onCycle }) {
  const Icon = mode === 'light' ? Sun : mode === 'dark' ? Moon : Monitor;
  const label = mode === 'light' ? 'Light' : mode === 'dark' ? 'Dark' : 'System';

  return (
    <button
      type="button"
      onClick={onCycle}
      title={`Theme: ${label} (click to switch)`}
      aria-label={`Theme: ${label}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '5px 10px',
        borderRadius: 8,
        border: '1px solid var(--border)',
        background: 'var(--bg-elevated)',
        color: 'var(--text)',
        fontSize: 12,
        fontWeight: 600,
        cursor: 'pointer'
      }}
    >
      <Icon size={14} />
      <span>{label}</span>
    </button>
  );
}
