// dummy data

const emails = [
  {
    id: 1,
    sender: 'Project Supervisor',
    subject: 'Draft submission reminder',
    preview: 'Please make sure your draft report is uploaded before Friday noon.',
    priority: 'High',
    time: '9:10 AM',
    unread: true,
  },
  {
    id: 2,
    sender: 'HR Team',
    subject: 'Interview availability request',
    preview: 'Could you share your availability for an online interview next week?',
    priority: 'High',
    time: '8:40 AM',
    unread: true,
  },
  {
    id: 3,
    sender: 'Design Module Group',
    subject: 'Figma feedback notes',
    preview: 'We added comments to the dashboard and task management layout.',
    priority: 'Medium',
    time: 'Yesterday',
    unread: false,
  },
  {
    id: 4,
    sender: 'Campus Admin',
    subject: 'System maintenance notice',
    preview: 'The student portal will be unavailable this Sunday from 2 AM to 6 AM.',
    priority: 'Low',
    time: 'Yesterday',
    unread: false,
  },
  {
    id: 5,
    sender: 'Teammate',
    subject: 'Meeting summary and next steps',
    preview: 'Here is a short summary of what we discussed and the next actions.',
    priority: 'Medium',
    time: 'Monday',
    unread: true,
  },
]

export default emails