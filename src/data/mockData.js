export const currentUser = {
  id: 'STU-2024-0847',
  name: 'Sarah Mitchell',
  email: 'sarah.mitchell@student.university.edu',
  studentId: '2024001847',
  faculty: 'Faculty of Engineering',
  department: 'Computer Science',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  role: 'student',
  joinedAt: '2024-09-01',
}

export const adminUser = {
  id: 'ADM-001',
  name: 'Dr. James Chen',
  email: 'james.chen@university.edu',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
  role: 'admin',
  department: 'IT Support',
}

export const tickets = [
  {
    id: 'TKT-2025-0142',
    subject: 'Cannot access LMS portal after password reset',
    department: 'it',
    priority: 'high',
    status: 'in_progress',
    createdAt: '2025-05-28T09:15:00',
    updatedAt: '2025-05-29T14:30:00',
    description: 'I reset my password yesterday but still cannot log into the LMS. Getting error 403.',
    assignedTo: 'Michael Torres',
    tags: ['lms', 'login', 'password'],
    estimatedResponse: '4 hours',
    studentEmail: 'sarah.mitchell@student.university.edu',
    attachments: [{ name: 'error-screenshot.png', size: '245 KB' }],
    messages: [
      { id: 1, sender: 'Sarah Mitchell', role: 'student', content: 'I reset my password yesterday but still cannot log into the LMS.', timestamp: '2025-05-28T09:15:00', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
      { id: 2, sender: 'Michael Torres', role: 'admin', content: 'Thank you for reporting this. I have cleared your session cache. Please try logging in again with your new credentials.', timestamp: '2025-05-28T11:45:00', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael' },
      { id: 3, sender: 'Sarah Mitchell', role: 'student', content: 'Still getting the same error. I attached a screenshot.', timestamp: '2025-05-29T08:20:00', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
    ],
    timeline: [
      { status: 'open', label: 'Ticket Created', date: '2025-05-28T09:15:00', completed: true },
      { status: 'in_progress', label: 'Assigned to IT Support', date: '2025-05-28T10:00:00', completed: true },
      { status: 'pending', label: 'Awaiting Student Response', date: '2025-05-29T08:20:00', completed: true },
      { status: 'resolved', label: 'Resolved', date: null, completed: false },
    ],
    activityLog: [
      { action: 'Ticket created', user: 'Sarah Mitchell', time: '2025-05-28T09:15:00' },
      { action: 'Assigned to Michael Torres', user: 'System', time: '2025-05-28T10:00:00' },
      { action: 'Status changed to In Progress', user: 'Michael Torres', time: '2025-05-28T10:05:00' },
      { action: 'Attachment added', user: 'Sarah Mitchell', time: '2025-05-29T08:20:00' },
    ],
  },
  {
    id: 'TKT-2025-0138',
    subject: 'Request for transcript verification letter',
    department: 'academic',
    priority: 'medium',
    status: 'pending',
    createdAt: '2025-05-27T14:20:00',
    updatedAt: '2025-05-28T16:00:00',
    description: 'Need an official transcript verification letter for internship application.',
    assignedTo: 'Lisa Park',
    tags: ['transcript', 'verification'],
    estimatedResponse: '2-3 business days',
    studentEmail: 'sarah.mitchell@student.university.edu',
    attachments: [],
    messages: [],
    timeline: [],
    activityLog: [],
  },
  {
    id: 'TKT-2025-0135',
    subject: 'Tuition payment not reflected in student portal',
    department: 'finance',
    priority: 'urgent',
    status: 'open',
    createdAt: '2025-05-26T11:00:00',
    updatedAt: '2025-05-26T11:00:00',
    description: 'Made payment 3 days ago via bank transfer but portal still shows outstanding balance.',
    assignedTo: null,
    tags: ['payment', 'tuition'],
    estimatedResponse: '24 hours',
    studentEmail: 'sarah.mitchell@student.university.edu',
    attachments: [{ name: 'payment-receipt.pdf', size: '128 KB' }],
    messages: [],
    timeline: [],
    activityLog: [],
  },
  {
    id: 'TKT-2025-0129',
    subject: 'Dormitory room AC not working',
    department: 'facilities',
    priority: 'high',
    status: 'resolved',
    createdAt: '2025-05-20T08:30:00',
    updatedAt: '2025-05-22T17:00:00',
    description: 'Air conditioning unit in Room 412B has stopped working since Monday.',
    assignedTo: 'Robert Kim',
    tags: ['dormitory', 'maintenance'],
    estimatedResponse: '48 hours',
    studentEmail: 'sarah.mitchell@student.university.edu',
    attachments: [],
    messages: [],
    timeline: [],
    activityLog: [],
  },
  {
    id: 'TKT-2025-0124',
    subject: 'Library database access for research project',
    department: 'library',
    priority: 'low',
    status: 'closed',
    createdAt: '2025-05-15T10:00:00',
    updatedAt: '2025-05-18T09:00:00',
    description: 'Need extended access to IEEE Xplore for final year project.',
    assignedTo: 'Emma Wilson',
    tags: ['library', 'research'],
    estimatedResponse: '1 week',
    studentEmail: 'sarah.mitchell@student.university.edu',
    attachments: [],
    messages: [],
    timeline: [],
    activityLog: [],
  },
  {
    id: 'TKT-2025-0118',
    subject: 'Student club registration approval',
    department: 'student',
    priority: 'medium',
    status: 'in_progress',
    createdAt: '2025-05-12T13:45:00',
    updatedAt: '2025-05-25T10:30:00',
    description: 'Submitted club registration form 2 weeks ago, awaiting approval.',
    assignedTo: 'Anna Rodriguez',
    tags: ['club', 'registration'],
    estimatedResponse: '5 business days',
    studentEmail: 'sarah.mitchell@student.university.edu',
    attachments: [],
    messages: [],
    timeline: [],
    activityLog: [],
  },
]

export const dashboardStats = {
  totalTickets: 24,
  pendingTickets: 6,
  resolvedTickets: 16,
  avgResponseTime: '4.2 hrs',
}

export const statusDistribution = [
  { name: 'Open', value: 4, color: '#3B82F6' },
  { name: 'In Progress', value: 6, color: '#6366F1' },
  { name: 'Pending', value: 3, color: '#F59E0B' },
  { name: 'Resolved', value: 8, color: '#10B981' },
  { name: 'Closed', value: 3, color: '#94A3B8' },
]

export const monthlyActivity = [
  { month: 'Jan', tickets: 12 },
  { month: 'Feb', tickets: 18 },
  { month: 'Mar', tickets: 15 },
  { month: 'Apr', tickets: 22 },
  { month: 'May', tickets: 24 },
  { month: 'Jun', tickets: 8 },
]

export const departmentStats = [
  { department: 'IT Support', count: 45, percentage: 28 },
  { department: 'Academic Affairs', count: 32, percentage: 20 },
  { department: 'Finance', count: 28, percentage: 17 },
  { department: 'Student Affairs', count: 22, percentage: 14 },
  { department: 'Library', count: 18, percentage: 11 },
  { department: 'Facilities', count: 16, percentage: 10 },
]

export const notifications = [
  { id: 1, title: 'Ticket Updated', message: 'TKT-2025-0142 status changed to In Progress', time: '2 min ago', read: false, type: 'info' },
  { id: 2, title: 'New Reply', message: 'Michael Torres replied to your ticket', time: '1 hour ago', read: false, type: 'message' },
  { id: 3, title: 'Ticket Resolved', message: 'TKT-2025-0129 has been marked as resolved', time: '3 hours ago', read: true, type: 'success' },
  { id: 4, title: 'Reminder', message: 'Please respond to TKT-2025-0138', time: '1 day ago', read: true, type: 'warning' },
  { id: 5, title: 'System Update', message: 'Scheduled maintenance on June 1st', time: '2 days ago', read: true, type: 'info' },
]

export const testimonials = [
  { name: 'Alex Thompson', role: 'Computer Science, Year 3', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex', text: 'UniDesk made getting IT support so much faster. I submitted a ticket at midnight and had a response by morning.', rating: 5 },
  { name: 'Maria Santos', role: 'Business Administration, Year 2', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria', text: 'The tracking feature is amazing. I always know exactly where my request stands without visiting multiple offices.', rating: 5 },
  { name: 'David Kim', role: 'Mechanical Engineering, Year 4', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David', text: 'Finally a unified system for all university departments. No more running between buildings for simple requests.', rating: 5 },
]

export const faqs = [
  { q: 'How do I submit a new ticket?', a: 'Click "Submit Ticket" from the landing page or dashboard, fill in the form with your issue details, select the appropriate department, and submit. You will receive a ticket ID for tracking.' },
  { q: 'How long does it take to get a response?', a: 'Response times vary by department and priority. Urgent tickets are typically addressed within 24 hours, while standard requests may take 2-5 business days.' },
  { q: 'Can I attach files to my ticket?', a: 'Yes, you can attach screenshots, documents, and other files up to 10MB each when submitting or replying to a ticket.' },
  { q: 'How do I track my ticket status?', a: 'Use the "Track Ticket" page with your ticket ID and student email, or view all your tickets in the student dashboard.' },
]

export const adminStats = {
  totalTickets: 1247,
  openTickets: 89,
  resolvedToday: 34,
  avgResolutionTime: '6.8 hrs',
  satisfactionRate: 94.2,
  activeStaff: 24,
}

export const staffMembers = [
  { id: 1, name: 'Michael Torres', department: 'IT Support', tickets: 23, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael' },
  { id: 2, name: 'Lisa Park', department: 'Academic Affairs', tickets: 18, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa' },
  { id: 3, name: 'Robert Kim', department: 'Facilities', tickets: 15, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Robert' },
  { id: 4, name: 'Emma Wilson', department: 'Library', tickets: 12, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma' },
]

export const recentActivity = [
  { action: 'Ticket TKT-2025-0142 assigned to Michael Torres', time: '2 min ago', type: 'assignment' },
  { action: 'New ticket from john.doe@student.university.edu', time: '15 min ago', type: 'new' },
  { action: 'TKT-2025-0129 marked as resolved', time: '1 hour ago', type: 'resolved' },
  { action: 'Department "Finance" settings updated', time: '2 hours ago', type: 'settings' },
  { action: 'Staff member Anna Rodriguez added', time: '3 hours ago', type: 'staff' },
]

export const calendarEvents = [
  { id: 1, title: 'TKT-0142 Follow-up', date: '2025-05-30', type: 'followup' },
  { id: 2, title: 'TKT-0138 Deadline', date: '2025-05-31', type: 'deadline' },
  { id: 3, title: 'TKT-0135 Review', date: '2025-06-02', type: 'review' },
]

export const landingStats = [
  { label: 'Tickets Resolved', value: '12,400+', icon: 'CheckCircle' },
  { label: 'Active Students', value: '8,500+', icon: 'Users' },
  { label: 'Departments', value: '6', icon: 'Building2' },
  { label: 'Avg Response', value: '< 5 hrs', icon: 'Clock' },
]
