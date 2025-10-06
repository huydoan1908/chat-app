'use client';

import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { clsx } from 'clsx';

interface MarkdownRendererProps {
  content: string;
  isCurrentUser?: boolean;
}

export default function MarkdownRenderer({ content, isCurrentUser }: MarkdownRendererProps) {
  return (
    <div className="prose prose-sm max-w-none">
      <ReactMarkdown
        components={{
          p: ({ children }) => <p className="mb-0 last:mb-0">{children}</p>,
          
          strong: ({ children }) => (
            <strong className={clsx(
              'font-semibold',
              isCurrentUser ? 'text-white' : 'text-gray-900'
            )}>
              {children}
            </strong>
          ),
          
          em: ({ children }) => (
            <em className={clsx(
              'italic',
              isCurrentUser ? 'text-white' : 'text-gray-900'
            )}>
              {children}
            </em>
          ),
          
          code: ({ children, className }) => {
            const match = /language-(\w+)/.exec(className || '');
            
            if (match) {
              // Block code with syntax highlighting
              return (
                <div className="my-2">
                  <SyntaxHighlighter
                    language={match[1]}
                    PreTag="div"
                    className="rounded-md text-sm"
                  >
                    {String(children).replace(/\n$/, '')}
                  </SyntaxHighlighter>
                </div>
              );
            } else {
              // Inline code
              return (
                <code
                  className={clsx(
                    'px-1 py-0.5 rounded text-sm font-mono',
                    isCurrentUser
                      ? 'bg-blue-600 text-blue-100'
                      : 'bg-gray-100 text-gray-800'
                  )}
                >
                  {children}
                </code>
              );
            }
          },
          
          pre: ({ children }) => (
            <pre className="my-2 overflow-x-auto">{children}</pre>
          ),
          
          blockquote: ({ children }) => (
            <blockquote className={clsx(
              'border-l-4 pl-4 my-2',
              isCurrentUser
                ? 'border-blue-300 text-blue-100'
                : 'border-gray-300 text-gray-600'
            )}>
              {children}
            </blockquote>
          ),
          
          ul: ({ children }) => (
            <ul className="list-disc list-inside my-2 space-y-1">{children}</ul>
          ),
          
          ol: ({ children }) => (
            <ol className="list-decimal list-inside my-2 space-y-1">{children}</ol>
          ),
          
          li: ({ children }) => (
            <li className="text-sm">{children}</li>
          ),
          
          a: ({ children, href }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={clsx(
                'underline hover:no-underline',
                isCurrentUser
                  ? 'text-blue-200 hover:text-white'
                  : 'text-blue-600 hover:text-blue-800'
              )}
            >
              {children}
            </a>
          ),
          
          h1: ({ children }) => (
            <h1 className="text-lg font-bold my-2">{children}</h1>
          ),
          
          h2: ({ children }) => (
            <h2 className="text-base font-bold my-2">{children}</h2>
          ),
          
          h3: ({ children }) => (
            <h3 className="text-sm font-bold my-2">{children}</h3>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}