import { Department, Employee, Article } from '@/types';

export const mockDepartments: Department[] = [
  {
    id: '1',
    name: 'Engineering',
    description: 'Our engineering department drives innovation through cutting-edge technology solutions. We develop and maintain the core systems that power our organization, ensuring scalability, security, and performance across all digital platforms.',
    head: 'Dr. Sarah Chen',
    location: 'Building A, Floors 5-7',
    employeeCount: 45,
    slug: 'engineering'
  },
  {
    id: '2',
    name: 'Human Resources',
    description: 'The Human Resources department focuses on cultivating a positive workplace culture, talent acquisition, employee development, and ensuring organizational compliance with employment regulations.',
    head: 'Michael Rodriguez',
    location: 'Building B, Floor 2',
    employeeCount: 12,
    slug: 'human-resources'
  },
  {
    id: '3',
    name: 'Marketing & Communications',
    description: 'Our marketing team develops strategic campaigns to promote our brand, engage with customers, and drive business growth through digital marketing, content creation, and public relations.',
    head: 'Emma Thompson',
    location: 'Building C, Floor 3',
    employeeCount: 18,
    slug: 'marketing-communications'
  },
  {
    id: '4',
    name: 'Finance & Accounting',
    description: 'The Finance department manages financial planning, budgeting, accounting operations, and ensures fiscal responsibility while supporting strategic business decisions.',
    head: 'David Park',
    location: 'Building A, Floor 2',
    employeeCount: 15,
    slug: 'finance-accounting'
  },
  {
    id: '5',
    name: 'Research & Development',
    description: 'Our R&D team explores emerging technologies and develops innovative solutions that position our organization at the forefront of industry advancement.',
    head: 'Dr. Lisa Wang',
    location: 'Building D, Floors 1-2',
    employeeCount: 28,
    slug: 'research-development'
  }
];

export const mockEmployees: Employee[] = [
  {
    id: '1',
    name: 'Dr. Sarah Chen',
    role: 'Chief Technology Officer',
    department: 'Engineering',
    departmentId: '1',
    email: 'sarah.chen@company.com',
    phone: '+1 (555) 123-4567',
    bio: 'Dr. Sarah Chen is a visionary technology leader with over 15 years of experience in software engineering and system architecture. She holds a Ph.D. in Computer Science from MIT and has led numerous successful digital transformation initiatives. Under her leadership, the engineering team has delivered cutting-edge solutions that have revolutionized our operational efficiency.',
    startDate: '2019-03-15',
    slug: 'sarah-chen'
  },
  {
    id: '2',
    name: 'Michael Rodriguez',
    role: 'Director of Human Resources',
    department: 'Human Resources',
    departmentId: '2',
    email: 'michael.rodriguez@company.com',
    phone: '+1 (555) 234-5678',
    bio: 'Michael Rodriguez brings over 12 years of HR expertise, specializing in organizational development and employee engagement. He has successfully implemented comprehensive talent management programs and fostered a culture of continuous learning and growth within our organization.',
    startDate: '2020-01-10',
    slug: 'michael-rodriguez'
  },
  {
    id: '3',
    name: 'Emma Thompson',
    role: 'Marketing Director',
    department: 'Marketing & Communications',
    departmentId: '3',
    email: 'emma.thompson@company.com',
    phone: '+1 (555) 345-6789',
    bio: 'Emma Thompson is a creative marketing strategist with a proven track record of building brand awareness and driving customer engagement. She has led successful campaigns that have increased our market presence by 300% over the past three years.',
    startDate: '2018-08-20',
    slug: 'emma-thompson'
  },
  {
    id: '4',
    name: 'David Park',
    role: 'Chief Financial Officer',
    department: 'Finance & Accounting',
    departmentId: '4',
    email: 'david.park@company.com',
    phone: '+1 (555) 456-7890',
    bio: 'David Park is a seasoned financial executive with extensive experience in corporate finance, strategic planning, and risk management. He has successfully guided the organization through multiple growth phases while maintaining strong fiscal discipline.',
    startDate: '2017-11-05',
    slug: 'david-park'
  },
  {
    id: '5',
    name: 'Dr. Lisa Wang',
    role: 'Head of Research & Development',
    department: 'Research & Development',
    departmentId: '5',
    email: 'lisa.wang@company.com',
    phone: '+1 (555) 567-8901',
    bio: 'Dr. Lisa Wang is an innovative researcher with a Ph.D. in Materials Science and over 20 published papers in leading scientific journals. She leads our R&D initiatives in emerging technologies and has secured over $10M in research grants.',
    startDate: '2019-06-12',
    slug: 'lisa-wang'
  },
  {
    id: '6',
    name: 'James Wilson',
    role: 'Senior Software Engineer',
    department: 'Engineering',
    departmentId: '1',
    email: 'james.wilson@company.com',
    bio: 'James Wilson is a full-stack developer with expertise in modern web technologies. He has been instrumental in developing our core platform and mentoring junior developers.',
    startDate: '2021-02-01',
    slug: 'james-wilson'
  },
  {
    id: '7',
    name: 'Sophie Martinez',
    role: 'UX/UI Designer',
    department: 'Engineering',
    departmentId: '1',
    email: 'sophie.martinez@company.com',
    bio: 'Sophie Martinez is a creative designer focused on user experience and interface design. She has redesigned our entire product suite, resulting in a 40% improvement in user satisfaction.',
    startDate: '2020-09-15',
    slug: 'sophie-martinez'
  },
  {
    id: '8',
    name: 'Robert Kim',
    role: 'Financial Analyst',
    department: 'Finance & Accounting',
    departmentId: '4',
    email: 'robert.kim@company.com',
    bio: 'Robert Kim specializes in financial modeling and business intelligence. His analytical insights have been crucial in identifying cost optimization opportunities.',
    startDate: '2022-01-10',
    slug: 'robert-kim'
  }
];

export const mockArticles: Article[] = [
  {
    id: '1',
    title: 'Quarterly Innovation Summit Showcases Breakthrough Technologies',
    content: `Our organization recently hosted its most successful Innovation Summit to date, bringing together industry leaders, researchers, and innovators to explore the future of technology.

## Keynote Presentations

The summit featured keynote presentations from renowned experts in artificial intelligence, sustainable technology, and digital transformation. Dr. Sarah Chen, our Chief Technology Officer, presented groundbreaking research on scalable system architectures that have the potential to revolutionize how we approach complex computational challenges.

## Breakthrough Demonstrations

Several departments showcased their latest innovations:

### Engineering Excellence
The Engineering team demonstrated their new automated deployment pipeline, which has reduced system downtime by 90% and improved development velocity significantly.

### Research Innovations
Dr. Lisa Wang's R&D team unveiled their latest research in sustainable computing, presenting prototypes that could reduce energy consumption by up to 40% in data center operations.

### Marketing Analytics
The Marketing team presented their advanced customer analytics platform, which leverages machine learning to provide unprecedented insights into customer behavior and preferences.

## Industry Recognition

The summit attracted attention from major industry publications, with several breakthrough innovations being featured in leading technology journals. Our organization continues to be recognized as a pioneer in technological innovation.

## Looking Forward

The success of this summit reinforces our commitment to fostering innovation and collaboration. We look forward to building on these achievements and continuing to push the boundaries of what's possible in technology and business.`,
    author: 'Emma Thompson',
    publishedDate: '2024-01-15',
    category: 'event',
    slug: 'quarterly-innovation-summit',
    excerpt: 'Our Innovation Summit showcased breakthrough technologies and brought together industry leaders to explore the future of innovation.',
    featured: true
  },
  {
    id: '2',
    title: 'New Employee Wellness Program Launches Company-Wide',
    content: `We are excited to announce the launch of our comprehensive Employee Wellness Program, designed to support the physical, mental, and professional well-being of all team members.

## Program Components

### Physical Wellness
- On-site fitness center with modern equipment
- Weekly yoga and meditation sessions
- Nutritional counseling and healthy meal options
- Annual health screenings and preventive care

### Mental Health Support
- Employee assistance program with 24/7 counseling services
- Stress management workshops
- Mental health days and flexible time off policies
- Mindfulness and resilience training

### Professional Development
- Career coaching and mentorship programs
- Skills training and certification opportunities
- Leadership development initiatives
- Cross-departmental collaboration projects

## Implementation Timeline

The program will be rolled out in phases over the next six months, with initial components becoming available immediately. All employees will receive detailed information about available resources and how to access them.

## Measuring Success

We will regularly assess the program's effectiveness through employee surveys, participation metrics, and health outcome measurements. Our goal is to create a workplace environment that truly supports our team's overall well-being.`,
    author: 'Michael Rodriguez',
    publishedDate: '2024-01-10',
    category: 'announcement',
    slug: 'employee-wellness-program',
    excerpt: 'A comprehensive wellness program supporting physical, mental, and professional well-being for all employees.'
  },
  {
    id: '3',
    title: 'Strategic Partnership Expands Global Research Capabilities',
    content: `We are pleased to announce a strategic partnership with leading international research institutions that will significantly expand our global research capabilities and accelerate innovation initiatives.

## Partnership Overview

This collaboration brings together expertise from three continents, combining our strengths in applied research with world-class academic institutions known for their theoretical breakthroughs.

### Key Benefits
- Access to cutting-edge research facilities
- Collaborative research opportunities
- Student exchange and internship programs
- Joint publication and patent opportunities

## Research Focus Areas

The partnership will initially focus on three key areas:

### Artificial Intelligence and Machine Learning
Joint research into next-generation AI systems that can solve complex real-world problems while maintaining ethical standards and transparency.

### Sustainable Technology Solutions
Development of environmentally responsible technologies that can scale globally while reducing carbon footprint and resource consumption.

### Advanced Materials Science
Exploration of new materials with applications in energy storage, computing, and infrastructure development.

## Timeline and Milestones

The partnership will officially begin next quarter, with the first joint research projects expected to launch by mid-year. We anticipate publishing initial findings within 18 months.`,
    author: 'Dr. Lisa Wang',
    publishedDate: '2024-01-05',
    category: 'news',
    slug: 'strategic-research-partnership',
    excerpt: 'New partnership with international institutions expands research capabilities across AI, sustainability, and materials science.'
  },
  {
    id: '4',
    title: 'Digital Transformation Initiative Exceeds Expectations',
    content: `Our organization's digital transformation initiative has achieved remarkable results, surpassing all initial projections and setting new standards for operational excellence.

## Achievement Highlights

Over the past 12 months, our digital transformation efforts have delivered:

- 85% improvement in process efficiency
- 60% reduction in manual tasks through automation
- 95% increase in data-driven decision making
- 40% improvement in customer satisfaction scores

## Technology Implementations

### Cloud Infrastructure Migration
Successfully migrated 100% of our systems to cloud infrastructure, resulting in improved scalability and reduced operational costs.

### Data Analytics Platform
Implemented a comprehensive analytics platform that provides real-time insights across all business functions.

### Process Automation
Deployed intelligent automation solutions that have streamlined workflows and eliminated repetitive tasks.

## Team Excellence

This success is a testament to the dedication and expertise of our entire team, particularly the Engineering department led by Dr. Sarah Chen, whose vision and leadership made this transformation possible.

## Future Roadmap

Building on this success, we will continue to invest in emerging technologies and maintain our position as an industry leader in digital innovation.`,
    author: 'Dr. Sarah Chen',
    publishedDate: '2023-12-28',
    category: 'feature',
    slug: 'digital-transformation-success',
    excerpt: 'Our digital transformation initiative exceeds expectations with 85% efficiency improvements and enhanced customer satisfaction.'
  }
];