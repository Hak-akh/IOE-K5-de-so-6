
export const cleanUrl = (url: string | undefined): string | undefined => {
  if (!url) return undefined;
  return url.trim()
    .replace(/\s+/g, '')
    .replace(/res\.ioe\.vnzedu/, 'res.ioe.vn/edu')
    .replace(/res\.ioe\.vii/, 'res.ioe.vn')
    .replace(/res\.ioe\.vm/, 'res.ioe.vn')
    .replace(/Audio\s*mp3/i, 'Audio.mp3')
    .replace(/ImageExam\s*(\d)/, 'ImageExam/$1')
    .replace(/Olympic\s*ExamData/, 'OlympicExamData')
    .replace(/EOlympic\s*ExamData/, 'EOlympic/ExamData')
    .replace(/'/g, '')
    .replace(/Audio-mp3/i, 'Audio.mp3');
};

export const normalizeString = (str: string): string => {
  return str
    ? str.replace(/[.,!?;:'"]/g, '').replace(/\s+/g, ' ').trim().toLowerCase()
    : "";
};
