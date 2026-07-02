
import {
  FaBalanceScale, FaUsers, FaLeaf, FaBrain, FaLandmark, FaLanguage,
  FaMapMarkedAlt, FaFemale, FaGraduationCap, FaHeartbeat, FaEye,
  FaRoad, FaTint, FaBolt, FaTrash, FaWater, FaShieldAlt, FaBriefcase,
  FaExclamationTriangle, FaHandsHelping, FaSeedling, FaUserGraduate,
  FaHandHoldingHeart,
} from 'react-icons/fa';

export const ideologies = [
  { icon: FaBalanceScale, title: 'Secularism', desc: 'Equal respect for every faith, with the state standing apart from religion in public affairs.' },
  { icon: FaUsers, title: 'Social Justice', desc: 'Fair access to opportunity for every community, caste and class across Tamil Nadu.' },
  { icon: FaHandsHelping, title: 'Equality', desc: 'One standard of dignity and rights for every citizen, regardless of background.' },
  { icon: FaBrain, title: 'Rationalism', desc: 'Policy guided by evidence and reason rather than superstition or blind tradition.' },
  { icon: FaLandmark, title: 'Administrative Reform', desc: 'Leaner, more accountable government institutions that serve people faster.' },
  { icon: FaLanguage, title: 'Language Rights', desc: 'Protecting Tamil identity and the right of every community to learn and work in its own tongue.' },
  { icon: FaMapMarkedAlt, title: 'State Rights', desc: 'A stronger voice for Tamil Nadu within the federal structure of the country.' },
  { icon: FaFemale, title: "Women's Welfare", desc: 'Safety, economic independence and representation for women at every level.' },
  { icon: FaGraduationCap, title: 'Education', desc: 'Universal access to quality schooling as the foundation of opportunity.' },
  { icon: FaHeartbeat, title: 'Healthcare', desc: 'Affordable, reachable healthcare for every village and ward.' },
  { icon: FaEye, title: 'Transparency', desc: 'Open governance where every citizen can see how decisions are made.' },
];

export const principles = [
  { icon: FaUsers, title: 'Social Justice', desc: 'Building a society where opportunity is not decided by birth.' },
  { icon: FaHandsHelping, title: 'Equality', desc: 'Equal treatment before the law and in everyday administration.' },
  { icon: FaBrain, title: 'Rational Thinking', desc: 'Questioning dogma and choosing policy that is tested and proven.' },
  { icon: FaShieldAlt, title: 'Corruption Free Governance', desc: 'Zero tolerance for bribery in public service delivery.' },
  { icon: FaFemale, title: "Women's Safety", desc: 'Safer streets, workplaces and homes through accountable policing.' },
  { icon: FaSeedling, title: 'Youth Development', desc: 'Skilling and mentoring the next generation of Tamil Nadu.' },
  { icon: FaLeaf, title: 'Farmer Welfare', desc: 'Fair prices, irrigation support and crop protection for farming families.' },
  { icon: FaUserGraduate, title: 'Education', desc: 'Modern classrooms and curricula that prepare students for the future.' },
  { icon: FaHeartbeat, title: 'Healthcare', desc: 'Primary health centres within reach of every household.' },
  { icon: FaBriefcase, title: 'Employment', desc: 'Local job creation across manufacturing, services and agriculture.' },
  { icon: FaLandmark, title: 'Administrative Reform', desc: 'Faster, digitised public services with less red tape.' },
];

export const issueCategories = [
  { value: 'road', label: 'Road', icon: FaRoad },
  { value: 'water', label: 'Water', icon: FaTint },
  { value: 'electricity', label: 'Electricity', icon: FaBolt },
  { value: 'garbage', label: 'Garbage', icon: FaTrash },
  { value: 'drainage', label: 'Drainage', icon: FaWater },
  { value: 'education', label: 'Education', icon: FaGraduationCap },
  { value: 'healthcare', label: 'Healthcare', icon: FaHeartbeat },
  { value: 'womens-safety', label: "Women's Safety", icon: FaFemale },
  { value: 'corruption', label: 'Corruption', icon: FaExclamationTriangle },
  { value: 'employment', label: 'Employment', icon: FaBriefcase },
  { value: 'others', label: 'Others', icon: FaHandHoldingHeart },
];

export const priorities = ['Low', 'Medium', 'High', 'Emergency'];

export const districts = [
  'Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli',
  'Erode', 'Vellore', 'Thoothukudi', 'Thanjavur', 'Dindigul', 'Cuddalore',
];

export const timelineSteps = [
  { title: 'Grassroots Mobilization', desc: 'Ward-level committees identifying local issues directly from residents.' },
  { title: 'Door-to-Door Campaign', desc: 'Volunteers visiting every household to listen and register concerns.' },
  { title: "Women's Meetings", desc: 'Dedicated forums for women to raise safety and welfare priorities.' },
  { title: 'Youth Outreach', desc: 'Campus and skilling drives to bring young voices into public life.' },
  { title: 'Volunteer Network', desc: 'A trained volunteer base coordinating across every constituency.' },
  { title: 'Transparent Governance', desc: 'Public dashboards tracking promises against delivery.' },
  { title: 'Future Development Plans', desc: 'A five-year roadmap for infrastructure, jobs and welfare.' },
];

export const trackingStages = ['Submitted', 'Forwarded', 'Under Review', 'Appointment Requested', 'Resolved'];

export const newsItems = [
  { id: 1, title: 'TVK expands ward-level grievance camps to 200 locations', date: '2026-06-18', category: 'Announcement' },
  { id: 2, title: 'Volunteer training programme concludes in Madurai', date: '2026-06-10', category: 'Event' },
  { id: 3, title: "Women's safety helpline integrated with grievance portal", date: '2026-06-02', category: 'Announcement' },
  { id: 4, title: 'Public meeting scheduled in Coimbatore next month', date: '2026-07-15', category: 'Upcoming' },
  { id: 5, title: 'Youth outreach drive reaches 40,000 students', date: '2026-05-22', category: 'Event' },
  { id: 6, title: 'District coordinators appointed for Salem and Erode', date: '2026-05-14', category: 'Announcement' },
];

export const galleryItems = [
  { id: 1, title: 'Public Meeting — Chennai', tag: 'Political Events' },
  { id: 2, title: 'Ward Grievance Camp', tag: 'Public Meetings' },
  { id: 3, title: "Women's Welfare Forum", tag: "Women's Programs" },
  { id: 4, title: 'School Supplies Drive', tag: 'Education' },
  { id: 5, title: 'Free Health Camp', tag: 'Healthcare' },
  { id: 6, title: 'Youth Skilling Workshop', tag: 'Youth Programs' },
  { id: 7, title: 'Volunteer Induction Day', tag: 'Political Events' },
  { id: 8, title: 'Farmers Roundtable', tag: 'Public Meetings' },
];
