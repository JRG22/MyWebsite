export interface Entry {
  title: string
  organization: string
  period: string
  description: string
}

export interface CvData {
  name: string
  role: string
  email: string
  phone: string
  location: string
  website: string
  summary: string
  experience: Entry[]
  education: Entry[]
  skills: string[]
  languages: string[]
}

export const initialCv: CvData = {
  name: 'Your Name',
  role: 'Your professional title',
  email: 'your@email.com',
  phone: '+00 000 000 000',
  location: 'City, Country',
  website: '',
  summary: 'Write a short introduction about your professional background, key strengths, and the kind of opportunity you are looking for.',
  experience: [
    {
      title: 'Job title',
      organization: 'Company name',
      period: 'Start date – Present',
      description: 'Describe your main responsibilities and highlight a measurable achievement.',
    },
    {
      title: 'Previous job title',
      organization: 'Company name',
      period: 'Start date – End date',
      description: 'Summarize your contributions and the impact of your work.',
    },
  ],
  education: [
    {
      title: 'Degree or qualification',
      organization: 'School or university',
      period: 'Graduation year',
      description: '',
    },
  ],
  skills: ['Skill or tool', 'Skill or tool', 'Skill or tool', 'Skill or tool'],
  languages: ['Language · Level', 'Language · Level'],
}

export function copyCv(cv: CvData): CvData {
  return JSON.parse(JSON.stringify(cv)) as CvData
}
