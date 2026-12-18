// Renders simple formatted text from the AI or from articles:
//   "## Heading"      -> heading
//   "- item" / "* item" / "1. item" -> list item
//   "**bold**"        -> bold text
//   blank line        -> new paragraph

function renderInline(text) {
  // Split on **bold** parts and wrap them in <strong>
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part
  );
}

function FormattedText({ text = '' }) {
  const lines = text.replace(/\r/g, '').split('\n');
  const blocks = [];
  let list = null;

  lines.forEach((raw) => {
    const line = raw.trim();
    const bullet = line.match(/^([-*•]|\d+[.)])\s+(.*)/);

    if (bullet) {
      const ordered = /\d/.test(bullet[1]);
      if (!list || list.ordered !== ordered) {
        list = { type: 'list', ordered, items: [] };
        blocks.push(list);
      }
      list.items.push(bullet[2]);
      return;
    }
    list = null;
    if (!line) return;
    if (line.startsWith('#')) blocks.push({ type: 'heading', text: line.replace(/^#+\s*/, '') });
    else blocks.push({ type: 'p', text: line });
  });

  return (
    <div className="formatted-text">
      {blocks.map((b, i) => {
        if (b.type === 'heading') return <h3 key={i}>{renderInline(b.text)}</h3>;
        if (b.type === 'list') {
          const ListTag = b.ordered ? 'ol' : 'ul';
          return (
            <ListTag key={i}>
              {b.items.map((item, j) => (
                <li key={j}>{renderInline(item)}</li>
              ))}
            </ListTag>
          );
        }
        return <p key={i}>{renderInline(b.text)}</p>;
      })}
    </div>
  );
}

export default FormattedText;
