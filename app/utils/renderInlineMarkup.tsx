import { ReactNode } from "react";

export function renderInlineMarkup(content: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let buffer = "";
  let isBold = false;
  let isItalic = false;
  let key = 0;

  const pushBuffer = () => {
    if (!buffer) return;

    if (isBold && isItalic) {
      nodes.push(
        <strong key={key++}>
          <em>{buffer}</em>
        </strong>
      );
    } else if (isBold) {
      nodes.push(<strong key={key++}>{buffer}</strong>);
    } else if (isItalic) {
      nodes.push(<em key={key++}>{buffer}</em>);
    } else {
      nodes.push(<span key={key++}>{buffer}</span>);
    }

    buffer = "";
  };

  let i = 0;
  while (i < content.length) {
    const char = content[i];

    // Escape sequence: \* should render as plain '*'
    if (char === "\\" && content[i + 1] === "*") {
      buffer += "*";
      i += 2;
      continue;
    }

    if (char !== "*") {
      buffer += char;
      i += 1;
      continue;
    }

    let starCount = 0;
    while (content[i + starCount] === "*") {
      starCount += 1;
    }
    i += starCount;

    while (starCount > 0) {
      pushBuffer();

      if (starCount >= 3) {
        isBold = !isBold;
        isItalic = !isItalic;
        starCount -= 3;
      } else if (starCount === 2) {
        isBold = !isBold;
        starCount -= 2;
      } else {
        isItalic = !isItalic;
        starCount -= 1;
      }
    }
  }

  pushBuffer();
  return nodes;
}
