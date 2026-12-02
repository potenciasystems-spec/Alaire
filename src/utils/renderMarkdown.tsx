import React from 'react';

export function renderInlineFormatting(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-light-on-surface dark:text-dark-on-surface">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function renderMarkdownBlocks(markdown: string): React.ReactNode[] {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];
  let keyCounter = 0;

  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push(
        <ul
          key={`list-${keyCounter++}`}
          className="list-disc pl-6 space-y-2 text-light-on-surface-variant dark:text-dark-on-surface-variant my-4"
        >
          {listItems.map((item, i) => (
            <li key={i}>{renderInlineFormatting(item)}</li>
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      flushList();
      continue;
    }

    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      listItems.push(trimmed.slice(2));
      continue;
    }

    flushList();

    if (trimmed.startsWith('## ')) {
      blocks.push(
        <h3
          key={`h2-${keyCounter++}`}
          className="font-headline text-xl font-bold text-light-primary dark:text-white mt-7 mb-3 text-balance"
        >
          {trimmed.slice(3)}
        </h3>
      );
    } else if (trimmed.startsWith('### ')) {
      blocks.push(
        <h4
          key={`h3-${keyCounter++}`}
          className="font-headline text-lg font-bold text-light-primary dark:text-white mt-6 mb-2 text-balance"
        >
          {trimmed.slice(4)}
        </h4>
      );
    } else if (trimmed.startsWith('> ')) {
      blocks.push(
        <blockquote
          key={`quote-${keyCounter++}`}
          className="my-6 py-4 border-y border-light-outline-variant dark:border-dark-outline-variant text-lg italic text-light-on-surface dark:text-dark-on-surface"
        >
          {renderInlineFormatting(trimmed.slice(2))}
        </blockquote>
      );
    } else {
      blocks.push(
        <p
          key={`p-${keyCounter++}`}
          className="text-light-on-surface-variant dark:text-dark-on-surface-variant my-4"
        >
          {renderInlineFormatting(trimmed)}
        </p>
      );
    }
  }

  flushList();
  return blocks;
}
