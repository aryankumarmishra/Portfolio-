export type Photo = { src: string; caption: string; width: number; height: number }
export type Achievement = {
  title: string; organization?: string; date?: string; description?: string;
  category: 'Hackathons' | 'Competitions' | 'Academic achievements' | 'Project milestones' | 'Open source' | 'Leadership' | 'Event participation' | 'Awards';
  verified: boolean; photos?: Photo[]; certificate?: string; team?: string; verification?: string; result?: string;
}
export const achievements: Achievement[] = [
  { title: 'HackMatrix 2026', category: 'Hackathons', team: 'Team Binary Duo', verified: false },
  { title: 'Team Binary Duo', category: 'Project milestones', description: 'Led Binary Duo on the Sahayak AI resource coordination prototype with teammate Sweta Raj.', team: 'Binary Duo', verified: true, verification: 'https://github.com/aryankumarmishra/Sahayak-AI#-team' },
]
export const gallery: Photo[] = []
