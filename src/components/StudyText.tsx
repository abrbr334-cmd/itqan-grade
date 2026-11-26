import React from 'react';
export function StudyText({ text }: { text: string }) {
  const inline = (s: string) => s.split(/(\*\*.*?\*\*)/g).map((part, i) => part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part);
  return <div className="space-y-3 leading-loose">{text.split('\n').map((line, i) => /^#{1,6}\s/.test(line) ? <h3 key={i} className="font-bold text-lg">{inline(line.replace(/^#{1,6}\s/, ''))}</h3> : <p key={i}>{inline(line)}</p>)}</div>;
}
