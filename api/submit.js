const fs = require('fs');

const SUBMISSIONS_FILE = '/tmp/submissions.json';

function getSubmissions() {
  try {
    if (fs.existsSync(SUBMISSIONS_FILE)) {
      return JSON.parse(fs.readFileSync(SUBMISSIONS_FILE, 'utf8'));
    }
  } catch (e) {}
  return [];
}

module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { university, graduation_year, major, gpa, email, resumeFilename } = req.body || {};

  if (!email) return res.status(400).json({ error: 'Missing required fields' });

  const submissions = getSubmissions();
  const entry = {
    id: Date.now(),
    timestamp: new Date().toISOString(),
    university: university || '',
    graduation_year: graduation_year || '',
    major: major || '',
    gpa: gpa || '',
    email: email || '',
    resumeFilename: resumeFilename || 'resume.pdf',
  };

  submissions.unshift(entry);
  fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify(submissions.slice(0, 200)));

  res.status(200).json({ success: true, entry });
};
