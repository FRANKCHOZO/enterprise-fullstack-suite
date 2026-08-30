const express = require('express');
const cors = require('cors');
const { body, validationResult } = require('express-validator');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let projects = [
  { id: 1, name: 'E-Commerce Platform Redesign', client: 'Retail Corp', status: 'In Progress', budget: 4500, tech: 'React, Node.js' },
  { id: 2, name: 'QA E2E Test Suite Setup', client: 'Fintech Ltd', status: 'Completed', budget: 2800, tech: 'Playwright, TypeScript' },
  { id: 3, name: 'REST API Microservice Migration', client: 'Logistics Co', status: 'Pending', budget: 3200, tech: 'Express, MySQL' }
];

app.get('/api/v1/projects', (req, res) => {
  res.status(200).json({
    success: true,
    count: projects.length,
    data: projects
  });
});

app.post(
  '/api/v1/projects',
  [
    body('name').notEmpty().withMessage('Project name is required'),
    body('client').notEmpty().withMessage('Client name is required'),
    body('budget').isNumeric().withMessage('Budget must be a valid number')
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { name, client, status, budget, tech } = req.body;
    const newProject = {
      id: projects.length + 1,
      name,
      client,
      status: status || 'Pending',
      budget: Number(budget),
      tech: tech || 'React, Express'
    };

    projects.push(newProject);
    return res.status(201).json({ success: true, data: newProject });
  }
);

app.delete('/api/v1/projects/:id', (req, res) => {
  const { id } = req.params;
  const projectIndex = projects.findIndex(p => p.id === parseInt(id));

  if (projectIndex === -1) {
    return res.status(404).json({ success: false, message: 'Project not found' });
  }

  projects.splice(projectIndex, 1);
  return res.status(200).json({ success: true, message: 'Project deleted successfully' });
});

app.listen(PORT, () => {
  console.log(`[Enterprise Backend] Running on http://localhost:${PORT}`);
});