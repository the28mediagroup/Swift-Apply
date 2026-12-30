import { JobListing, SwiftApplyState } from '../types';

export const SEED_JOBS: JobListing[] = [
  {
    id: 'job-northgate',
    company: 'Northgate Community Health',
    role: 'Patient Scheduling Coordinator',
    location: 'Portland, OR (Hybrid)',
    workStyle: 'hybrid',
    schedule: 'Full-time · Mon–Fri, 8:30am–5pm',
    payRange: '$24–$27 / hr',
    summary:
      'Welcome patients by phone and email, organize clinic appointments, and send calm, clear reminders.',
    fitNote:
      'Your calm phone communication and calendar scheduling experience align closely with this team.',
    requirements: [
      'Friendly phone and email communication',
      'Basic familiarity with calendars and spreadsheets',
      'Comfortable helping older adults and families',
    ],
    postedLabel: 'Posted 2 days ago',
  },
  {
    id: 'job-harborline',
    company: 'Harborline Credit Union',
    role: 'Member Support Specialist',
    location: 'Remote (US)',
    workStyle: 'remote',
    schedule: 'Full-time · Flexible start window',
    payRange: '$25–$28 / hr',
    summary:
      'Answer everyday banking questions, reset online logins patiently, and help members feel confident using their accounts.',
    fitNote:
      'Remote role with structured daytime training and a strong emphasis on clear, unhurried service.',
    requirements: [
      '1+ year helping customers or members directly',
      'Clear written replies with plain language',
      'Quiet home workspace for calls',
    ],
    postedLabel: 'Posted 3 days ago',
  },
  {
    id: 'job-alder-library',
    company: 'Alder Creek Public Library',
    role: 'Front Desk & Programs Assistant',
    location: 'Eugene, OR (On-site)',
    workStyle: 'onsite',
    schedule: 'Part-time · 28 hrs/week',
    payRange: '$21–$23 / hr',
    summary:
      'Greet visitors, assist with library cards and public computers, and help set up weekly community workshops.',
    fitNote:
      'A steady neighborhood role focused on welcoming service and clear, patient guidance.',
    requirements: [
      'Warm, approachable presence at the front desk',
      'Ability to keep simple event sign-up sheets organized',
      'Interest in community events',
    ],
    postedLabel: 'Posted 4 days ago',
  },
  {
    id: 'job-meadowbrook',
    company: 'Meadowbrook Home Services',
    role: 'Office Operations Assistant',
    location: 'Salem, OR (Hybrid)',
    workStyle: 'hybrid',
    schedule: 'Full-time · Mon–Fri, 9am–5pm',
    payRange: '$23–$26 / hr',
    summary:
      'Coordinate daily technician routes, follow up with homeowners after visits, and keep invoices tidy.',
    fitNote:
      'Matches your organization skills and dependable follow-through with small local teams.',
    requirements: [
      'Reliable follow-up by phone and email',
      'Attention to detail when entering dates and addresses',
      'Comfortable juggling a simple daily checklist',
    ],
    postedLabel: 'Posted 5 days ago',
  },
  {
    id: 'job-sunlit-books',
    company: 'Sunlit Books & Goods',
    role: 'Customer Care & Orders Associate',
    location: 'Remote (US)',
    workStyle: 'remote',
    schedule: 'Full-time · Tue–Sat',
    payRange: '$22–$24 / hr',
    summary:
      'Help online shoppers check shipping updates, handle easy exchanges, and respond to thoughtful gift inquiries.',
    fitNote:
      'Low-stress email and chat support with no cold calling and clear daily hours.',
    requirements: [
      'Strong writing tone and empathy',
      'Organized tracking of order follow-ups',
      'Experience with small retail or support teams',
    ],
    postedLabel: 'Posted 1 week ago',
  },
  {
    id: 'job-cedar-park',
    company: 'Cedar Park Dental Group',
    role: 'Reception & Care Coordinator',
    location: 'Beaverton, OR (On-site)',
    workStyle: 'onsite',
    schedule: 'Full-time · Mon–Thu (4-day week)',
    payRange: '$25–$29 / hr',
    summary:
      'Check in patients with a friendly smile, confirm upcoming visits, and help explain appointment prep simply.',
    fitNote:
      'Predictable four-day week with supportive coworkers and steady daytime hours.',
    requirements: [
      'Kind, composed communication in busy moments',
      'Basic comfort updating patient notes',
      'Punctual and dependable team member',
    ],
    postedLabel: 'Posted 1 week ago',
  },
];

const CLARA_RESUME_NORTHGATE = `CLARA BENNETT
clara.bennett@example.com  |  (503) 555-0148  |  Portland, OR

TARGET ROLE: Patient Scheduling Coordinator at Northgate Community Health

SUMMARY
Warm, dependable front-office and customer care professional with 7 years of experience helping families, older adults, and busy teams stay organized. Known for patient communication, accurate calendars, and steady follow-through.

RELEVANT SKILLS
Appointment scheduling, phone & email support, clear written notes, calm problem solving, calendar coordination, Microsoft Office & Google Workspace

EXPERIENCE
Front Desk Coordinator — Willamette Family Clinic (2021–Present)
• Scheduled 45+ daily patient visits, verified contact details, and sent friendly reminder calls.
• Welcomed walk-in visitors and helped older patients complete intake forms without stress.

Customer Service Associate — Pacific Home Goods (2018–2021)
• Answered customer inquiries, tracked deliveries, and resolved order issues with a 1-call resolution mindset.

EDUCATION
Associate Degree in General Studies — Portland Community College`;

const CLARA_COVER_NORTHGATE = `December 18, 2026

Hiring Team
Northgate Community Health
Portland, OR

Dear Hiring Team,

I am excited to apply for the Patient Scheduling Coordinator role at Northgate Community Health. Over the past four years at Willamette Family Clinic, I have loved being the calm, reassuring voice that helps patients get the appointments they need without confusion.

I take pride in keeping schedules accurate, returning phone messages promptly, and making every caller feel genuinely heard. Your focus on accessible community health is exactly the kind of workplace where I want to contribute.

Thank you very much for considering my application. I would welcome the chance to speak with you soon.

Warm regards,
Clara Bennett
clara.bennett@example.com · (503) 555-0148`;

const CLARA_RESUME_HARBORLINE = `CLARA BENNETT
clara.bennett@example.com  |  (503) 555-0148  |  Portland, OR

TARGET ROLE: Member Support Specialist at Harborline Credit Union

SUMMARY
Warm, dependable front-office and customer care professional with 7 years of experience guiding people through everyday questions clearly and calmly.

RELEVANT SKILLS
Patient phone support, plain-language troubleshooting, account scheduling, accurate documentation, Google Workspace

EXPERIENCE
Front Desk Coordinator — Willamette Family Clinic (2021–Present)
• Helped 45+ visitors daily with appointments, forms, and online portal access in clear, simple language.

Customer Service Associate — Pacific Home Goods (2018–2021)
• Guided shoppers through returns, tracking, and account updates via email and phone.

EDUCATION
Associate Degree in General Studies — Portland Community College`;

const CLARA_COVER_HARBORLINE = `December 21, 2026

Hiring Team
Harborline Credit Union
Remote (US)

Dear Hiring Team,

I am writing to express my interest in the Member Support Specialist position at Harborline Credit Union. Helping people feel confident and respected while sorting out everyday questions is the part of my work I enjoy most.

In my current role, I regularly walk patients step by step through online sign-ins and forms with patience and zero jargon. I would be proud to bring that same steady warmth to your members.

Thank you for your time and consideration.

Warm regards,
Clara Bennett
clara.bennett@example.com · (503) 555-0148`;

const CLARA_RESUME_ALDER = `CLARA BENNETT
clara.bennett@example.com  |  (503) 555-0148  |  Portland, OR

TARGET ROLE: Front Desk & Programs Assistant at Alder Creek Public Library

SUMMARY
Friendly, organized community-minded coordinator with 7 years of front-desk and service experience welcoming diverse visitors and keeping daily events running smoothly.

RELEVANT SKILLS
Front-desk hospitality, sign-up sheet management, basic computer guidance, event setup, calm communication

EXPERIENCE
Front Desk Coordinator — Willamette Family Clinic (2021–Present)
• Greeted visitors, kept waiting room materials tidy, and helped guests navigate sign-in kiosks.

EDUCATION
Associate Degree in General Studies — Portland Community College`;

const CLARA_COVER_ALDER = `December 14, 2026

Hiring Team
Alder Creek Public Library
Eugene, OR

Dear Hiring Team,

Please accept my application for the Front Desk & Programs Assistant position. Creating a welcoming, organized front desk for neighbors of all ages is work I care deeply about.

Thank you for considering my background and time.

Warm regards,
Clara Bennett
clara.bennett@example.com · (503) 555-0148`;

export function createSeedState(): SwiftApplyState {
  return {
    version: 1,
    profile: {
      fullName: 'Clara Bennett',
      email: 'clara.bennett@example.com',
      phone: '(503) 555-0148',
      location: 'Portland, OR',
      targetRole: 'Patient & Customer Support Coordinator',
      summary:
        'Warm, dependable front-office and customer care professional with 7 years of experience helping families, older adults, and busy teams stay organized. Known for patient communication, accurate calendars, and steady follow-through.',
      skills:
        'Appointment scheduling, phone & email support, clear written notes, calm problem solving, calendar coordination',
      education: 'Associate Degree in General Studies — Portland Community College',
      experience: [
        {
          id: 'exp-1',
          role: 'Front Desk Coordinator',
          company: 'Willamette Family Clinic',
          period: '2021–Present',
          highlights:
            'Scheduled 45+ daily patient visits, verified contact details, and helped visitors complete forms without stress.',
        },
        {
          id: 'exp-2',
          role: 'Customer Service Associate',
          company: 'Pacific Home Goods',
          period: '2018–2021',
          highlights:
            'Answered customer inquiries, tracked deliveries, and resolved order issues clearly over phone and email.',
        },
      ],
    },
    settings: {
      approvalMode: true,
      textSize: 'base',
      preferredWorkStyle: 'any',
    },
    progress: {
      onboardingComplete: true,
      jobsExplored: true,
      trackVisited: false,
    },
    savedJobIds: ['job-meadowbrook', 'job-sunlit-books'],
    applications: [
      {
        id: 'app-northgate-1',
        jobId: 'job-northgate',
        company: 'Northgate Community Health',
        role: 'Patient Scheduling Coordinator',
        location: 'Portland, OR (Hybrid)',
        payRange: '$24–$27 / hr',
        date: '2026-12-18',
        status: 'interview',
        draftResume: CLARA_RESUME_NORTHGATE,
        draftCoverLetter: CLARA_COVER_NORTHGATE,
        sentSnapshot: {
          resumeText: CLARA_RESUME_NORTHGATE,
          coverLetterText: CLARA_COVER_NORTHGATE,
          capturedAt: '2026-12-18T14:22:00.000Z',
          recipientCompany: 'Northgate Community Health',
          recipientRole: 'Patient Scheduling Coordinator',
        },
        notes: 'Phone screen scheduled for Tuesday at 10:00 AM.',
        updatedAt: '2026-12-26T10:15:00.000Z',
      },
      {
        id: 'app-harborline-2',
        jobId: 'job-harborline',
        company: 'Harborline Credit Union',
        role: 'Member Support Specialist',
        location: 'Remote (US)',
        payRange: '$25–$28 / hr',
        date: '2026-12-21',
        status: 'viewed',
        draftResume: CLARA_RESUME_HARBORLINE,
        draftCoverLetter: CLARA_COVER_HARBORLINE,
        sentSnapshot: {
          resumeText: CLARA_RESUME_HARBORLINE,
          coverLetterText: CLARA_COVER_HARBORLINE,
          capturedAt: '2026-12-21T09:40:00.000Z',
          recipientCompany: 'Harborline Credit Union',
          recipientRole: 'Member Support Specialist',
        },
        notes: 'Hiring coordinator viewed your application package.',
        updatedAt: '2026-12-24T16:05:00.000Z',
      },
      {
        id: 'app-meadowbrook-3',
        jobId: 'job-meadowbrook',
        company: 'Meadowbrook Home Services',
        role: 'Office Operations Assistant',
        location: 'Salem, OR (Hybrid)',
        payRange: '$23–$26 / hr',
        date: '2026-12-27',
        status: 'awaiting_review',
        draftResume: `CLARA BENNETT
clara.bennett@example.com  |  (503) 555-0148  |  Portland, OR

TARGET ROLE: Office Operations Assistant at Meadowbrook Home Services

SUMMARY
Warm, dependable front-office and customer care professional with 7 years of experience organizing daily schedules and following up with clients clearly.

EXPERIENCE
Front Desk Coordinator — Willamette Family Clinic (2021–Present)
• Kept daily appointment checklists accurate and handled calm client follow-ups.`,
        draftCoverLetter: `December 27, 2026

Hiring Team
Meadowbrook Home Services
Salem, OR

Dear Hiring Team,

I am excited to apply for the Office Operations Assistant role. Coordinating daily schedules and keeping clients informed is what I do best.

Thank you for your time and consideration.

Warm regards,
Clara Bennett`,
        sentSnapshot: null,
        notes: 'Ready for your final check before sending.',
        updatedAt: '2026-12-27T11:30:00.000Z',
      },
      {
        id: 'app-sunlit-4',
        jobId: 'job-sunlit-books',
        company: 'Sunlit Books & Goods',
        role: 'Customer Care & Orders Associate',
        location: 'Remote (US)',
        payRange: '$22–$24 / hr',
        date: '2026-12-28',
        status: 'queued',
        draftResume: `CLARA BENNETT
clara.bennett@example.com  |  (503) 555-0148  |  Portland, OR

TARGET ROLE: Customer Care & Orders Associate at Sunlit Books & Goods

SUMMARY
Friendly, organized customer care professional with experience resolving shipping questions and order follow-ups calmly over email.`,
        draftCoverLetter: `December 28, 2026

Hiring Team
Sunlit Books & Goods
Remote (US)

Dear Hiring Team,

I would love to join your Customer Care team and help readers with shipping updates and gift inquiries with warmth and care.

Warm regards,
Clara Bennett`,
        sentSnapshot: null,
        notes: 'Saved in queue for later this week.',
        updatedAt: '2026-12-28T09:10:00.000Z',
      },
      {
        id: 'app-cedar-5',
        jobId: 'job-cedar-park',
        company: 'Cedar Park Dental Group',
        role: 'Reception & Care Coordinator',
        location: 'Beaverton, OR (On-site)',
        payRange: '$25–$29 / hr',
        date: '2026-12-22',
        status: 'sent',
        draftResume: CLARA_RESUME_NORTHGATE.replace(
          'Northgate Community Health',
          'Cedar Park Dental Group'
        ).replace('Patient Scheduling Coordinator', 'Reception & Care Coordinator'),
        draftCoverLetter: `December 22, 2026

Hiring Team
Cedar Park Dental Group
Beaverton, OR

Dear Hiring Team,

I am writing to apply for the Reception & Care Coordinator role at Cedar Park Dental Group. I bring four years of medical front-desk experience welcoming patients calmly and keeping daily schedules smooth.

Thank you for your consideration.

Warm regards,
Clara Bennett`,
        sentSnapshot: {
          resumeText: CLARA_RESUME_NORTHGATE.replace(
            'Northgate Community Health',
            'Cedar Park Dental Group'
          ).replace('Patient Scheduling Coordinator', 'Reception & Care Coordinator'),
          coverLetterText: `December 22, 2026

Hiring Team
Cedar Park Dental Group
Beaverton, OR

Dear Hiring Team,

I am writing to apply for the Reception & Care Coordinator role at Cedar Park Dental Group. I bring four years of medical front-desk experience welcoming patients calmly and keeping daily schedules smooth.

Thank you for your consideration.

Warm regards,
Clara Bennett`,
          capturedAt: '2026-12-22T15:00:00.000Z',
          recipientCompany: 'Cedar Park Dental Group',
          recipientRole: 'Reception & Care Coordinator',
        },
        notes: 'Submitted directly with your approved snapshot.',
        updatedAt: '2026-12-22T15:00:00.000Z',
      },
      {
        id: 'app-alder-6',
        jobId: 'job-alder-library',
        company: 'Alder Creek Public Library',
        role: 'Front Desk & Programs Assistant',
        location: 'Eugene, OR (On-site)',
        payRange: '$21–$23 / hr',
        date: '2026-12-14',
        status: 'rejected',
        draftResume: CLARA_RESUME_ALDER,
        draftCoverLetter: CLARA_COVER_ALDER,
        sentSnapshot: {
          resumeText: CLARA_RESUME_ALDER,
          coverLetterText: CLARA_COVER_ALDER,
          capturedAt: '2026-12-14T13:10:00.000Z',
          recipientCompany: 'Alder Creek Public Library',
          recipientRole: 'Front Desk & Programs Assistant',
        },
        notes: 'Role filled by an internal candidate.',
        updatedAt: '2026-12-20T08:45:00.000Z',
      },
    ],
    hasBeenCleared: false,
  };
}
