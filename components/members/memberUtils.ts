export const formatList = (content?: string | string[]): string[] => {
  if (!content) return [];
  if (Array.isArray(content)) return content.filter(Boolean);
  return content.split('\n').map(s => s.trim()).filter(Boolean);
};

export const getRoleLabel = (role?: string) => {
  switch (role) {
    case 'Principal Investigator': return '지도 교수';
    case 'PhD Candidate': return '박사 수료';
    case 'PhD Student': return '박사 과정';
    case 'Master Candidate': return '석사 수료';
    case 'Master Student': return '석사 과정';
    case 'Undergraduate Research Assistant': return '학부 연구생';
    case 'Alumni': return '졸업생';
    default: return role || '';
  }
};
