export type Job = {
  id: number;
  title: string;
  description: string;
  email: string;
  status: 'pending' | 'approved' | 'spam' | 'external';
  external: boolean;
  link?: string;
};

export const jobs: Job[] = [];
export const userJobCount: Record<string, number> = {};
