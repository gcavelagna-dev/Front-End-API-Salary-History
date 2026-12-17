export const jobRoles = [
  { value: 'INTERN_BACKEND_DEVELOPER', label: 'Intern Back-End Developer', department: 'Back-End', seniority: 'Intern' },
  { value: 'JUNIOR_BACKEND_DEVELOPER', label: 'Junior Back-End Developer', department: 'Back-End', seniority: 'Junior' },
  { value: 'MID_BACKEND_DEVELOPER', label: 'Mid-Level Back-End Developer', department: 'Back-End', seniority: 'Mid-Level' },
  { value: 'SENIOR_BACKEND_DEVELOPER', label: 'Senior Back-End Developer', department: 'Back-End', seniority: 'Senior' },
  { value: 'INTERN_FRONTEND_DEVELOPER', label: 'Intern Front-End Developer', department: 'Front-End', seniority: 'Intern' },
  { value: 'JUNIOR_FRONTEND_DEVELOPER', label: 'Junior Front-End Developer', department: 'Front-End', seniority: 'Junior' },
  { value: 'MID_FRONTEND_DEVELOPER', label: 'Mid-Level Front-End Developer', department: 'Front-End', seniority: 'Mid-Level' },
  { value: 'SENIOR_FRONTEND_DEVELOPER', label: 'Senior Front-End Developer', department: 'Front-End', seniority: 'Senior' },
  { value: 'JUNIOR_FULLSTACK_DEVELOPER', label: 'Junior Full Stack Developer', department: 'Full Stack', seniority: 'Junior' },
  { value: 'MID_FULLSTACK_DEVELOPER', label: 'Mid-Level Full Stack Developer', department: 'Full Stack', seniority: 'Mid-Level' },
  { value: 'SENIOR_FULLSTACK_DEVELOPER', label: 'Senior Full Stack Developer', department: 'Full Stack', seniority: 'Senior' },
  { value: 'SOFTWARE_ENGINEER', label: 'Software Engineer', department: 'Software Engineering', seniority: 'Mid-Level' },
  { value: 'SENIOR_SOFTWARE_ENGINEER', label: 'Senior Software Engineer', department: 'Software Engineering', seniority: 'Senior' },
  { value: 'STAFF_ENGINEER', label: 'Staff Software Engineer', department: 'Software Engineering', seniority: 'Staff' },
  { value: 'SOFTWARE_ARCHITECT', label: 'Software Architect', department: 'Architecture', seniority: 'Specialist' },
  { value: 'TECH_LEAD', label: 'Tech Lead', department: 'Leadership', seniority: 'Lead' },
  { value: 'ENGINEERING_MANAGER', label: 'Engineering Manager', department: 'Management', seniority: 'Manager' },
  { value: 'DEVOPS_ENGINEER', label: 'DevOps Engineer', department: 'Infrastructure', seniority: 'Mid-Level' },
  { value: 'CLOUD_AWS_ENGINEER', label: 'Cloud AWS Engineer', department: 'Cloud', seniority: 'Mid-Level' },
  { value: 'DATA_ENGINEER', label: 'Data Engineer', department: 'Data', seniority: 'Mid-Level' },
  { value: 'QA_ENGINEER', label: 'QA Engineer', department: 'Quality Assurance', seniority: 'Mid-Level' },
  { value: 'SECURITY_ENGINEER', label: 'Information Security Engineer', department: 'Security', seniority: 'Mid-Level' },
  { value: 'IT_SUPPORT_ANALYST', label: 'IT Support Analyst', department: 'Support', seniority: 'Junior' },
]

export function formatJobRole(value) {
  const role = jobRoles.find(({ value: roleValue }) => roleValue === value)
  if (role) return role.label
  if (typeof value !== 'string') return ''
  return value.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase())
}
