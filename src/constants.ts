import { UseCase } from './types';

export const DEPARTMENTS = [
  'Human Resources',
  'Information Technology',
  'Marketing',
  'Sales',
  'Finance',
  'Operations',
  'Customer Support'
];

export const SEED_USE_CASES: Partial<UseCase>[] = [
  // HR
  {
    title: 'AI Resume Screening Assistant',
    department: 'Human Resources',
    description: 'AI tool that scans resumes and ranks candidates based on job fit, required skills, and experience.',
    painPoint: 'HR teams spend excessive time manually reviewing large volumes of resumes.',
    benefit: 'Faster hiring cycles and improved recruiter productivity.',
    kpis: ['Time-to-hire', 'Recruiter productivity', 'Candidate screening turnaround time'],
    complexity: 'Low'
  },
  {
    title: 'Employee FAQ Chatbot',
    department: 'Human Resources',
    description: 'Internal AI chatbot that answers common HR questions regarding leave policies, benefits, payroll schedules, and onboarding.',
    painPoint: 'HR receives repetitive inquiries that consume administrative time.',
    benefit: 'Reduced HR workload and improved employee experience.',
    kpis: ['HR ticket volume', 'Employee response time', 'Employee satisfaction'],
    complexity: 'Low'
  },
  {
    title: 'AI-Assisted Job Description Generator',
    department: 'Human Resources',
    description: 'AI system that drafts job descriptions tailored to required competencies and role expectations.',
    painPoint: 'Creating consistent and well-written job postings is time-consuming.',
    benefit: 'Faster job posting creation with improved consistency.',
    kpis: ['Job posting turnaround time', 'Applicant quality', 'Recruiter efficiency'],
    complexity: 'Low'
  },
  // IT
  {
    title: 'AI Helpdesk Ticket Triage',
    department: 'Information Technology',
    description: 'AI automatically categorizes, prioritizes, and routes IT support tickets.',
    painPoint: 'Manual ticket sorting delays issue resolution.',
    benefit: 'Faster response times and better ticket management.',
    kpis: ['Average resolution time', 'SLA compliance', 'Helpdesk productivity'],
    complexity: 'Medium'
  },
  {
    title: 'AI Knowledge Base Search Assistant',
    department: 'Information Technology',
    description: 'Conversational AI that helps employees search internal IT documentation and troubleshooting guides.',
    painPoint: 'Employees struggle to locate accurate technical documentation.',
    benefit: 'Reduced repetitive support requests and improved self-service.',
    kpis: ['Ticket deflection rate', 'First-contact resolution', 'Employee productivity'],
    complexity: 'Low'
  },
  // Marketing
  {
    title: 'AI Content Drafting Assistant',
    department: 'Marketing',
    description: 'AI generates first drafts for social media posts, blogs, email campaigns, and ad copy.',
    painPoint: 'Marketing teams spend excessive time creating repetitive content.',
    benefit: 'Increased content production speed and reduced creative bottlenecks.',
    kpis: ['Content output volume', 'Campaign turnaround time', 'Engagement rate'],
    complexity: 'Low'
  },
  {
    title: 'AI Social Media Sentiment Analysis',
    department: 'Marketing',
    description: 'AI analyzes customer comments and reviews to identify sentiment trends.',
    painPoint: 'Manual monitoring of brand sentiment is inconsistent and slow.',
    benefit: 'Faster response to customer feedback and reputation issues.',
    kpis: ['Brand sentiment score', 'Customer engagement', 'Response time'],
    complexity: 'Medium'
  },
  {
    title: 'AI Email Personalization Engine',
    department: 'Marketing',
    description: 'AI tailors email subject lines and content based on customer behavior.',
    painPoint: 'Generic email campaigns produce lower engagement.',
    benefit: 'Higher open rates and improved campaign effectiveness.',
    kpis: ['Open rate', 'Click-through rate', 'Conversion rate'],
    complexity: 'Medium'
  },
  // Sales
  {
    title: 'AI Lead Scoring Tool',
    department: 'Sales',
    description: 'AI predicts which leads are most likely to convert based on historical sales data.',
    painPoint: 'Sales teams spend time pursuing low-quality leads.',
    benefit: 'Better prioritization and improved conversion efficiency.',
    kpis: ['Conversion rate', 'Sales cycle length', 'Sales productivity'],
    complexity: 'Medium'
  },
  {
    title: 'AI Sales Call Summarizer',
    department: 'Sales',
    description: 'AI summarizes sales calls and extracts action items automatically.',
    painPoint: 'Sales representatives spend time writing meeting notes manually.',
    benefit: 'More selling time and improved CRM documentation quality.',
    kpis: ['CRM update compliance', 'Sales productivity', 'Follow-up speed'],
    complexity: 'Low'
  },
  {
    title: 'AI Proposal Draft Generator',
    department: 'Sales',
    description: 'AI generates proposal drafts using templates and customer requirements.',
    painPoint: 'Proposal preparation is repetitive and time-intensive.',
    benefit: 'Faster proposal turnaround and greater consistency.',
    kpis: ['Proposal turnaround time', 'Win rate', 'Sales efficiency'],
    complexity: 'Low'
  },
  // Finance
  {
    title: 'AI Invoice Data Extraction',
    department: 'Finance',
    description: 'AI extracts invoice information and auto-populates accounting systems.',
    painPoint: 'Manual invoice encoding is slow and prone to errors.',
    benefit: 'Reduced processing time and improved accuracy.',
    kpis: ['Invoice processing time', 'Encoding accuracy', 'Accounts payable efficiency'],
    complexity: 'Medium'
  },
  {
    title: 'AI Expense Audit Assistant',
    department: 'Finance',
    description: 'AI flags unusual or non-compliant employee expense claims.',
    painPoint: 'Manual auditing is labor-intensive and inconsistent.',
    benefit: 'Faster auditing and reduced compliance risk.',
    kpis: ['Audit cycle time', 'Policy compliance rate', 'Fraud detection rate'],
    complexity: 'Medium'
  },
  {
    title: 'AI Financial Report Summarizer',
    department: 'Finance',
    description: 'AI converts financial reports into executive summaries with key insights.',
    painPoint: 'Finance teams spend time preparing management summaries.',
    benefit: 'Faster reporting and improved executive understanding.',
    kpis: ['Reporting turnaround time', 'Management reporting quality', 'Analyst productivity'],
    complexity: 'Low'
  },
  // Operations
  {
    title: 'AI Demand Forecasting Assistant',
    department: 'Operations',
    description: 'AI predicts short-term demand trends using historical sales and operational data.',
    painPoint: 'Manual forecasting often leads to overstocking or shortages.',
    benefit: 'Improved inventory planning and resource allocation.',
    kpis: ['Forecast accuracy', 'Inventory turnover', 'Stockout rate'],
    complexity: 'Medium'
  },
  {
    title: 'AI SOP Search Assistant',
    department: 'Operations',
    description: 'AI chatbot that helps employees quickly retrieve operational procedures and guidelines.',
    painPoint: 'Employees waste time searching for SOP documents.',
    benefit: 'Faster task execution and better process compliance.',
    kpis: ['Employee productivity', 'Process compliance', 'Training time'],
    complexity: 'Low'
  },
  {
    title: 'AI Incident Report Analyzer',
    department: 'Operations',
    description: 'AI analyzes operational incidents to identify recurring issues and root causes.',
    painPoint: 'Incident reviews are manual and reactive.',
    benefit: 'Faster identification of operational risks and improvement opportunities.',
    kpis: ['Incident frequency', 'Downtime', 'Corrective action closure time'],
    complexity: 'Medium'
  },
  // Customer Support
  {
    title: 'AI Customer Support Chatbot',
    department: 'Customer Support',
    description: 'AI chatbot handles common customer inquiries such as order status, FAQs, and account concerns.',
    painPoint: 'Support teams are overloaded with repetitive tickets.',
    benefit: 'Faster response times and reduced support workload.',
    kpis: ['First response time', 'Ticket volume', 'Customer satisfaction'],
    complexity: 'Low'
  },
  {
    title: 'AI Ticket Summarization Tool',
    department: 'Customer Support',
    description: 'AI summarizes lengthy customer conversations for support agents.',
    painPoint: 'Agents spend time reading long ticket histories.',
    benefit: 'Faster case handling and improved agent efficiency.',
    kpis: ['Average handling time', 'Agent productivity', 'Resolution speed'],
    complexity: 'Low'
  },
  {
    title: 'AI Voice-of-Customer Analyzer',
    department: 'Customer Support',
    description: 'AI analyzes customer feedback, complaints, and surveys to identify recurring themes.',
    painPoint: 'Customer feedback is fragmented across channels.',
    benefit: 'Better visibility into customer pain points and service improvements.',
    kpis: ['Customer satisfaction score (CSAT)', 'Net Promoter Score (NPS)', 'Complaint resolution trends'],
    complexity: 'Medium'
  }
  // ... adding more from the list as needed or just these for V1 demo
];
