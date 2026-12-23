// All copy comes straight from the Figma design. Text is kept exactly as designed
// (including "Skiles" in the nav) so it can be edited in one place.
export const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'Service', id: 'services' },
  { label: 'Project', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skiles', id: 'skills' },
  { label: 'Contact', id: 'contact' },
];

// TODO: add your real profile URLs / CV file (put the PDF in /public and set cv to e.g. '/Kowsalya-CV.pdf').
export const LINKS = { linkedin: 'https://www.linkedin.com/in/kowsalya-uiux/', behance: 'https://www.behance.net/kowsalyar2', cv: '/Kowsalya-CV.pdf' };

export const CONTACT = { email: 'kowsalyauiux27@gmail.com', phone: '+91 9344367091', location: 'Coimbatore' };

export const MARQUEE = [
  'Website Design', 'Mobile App design', 'User Research',
  'Prototyping', 'Responsive Design', 'Wireframe creation',
];

// `details` feeds the "Learn More" popup. DRAFT COPY: based on the skills/projects in the design —
// edit the intro, deliverables and tools so they describe what you really offer.
export const SERVICES = [
  {
    title: 'UI/UX Design', text: 'Designing intuitive and engaging\nuser experiences that drive\nresults.', icon: 'sparkle', featured: true,
    details: {
      intro: 'I design clear, user-friendly interfaces backed by research, so every screen is easy to use and meets real user needs.',
      deliverables: ['User research and user flows', 'Wireframes for every key screen', 'Information architecture', 'Interactive, clickable prototypes'],
      tools: ['Figma', 'Miro', 'Adobe XD'],
    },
  },
  {
    title: 'Website Design', text: 'Building fast, responsive and\nmodern websites with clean design.', icon: 'web',
    details: {
      intro: 'Modern, clean website designs that look great and work smoothly on desktop, tablet and mobile.',
      deliverables: ['Wireframes and page layouts', 'Responsive designs for all screen sizes', 'Clickable prototypes to review before development', 'Clean handoff of designs for developers'],
      tools: ['Figma', 'Balsamiq', 'Adobe XD'],
    },
  },
  {
    title: 'Mobile Design', text: 'Crafting beautiful and usable\nmobile app designs.', icon: 'mobile',
    details: {
      intro: 'Mobile app designs that feel natural to use, with simple navigation and polished screens.',
      deliverables: ['App user flows and wireframes', 'High-fidelity mobile screens', 'Interactive app prototypes', 'Consistent look across every screen'],
      tools: ['Figma', 'Adobe XD', 'Miro'],
    },
  },
  {
    title: 'Brand Identity', text: 'Creating unique brand identities\nthat stand out from the crowd.', icon: 'brand',
    details: {
      intro: 'A distinct, consistent visual identity that helps your brand get noticed and remembered.',
      deliverables: ['Logo and visual direction', 'Colour palette and typography', 'Social media and marketing visuals', 'Simple brand guidelines'],
      tools: ['Figma', 'Canva'],
    },
  },
];

export const PROJECTS = [
  { type: 'Mobile App', title: 'Chit Fund Mobile Application', art: 'chit', href: 'https://www.figma.com/design/76X6TGZ1sfJdmBsgdVpJdD/Project.?node-id=541-7529&p=f&t=AbBoOXVE7DjFXXvH-0' },
  { type: 'Mobile App', title: 'Home Service Mobile Application', art: 'home', href: 'https://www.figma.com/design/76X6TGZ1sfJdmBsgdVpJdD/Project.?node-id=541-30077&p=f&t=ay6uCovx3RGhVENd-0' },
  { type: 'Website Design', title: 'Finance Website Design', art: 'finance', href: 'https://www.behance.net/gallery/259011715/Finance-Landing-Page' },
  { type: 'Dashboard design', title: 'Finance Admin Dashboard Design', art: 'dashboard', href: 'https://www.behance.net/gallery/259496483/Finance-Dashbaord' },
];

export const EXPERIENCE = [
  { role: 'UIUX Designer', place: 'Codepluse Gen Private Limited', period: 'Oct 2025 - Present' },
  { role: 'UIUX Designer', place: 'Splendenslab IT Ventures Pvt Ltd', period: 'Jan-May 2025' },
  { role: 'UIUX Designer', place: 'Digi Pondy Technologies', period: 'Jun-Nov 2024' },
];

export const EDUCATION = [
  { role: 'Sri Sakthi Kailash Women’s college', place: 'Bsc Computer Science', period: '2018-2021' },
  { role: 'Periyar University', place: 'Msc Computer Science', period: '2021-2023' },
  { role: 'UIUX Designer', place: 'De Mentee Academy', period: 'Oct 2023 - Mar 2024' },
];

export const SKILLS = [
  { label: 'Figma', icon: 'skillFigma' },
  { label: 'Canva', icon: 'skillCanva', glow: true },
  { label: 'Miro', icon: 'skillMiro' },
  { label: 'Balsamiq', icon: 'skillBalsamiq' },
  { label: 'Adobe XD', icon: 'skillXd' },
  { label: 'User Research', icon: 'skillResearch' },
  { label: 'Wireframe Creation', icon: 'skillWireframe' },
  { label: 'Responsive Design', icon: 'skillResponsive' },
  { label: 'Prototyping', icon: 'skillPrototype' },
  { label: 'Information Architecture', icon: 'skillIA' },
];
