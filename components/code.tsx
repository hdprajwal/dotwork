import { highlight, type Language } from '@/lib/highlight';
import { cn } from '@/lib/utils';
import { Copy } from './copy';
import { Rule } from './rule';

export async function Code({
  title,
  code,
  lang = 'tsx',
}: {
  title: string;
  code: string;
  lang?: Language;
}) {
  const lines = await highlight(code.trim(), lang);
  return (
    <section className="min-w-0">
      <Rule value={<Copy text={code} label={title.toLowerCase()} />}>
        <h2>{title}</h2>
      </Rule>
      <div className="crop mt-4 p-4">
        <pre
          tabIndex={0}
          role="region"
          aria-label={title}
          className={cn(
            'max-h-[36rem] overflow-auto leading-relaxed',
            // A command stays ink after its first word
            lang === 'text' && 'wrap-anywhere whitespace-pre-wrap',
            lang === 'bash' && '[--code-token-string:var(--foreground)]'
          )}
        >
          <code>
            {lines.map((tokens, i) => [
              i > 0 && '\n',
              ...tokens.map(({ content, color }, k) =>
                !color || color === 'var(--code-foreground)' ? (
                  content
                ) : (
                  <span key={`${i}-${k}`} style={{ color }}>
                    {content}
                  </span>
                )
              ),
            ])}
          </code>
        </pre>
      </div>
    </section>
  );
}
