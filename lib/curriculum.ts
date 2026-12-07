/** Year-by-year module outlines for the degree programs. */
export type Block = { title: string; items: string[] };

const BACHELOR: Record<string, Block[]> = {
  it: [
    { title: 'Year 1', items: ['Mathematical Analysis', 'Linear Algebra and Analytic Geometry', 'Discrete Mathematics', 'Physics', 'Programming Fundamentals (C/C++, Python)', 'Informatics', 'Professional English'] },
    { title: 'Year 2', items: ['Probability and Statistics', 'Algorithms and Data Structures', 'Object-Oriented Programming (Java, C#)', 'Computer Architecture', 'Operating Systems', 'Databases (SQL)', 'Computer Networks', 'Philosophy'] },
    { title: 'Year 3', items: ['Web Technologies', 'Software Engineering', 'Information Systems Design', 'Information Security Fundamentals', 'Distributed Systems', 'Introduction to Machine Learning', 'Industrial Practicum'] },
    { title: 'Year 4', items: ['Cloud and DevOps', 'Enterprise Information Systems', 'Big Data', 'IT Project Management', 'Pre-graduation Practicum', 'Final Examination and Graduation Thesis'] },
  ],
  cyber: [
    { title: 'Year 1', items: ['Mathematical Analysis', 'Algebra', 'Discrete Mathematics', 'Physics', 'Programming', 'Informatics', 'Fundamentals of Information Security', 'Professional English'] },
    { title: 'Year 2', items: ['Number Theory', 'Probability', 'Computer Networks', 'Operating Systems', 'Databases', 'Electronics and Circuits', 'Organizational and Legal Aspects of Information Security'] },
    { title: 'Year 3', items: ['Cryptographic Methods', 'Network Security', 'Software and Hardware Protection', 'Technical Protection of Information (anti-eavesdropping, side-channel attacks)', 'Vulnerability Analysis', 'Information Security Management'] },
    { title: 'Year 4', items: ['Penetration Testing', 'Incident Response and Security Operations', 'Reverse Engineering', 'Security Regulation and Data-Protection Law', 'Practicums', 'Final Examination and Graduation Thesis'] },
  ],
  satellite: [
    { title: 'Year 1', items: ['Mathematical Analysis', 'Analytic Geometry', 'Physics', 'Engineering Graphics and CAD', 'Programming (C, MATLAB)', 'Chemistry', 'Professional English'] },
    { title: 'Year 2', items: ['Differential Equations', 'Theoretical Mechanics', 'Strength of Materials', 'Electrical Engineering and Electronics', 'Thermodynamics', 'Introduction to Astronautics'] },
    { title: 'Year 3', items: ['Orbital Mechanics and Ballistics', 'Spacecraft Design', 'Onboard Systems (power, thermal, attitude control)', 'Radio Engineering and Antennas', 'Satellite Communications', 'Rocket Propulsion'] },
    { title: 'Year 4', items: ['Small Satellite and CubeSat Design', 'Flight Control Centre Operations', 'Earth Remote Sensing', 'Satellite Navigation (GNSS)', 'Spacecraft Testing', 'Industry Practicum', 'Final Examination and Graduation Thesis'] },
  ],
  energy: [
    { title: 'Year 1', items: ['Mathematical Analysis', 'Linear Algebra and Analytic Geometry', 'Physics', 'Chemistry', 'Engineering Graphics and CAD', 'Programming (Python, MATLAB)', 'Professional English'] },
    { title: 'Year 2', items: ['Differential Equations', 'Thermodynamics', 'Electrical Circuits', 'Fluid Mechanics', 'Materials Science', 'Introduction to Energy Systems'] },
    { title: 'Year 3', items: ['Solar Photovoltaic Systems', 'Power Electronics', 'Electrical Machines', 'Wind and Hydropower', 'Energy Storage and Batteries', 'Power System Analysis'] },
    { title: 'Year 4', items: ['Mini-Grids and Rural Electrification', 'Smart Grids and Control', 'Energy Economics and Policy', 'Energy Efficiency and Audits', 'Industry Practicum', 'Final Examination and Graduation Thesis'] },
  ],
  water: [
    { title: 'Year 1', items: ['Mathematical Analysis', 'Linear Algebra and Analytic Geometry', 'Physics', 'Chemistry', 'Engineering Graphics and CAD', 'Programming (Python, MATLAB)', 'Professional English'] },
    { title: 'Year 2', items: ['Differential Equations', 'Fluid Mechanics', 'Hydrology', 'Environmental Chemistry and Microbiology', 'Soil Mechanics', 'Surveying and GIS'] },
    { title: 'Year 3', items: ['Hydraulics and Hydraulic Structures', 'Water Treatment Engineering', 'Water Supply and Distribution Networks', 'Wastewater and Sanitation Engineering', 'Environmental Impact Assessment', 'Climate Change and Adaptation'] },
    { title: 'Year 4', items: ['Flood and Drought Risk Management', 'Irrigation and Water for Food Security', 'Solid Waste Management', 'Water Policy and Project Management', 'Industry Practicum', 'Final Examination and Graduation Thesis'] },
  ],
  robotics: [
    { title: 'Year 1', items: ['Mathematical Analysis', 'Linear Algebra and Analytic Geometry', 'Physics', 'Engineering Graphics and CAD', 'Programming (Python, C++)', 'Informatics', 'Professional English'] },
    { title: 'Year 2', items: ['Differential Equations', 'Theoretical Mechanics', 'Electrical Circuits and Electronics', 'Probability and Statistics', 'Digital Logic and Microcontrollers', 'Materials Science'] },
    { title: 'Year 3', items: ['Robot Kinematics and Dynamics', 'Control Theory', 'Sensors and Actuators', 'Embedded Systems', 'Computer Vision', 'Mechatronics Design'] },
    { title: 'Year 4', items: ['Machine Learning for Robotics', 'Mobile Robots and Autonomous Navigation', 'Industrial Automation and PLCs', 'Robot Operating System (ROS)', 'Industry Practicum', 'Final Examination and Graduation Thesis'] },
  ],
};

const MASTER: Record<string, Block[]> = {
  it: [
    { title: 'Core modules', items: ['Advanced Methods of Information Systems Design', 'Research Methodology', 'Data Mining and AI', 'High-Performance Computing', 'Digital Transformation Management'] },
    { title: 'Research and thesis', items: ['Research work every semester', 'Research practicum', 'Master’s dissertation and defence'] },
  ],
  cyber: [
    { title: 'Specializations', items: ['Computer System Information Security', 'Cryptographic Methods of Information Security', 'Analytical Management of Information Security'] },
    { title: 'Core modules', items: ['Cyber Threat Assessment', 'Cloud and IoT Security', 'Applied Cryptography', 'Security of AI Systems', 'Information Security Risk Management', 'Research Methodology'] },
    { title: 'Practical work and thesis', items: ['Capture the Flag (CTF) competitions', 'Research work', 'Master’s dissertation and defence'] },
  ],
  satellite: [
    { title: 'Core modules', items: ['Advanced Spacecraft Dynamics', 'Mission Design', 'Satellite Communication Systems', 'Space Systems Reliability', 'Earth Remote Sensing Data Processing', 'Geoinformatics'] },
    { title: 'Applied focus', items: ['The design, assembly, testing and flight-operations cycle of small spacecraft'] },
    { title: 'Research and thesis', items: ['Research work', 'Master’s dissertation and defence'] },
  ],
  energy: [
    { title: 'Core modules', items: ['Advanced Power Systems', 'Renewable Energy Integration', 'Energy Storage Technologies', 'Energy Systems Modelling', 'Research Methodology'] },
    { title: 'Applied focus', items: ['Design and financing of off-grid and mini-grid projects for rural communities'] },
    { title: 'Research and thesis', items: ['Research work', 'Master’s dissertation and defence'] },
  ],
  water: [
    { title: 'Core modules', items: ['Advanced Hydrology and Water Resources', 'Water and Wastewater Treatment Technologies', 'Climate Adaptation Engineering', 'Integrated Water Resources Management', 'Environmental Modelling and GIS', 'Research Methodology'] },
    { title: 'Applied focus', items: ['Design of community water and sanitation systems in low-resource settings'] },
    { title: 'Research and thesis', items: ['Research work', 'Master’s dissertation and defence'] },
  ],
  robotics: [
    { title: 'Core modules', items: ['Advanced Robot Control', 'Motion Planning', 'Robot Perception and SLAM', 'Human–Robot Interaction', 'Research Methodology'] },
    { title: 'Applied focus', items: ['Design, build and test of a working robotic system'] },
    { title: 'Research and thesis', items: ['Research work', 'Master’s dissertation and defence'] },
  ],
};

const PHD: Block[] = [
  { title: 'Year 1', items: ['Coursework: history and philosophy of science, academic English, your specialty discipline and research methods', 'Choose your supervisor and dissertation topic'] },
  { title: 'Years 1 to 2', items: ['Qualifying examinations in philosophy of science, foreign language and your specialty'] },
  { title: 'Years 2 to 3', items: ['Original research', 'Publish at least two or three articles in peer-reviewed journals, and present at conferences'] },
  { title: 'Year 3', items: ['Teaching practicum', 'Full dissertation draft', 'Pre-defence at the department, then public defence before a dissertation panel'] },
];

export function curriculum(faculty: string, level: string): Block[] | null {
  if (level === 'Bachelor') return BACHELOR[faculty] ?? null;
  if (level === 'Master') return MASTER[faculty] ?? null;
  if (level === 'PhD') return PHD;
  return null;
}
