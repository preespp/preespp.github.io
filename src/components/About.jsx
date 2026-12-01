import { motion } from 'framer-motion';
import { styles } from '../styles';
import { services } from '../constants';
import { fadeIn, textVariant } from '../utils/motion';
import { SectionWrapper } from '../hoc';

const ServiceCard = ({ index, title, icon, iconClassName = '' }) => {
  return (
    <motion.div
      variants={fadeIn('right', 'spring', 0.5 * index, 0.75)}
      className="xs:w-[250px] w-full card-gradient p-[1px] rounded-[20px] shadow-card">
      <div
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className="bg-jetLight rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col">
        <img src={icon} alt={title} className={`w-16 h-16 object-contain ${iconClassName}`} />
        <h3 className="text-taupe text-[18px] font-bold text-center">
          {title}
        </h3>
      </div>
    </motion.div>
  );
};

const About = () => {
  return (
    <div className="-mt-[6rem]">
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubTextLight} !text-silver`}>Robotics &amp; Mechatronics</p>
        <h2 className={styles.sectionHeadTextLight}>About Me</h2>
      </motion.div>

      <motion.p
        variants={fadeIn('', '', 0.1, 1)}
        className="mt-4 text-silver text-[18px]  leading-[30px]">
        I build intelligence into full-stack robotics for solving real-world problems. I’m interested in mechanical design, controls, manipulation, and systems integration for robots
        and autonomous systems. I’m pursuing an M.Eng. in Mechanical Engineering at UC Berkeley, with a
        focus on controls and robotics (expected May 2027). I earned a B.S. in Computer Engineering from
        Boston University with a robotics concentration and a minor in Mechanical Engineering.
      </motion.p>

      <motion.p
        variants={fadeIn('', '', 0.1, 1)}
        className="mt-4 text-silver text-[18px]  leading-[30px]">
        I’m integrating Boston Dynamics Spot for autonomous methane sensing in a Berkeley Civil and Environmental
        Engineering capstone. At BU, I helped build GOFR, an autonomous grocery robot and SICK $10K Challenge
        finalist presented at the Capstone Design Conference. Our open-source system paired YOLOv8 with 6-DOF
        arms and evaluated behavior cloning in Isaac Sim (NCRC 2026 at Harvard). Our Coin Collector Robot won
        the 2025 BU Robotics Hackathon.
      </motion.p>

      <motion.p
        variants={fadeIn('', '', 0.1, 1)}
        className="mt-4 text-silver text-[18px]  leading-[30px]">
        For BU Mars Rover, I designed and prototyped arm components and led electrical integration.
        I design parts in CAD, prototype them with machining and 3D printing, and assemble and test
        electromechanical systems. I’m a Certified SOLIDWORKS Associate (CSWA).
      </motion.p>

      <motion.p
        variants={fadeIn('', '', 0.1, 1)}
        className="mt-4 text-silver text-[18px]  leading-[30px]">
        My three internships covered AI for hardware at a stealth-stage, venture-backed startup, multi-agent
        document processing at PTT Exploration &amp; Production with about $7 million in projected savings across
        1.5 million documents, and banknote defect classification at the Bank of Thailand’s Note Printing Works.
      </motion.p>

      <div className="mt-20 flex flex-wrap gap-10">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(About, 'about');
