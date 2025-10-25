import { Router } from 'express';
import { Job, jobs, userJobCount } from './store';
import { sendModeratorNotification } from './notify';
import axios from 'axios';
import xml2js from 'xml2js';

const router = Router();

// Post a new job
router.post('/', async (req, res) => {
  const { title, description, email } = req.body;
  if (!title || !description || !email) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // Track job count per user
  userJobCount[email] = (userJobCount[email] || 0) + 1;
  const isFirstPost = userJobCount[email] === 1;

  const job: Job = {
    id: jobs.length + 1,
    title,
    description,
    email,
    status: 'pending',
    external: false
  };
  jobs.push(job);

  // Notify moderator if first post
  if (isFirstPost) {
    await sendModeratorNotification(job);
  }

  res.status(201).json(job);
});

// Get all jobs (local + external)
router.get('/', async (req, res) => {
  // Fetch external jobs
  let externalJobs: Job[] = [];
  try {
    const response = await axios.get('https://mrge-group-gmbh.jobs.personio.de/xml');
    console.log('External API response:', response.data.slice(0, 500));
    const parsed = await xml2js.parseStringPromise(response.data);
    const positions = parsed['workzag-jobs']?.position || [];
    console.log('Parsed external jobs:', positions.length);
    externalJobs = positions.map((j: any, idx: number) => ({
      id: 1000 + idx,
      title: j.name?.[0] || '',
      description: j.department?.[0] || '',
      email: '',
      status: 'external',
      external: true,
      link: j.id?.[0] ? `https://mrge-group-gmbh.jobs.personio.de/job/${j.id[0]}` : ''
    }));
  } catch (err) {
    console.error('Error fetching external jobs:', err);
    externalJobs = [];
  }

  console.log('Local jobs count:', jobs.length);
  console.log('External jobs count:', externalJobs.length);
  // Combine local and external jobs
  const allJobs = [...jobs, ...externalJobs];

  if (req.headers.accept?.includes('text/html')) {
    const jobCards = allJobs.map(job => `
      <div style="border:1px solid #ccc;padding:16px;margin:16px 0;border-radius:8px;background:#fafafa;">
        <h2 style="margin:0 0 8px 0;">${job.title}</h2>
        <p style="margin:0 0 8px 0;">${job.description}</p>
        ${job.link ? `<a href='${job.link}' target='_blank' style='color:#007bff;'>View Job</a>` : ''}
        <span style="display:block;margin-top:8px;font-size:12px;color:#888;">${job.external ? 'External' : 'Local'} Job</span>
      </div>
    `).join('');
    res.send(`
      <html>
        <head>
          <title>Job Board</title>
          <meta name="viewport" content="width=device-width,initial-scale=1">
        </head>
        <body style="font-family:sans-serif;max-width:600px;margin:40px auto;padding:16px;">
          <h1 style="text-align:center;">Job Board</h1>
          ${jobCards || '<p>No jobs found.</p>'}
        </body>
      </html>
    `);
  } else {
    res.json(allJobs);
  }
});

export default router;
