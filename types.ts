export interface Member {
  id: string;
  name: string;
  role:
    | 'Principal Investigator'
    | 'PhD Candidate'
    | 'PhD Student'
    | 'Master Candidate'
    | 'Master Student'
    | 'Undergraduate Research Assistant'
    | 'Alumni';
  email?: string;
  imageUrl: string;
  researchInterests?: string[];
  website?: string;
  bio?: string;
  education?: string | string[];
  experience?: string | string[];
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  tags?: string[];
  link?: string;
  doi?: string;
}

export interface NewsItem {
  id: string;
  date: string;
  title: string;
  content: string;
  imageUrl?: string;
  imageUrls?: string[];
}

export interface ResearchArea {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  link?: string;
  fullDescription?: string;
  period?: string;
  objectives?: string[];
  keyTopics?: string[];
  methodology?: string;
  funding?: string;
  principalInvestigator?: string;
  institution?: string;
}