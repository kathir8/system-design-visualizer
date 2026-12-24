const WORDS = /^(import|from|const|let|var|async|await|function|return|for|if|try|catch|throw|new|export|class|private|this|true|false|upstream|server|listen|location|least_conn|ip_hash|stream|weight|proxy_pass|root|try_files|FROM|COPY|EXPOSE)$/

// Just enough colour to read a short sample. Splits a line into [kind, text]:
// c = comment, s = text in quotes, k = keyword or YAML key, '' = plain.
export function paint(line, comment) {
  const parts = line.match(new RegExp(`${comment}.*$|"[^"]*"|'[^']*'|\`[^\`]*\`|^\\s*(?:- )?[\\w.]+:(?= |$)|\\w+|.`, 'g')) ?? []
  return parts.map((p) => [
    p.startsWith(comment) ? 'c'
      : /^(["'`]).*\1$/.test(p) && p.length > 1 ? 's'
      : (comment === '#' && p.length > 1 && p.endsWith(':')) || WORDS.test(p) ? 'k' : '',
    p,
  ])
}
