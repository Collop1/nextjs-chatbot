export default function formatResult(geminiRawResult) {
  if (!geminiRawResult) return document.createElement('div');

  // Create a document fragment to build the formatted result
  const formattedResult = document.createElement('div');
  
  // Split the text into paragraphs
  const paragraphs = geminiRawResult.split('\n\n');
  
  paragraphs.forEach(paragraph => {
    if (paragraph.trim() === '') return;
    
    // Handle code blocks
    if (paragraph.startsWith('```') && paragraph.endsWith('```')) {
      const codeBlock = document.createElement('pre');
      const code = document.createElement('code');
      code.textContent = paragraph.substring(3, paragraph.length - 3).trim();
      codeBlock.appendChild(code);
      formattedResult.appendChild(codeBlock);
      return;
    }
    
    // Handle lists
    if (paragraph.match(/^\s*[\*\-\+]\s/) || paragraph.match(/^\s*\d+\.\s/)) {
      const list = document.createElement(
        paragraph.match(/^\s*\d+\.\s/) ? 'ol' : 'ul'
      );
      
      paragraph.split('\n').forEach(item => {
        if (item.trim() === '') return;
        const listItem = document.createElement('li');
        // Remove list marker (* or - or + or number.)
        listItem.textContent = item.replace(/^\s*[\*\-\+\d+\.]\s/, '');
        list.appendChild(listItem);
      });
      
      formattedResult.appendChild(list);
      return;
    }
    
    // Handle headers
    if (paragraph.startsWith('#')) {
      const level = paragraph.match(/^#+/)[0].length;
      if (level <= 6) {
        const header = document.createElement(`h${level}`);
        header.textContent = paragraph.substring(level).trim();
        formattedResult.appendChild(header);
        return;
      }
    }
    
    // Handle regular paragraphs
    const p = document.createElement('p');
    
    // Process inline formatting (bold, italic, links)
    let text = paragraph;
    
    // Bold: **text** or __text__
    text = text.replace(/\*\*(.*?)\*\*|__(.*?)__/g, (match, p1, p2) => {
      const content = p1 || p2;
      const strong = document.createElement('strong');
      strong.textContent = content;
      p.appendChild(strong);
      return '';
    });
    
    // Italic: *text* or _text_
    text = text.replace(/\*(.*?)\*|_(.*?)_/g, (match, p1, p2) => {
      const content = p1 || p2;
      const em = document.createElement('em');
      em.textContent = content;
      p.appendChild(em);
      return '';
    });
    
    // If there's any remaining text, add it directly
    if (text.trim()) {
      p.textContent = text;
    }
    
    formattedResult.appendChild(p);
  });

  return formattedResult;
}