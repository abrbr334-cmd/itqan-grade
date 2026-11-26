// Extract only supplied material; never substitute unrelated study advice.
export function localSummary(text: string, level: string = 'medium') {
 const lines = [...new Set(text.split('\n').map(x => x.trim()).filter(Boolean))];
 const content = lines.filter(x => !/^#{1,6}\s/.test(x));
 const keyPoints = content.filter(x => /^[•*\-]|^\d+[.)]/.test(x)).map(x => x.replace(/^[•*\-]\s*/, '').replace(/\*\*/g,''));
 const limit = level === 'short' ? Math.max(1, Math.ceil(content.length * .3)) : Math.max(1, Math.ceil(content.length * .65));
 const summary = level === 'detailed' ? text : content.slice(0,limit).join('\n');
 return { summary, keyPoints: keyPoints.slice(0,level === 'short' ? 3 : 8), terms: [], generatedFlashcards: [], generatedQuiz: [], source: 'local', level };
}
