import {
  bu,
  ucb,
  ba,
  pds,
  tu,
  networking,
  robot,
  embed,
  mech,
  bot,
  bueng,
  pttep,
} from '../assets';

export const projectArchive = 'https://preespp.github.io/all-projects/';
export const mechanicalDesign = `${projectArchive}mechanical-design/`;
export const resumeUrl = 'https://drive.google.com/drive/folders/1NVWiKAZfAmMIgBGt0y15UDDCHoO3YYl-';
const caseStudies = `${projectArchive}src/`;

export const navLinks = [
  {
    id: 'projects',
    title: 'Projects',
  },
  {
    id: 'experience',
    title: 'Experience',
  },
  {
    id: 'about',
    title: 'About',
  },
  {
    id: 'education',
    title: 'Education',
  },
  {
    id: 'contact',
    title: 'Contact',
  },
];

const services = [
  {
    title: 'Manipulation & Controls',
    icon: robot,
  },
  {
    title: 'Mechanical Design',
    icon: mech,
    iconClassName: 'invert',
  },
  {
    title: 'Embedded Systems',
    icon: embed,
  },
  {
    title: 'Systems Integration',
    icon: networking,
  },
];

const educations = [
  {
    school: 'University of California, Berkeley',
    gpa: '4.00/4.00',
    degree: 'MEng Mechanical Engineering Concentration in Control of Robotics and Autonomous Systems',
    // details: [''
    // ],
    icon: ucb,
    iconBg: '#333333',
    date: 'Aug 2026 - May 2027',
  },
  {
    school: 'Boston University',
    gpa: '3.94/4.00',
    degree: 'BS Computer Engineering Minor in Mechanical Engineering Concentration in Robotics',
    details: [ 'Magna Cum Laude',
    'Tau Beta Pi: Engineering Honor Society',
    'Dean`s List Every Semester',
    '1st place Robotics Hackathon 2025',
    '3rd place Hardware Hackathon 2023',
    ],
    icon: bu,
    iconBg: '#333333',
    date: 'Sep 2022 - May 2026',
  },
  {
    school: 'Brewster Academy',
    gpa: '4.233/4.330',
    degree: 'Postgraduate Year',
    details: ['Magna Cum Laude (Fall + Winter) and Summa Cum Laude (Spring)',
    'AP Scholar Award',
    'AMC 12A 118.5 Earned Honor Roll',
    ],
    icon: ba,
    iconBg: '#333333',
    date: 'Sep 2021 - May 2022',
  },
  {
    school: 'Triam Udom Suksa School',
    gpa: '3.95/4.00',
    degree: 'High School Gifted Math Students Program',
    details: ['King`s scholarship from Royal Thai Government to pursue Bahcelor`s degree aboard',
    'High Distinction in Australian National Chemistry Quiz (ANCQ)',
    'Silver Medal Thailand Mathematics Olympiad',
    ],
    icon: tu,
    iconBg: '#333333',
    date: 'May 2018 - Mar 2021',
  },
  {
    school: 'Patumwan Demonstration School, Srinakharinwirot University',
    gpa: '3.99/4.00',
    degree: 'Middle School Gifted Math Students Program',
    details: ['Silver Medal International Mathematics Competition at Bulgaria as Thailand representative',
    'Certificate for youth who bring fame to the nation in Academics',
    'Distinction in Australian Mathematics Competition (AMC)',
    ],
    icon: pds,
    iconBg: '#333333',
    date: 'May 2015 - Mar 2018',
  },
];

const experiences = [
  {
    title: 'Physical AI Engineer Intern',
    company_name: 'SubstrateOne',
    icon: robot,
    iconBg: '#333333',
    date: 'May 2026 - Jul 2026',
    details: [
      "Led SO-101 robotic arm bring-up and calibration and delivered repeatable motion for five investor demos.",
      "Designed servo safety constraints using torque and load feedback, trained and evaluated Action Chunking Transformer (ACT) policies in LeRobot, and integrated trained policies into an agentic execution platform.",
      "Built four reusable Python agent skills for embedded hardware control, including FRDM-K64F GPIO, Bus Pirate 6 I²C tooling, and Nordic PPK2 power profiling.",
      "Automated device power measurements to compare how local language models and prompting patterns affected power optimization.",
    ],
  },
  {
    title: 'Robotics Researcher',
    company_name: 'BU Dependable Computing Laboratory',
    icon: bueng,
    iconBg: '#333333',
    date: 'Mar 2024 - Dec 2024',
    details: [
      "Developed Python and ROS control and feedback software for coordinated autonomous vehicles in a five-person research group.",
      "Tested intersection and merging behavior on physical robots using OptiTrack motion capture and validated the software with hardware-in-the-loop simulation in CARLA.",
      "Contributed to the UROP collaboration between the Dependable Computing and CODES laboratories and unit-tested the priority queues that managed traffic zones.",
      "Implemented autonomous robot arm control in Python and ROS and troubleshot the gripper hardware.",
      "Visualized LiDAR data in Matplotlib to prepare for research data collection.",
    ],
  },
  {
    title: 'Teaching Assistant',
    company_name: 'BU College of Engineering',
    icon: bueng,
    iconBg: '#333333',
    date: 'Jan 2026 - May 2026',
    details: [
      "Supported ENG EC 444 Smart and Connected Systems lectures and labs in microcontroller programming, real-time operating systems, and IoT.",
      "Helped students debug ESP-IDF firmware, sensor interfaces, and I²C, SPI, and UART communication.",
      "Built Python tooling for AgileX LIMO robots that connected IMU and LiDAR data with the lab’s Motive motion capture system over MQTT.",
    ],
  },
  {
    title: 'Robotics Researcher',
    company_name: 'BU Multimedia Communication Laboratory',
    icon: bueng,
    iconBg: '#333333',
    date: 'Oct 2025 - Jan 2026',
    details: [
      "Investigated indoor vehicle localization by combining ultra-wideband ranging with LiDAR on an autonomous vehicle testbed.",
      "Developed C++ and ROS 2 tooling on an NVIDIA Jetson Nano for vehicle control and sensor integration.",
      "Conducted this Fall 2025 UROP research with Professor Thomas Little.",
    ],
  },
  {
    title: 'Software Engineer Intern',
    company_name: 'PTTEP',
    icon: pttep,
    iconBg: '#333333',
    date: 'May 2025 - Jul 2025',
    details: [
      "Built an OCR and AI workflow using Gemini and Vertex AI to read shoreline documents, split and summarize them, and generate metadata for a centralized repository.",
      "Created a Flask interface and REST API, then parallelized document processing with ThreadPoolExecutor for a reported 82% processing-time improvement.",
      "Evaluated few-shot prompting and developed FAISS-backed retrieval workflows for the document processing system.",
      "Automated SharePoint document transfers with Python and Selenium, reducing the reported workflow time by 75%.",
      "Estimated more than $7 million in potential outsourcing savings if the document pipeline were applied to 1.5 million records.",
    ],
  },
  {
    title: 'Automation Engineer Intern',
    company_name: 'Bank of Thailand Note Printing Works',
    icon: bot,
    iconBg: '#333333',
    date: 'May 2024 - Jul 2024',
    details: [
      "Trained ResNet101 and multiclass models for banknote defect classification. Evaluation accuracy improved from 68.23% to 85.67%, with one defect category improving from 5.3% to 84.45%.",
      "Automated the model and reporting workflow with Python and shell scripts, reducing report turnaround from five days to one hour.",
      "Applied lean manufacturing methods to a plant layout and evaluated automated guided vehicle routes for material transfer.",
      "Supported machinery training and helped communicate between German vendor instructors and Thai technicians.",
    ],
  },
  {
    title: 'Engineering: Hands-On Teaching Assistant',
    company_name: 'BU College of Engineering',
    icon: bueng,
    iconBg: '#333333',
    date: 'Jan 2024 - May 2024',
    details: [
      "Supported more than 400 students in ENG EK 131 Engineering: Hands-On through lectures and weekly office hours.",
      "Helped students with CAD, product design and assembly, 3D printing, machining, engineering drawings, soldering, and microcontroller programming.",
      "Troubleshot 3D printers and maintained shared engineering tools in the teaching lab.",
    ],
  },
];

const projects = [
  {
    id: 'project-1',
    name: 'GOFR Grocery Robot',
    description: 'Led sensing and manipulation integration, calibrated the ViperX 300S arm, and designed mounts for collision-sensing hardware. SICK $10K Challenge finalist.',
    image: '/projects/gofr.webp',
    repo: 'https://github.com/preespp/EC463_Team_21_Grocery_Robot',
    caseStudy: `${caseStudies}gofr/`,
  },
  {
    id: 'project-2',
    name: 'Autonomous Boat Docking MPC',
    description: 'Modeled wind loads and ran the robustness study for a UC Berkeley nonlinear docking controller. The final controller passed 73 of 85 simulated harbor dockings.',
    image: '/projects/boat-docking.webp',
    caseStudy: `${caseStudies}boat_docking_mpc/`,
  },
  {
    id: 'project-3',
    name: 'Robot Manipulation',
    description: 'Built a multi-camera LeRobot test setup and 3D-printed camera mounts. Vision-augmented Diffusion Policy achieved 50% pick-and-place success in Isaac Sim.',
    image: '/projects/manipulation.webp',
    repo: 'https://github.com/preespp/augment-robot-arm-yolo-vla',
    caseStudy: `${caseStudies}open_source_robotic_manipulation_system/`,
  },
  {
    id: 'project-4',
    name: 'Boston Dynamics Spot',
    description: 'Integrated waypoint navigation and configured RTK GPS on Spot for autonomous methane surveys in my UC Berkeley M.Eng. capstone.',
    image: '/projects/spot.webp',
    caseStudy: `${caseStudies}spot_methane_mapping/`,
  },
  {
    id: 'project-5',
    name: 'BU Mars Rover',
    description: 'Designed and prototyped arm components including the gripper and casing. Led electrical integration across power distribution, wiring, and load testing.',
    image: '/projects/rover-2025.webp',
    repo: 'https://github.com/BUMRC',
    caseStudy: `${caseStudies}bumrc/`,
  },
];

export { services, experiences, educations, projects };
