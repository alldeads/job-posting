import { Job } from './store';

const MODERATOR_EMAIL = 'moderator@example.com';

export async function sendModeratorNotification(job: Job) {
  const approveLink = `http://localhost:3000/jobs/${job.id}/approve`;
  const spamLink = `http://localhost:3000/jobs/${job.id}/spam`;
  console.log(`Moderator Notification:
        Title: ${job.title}
        Description: ${job.description}
        Approve: ${approveLink}
        Mark as Spam: ${spamLink}`);
}
