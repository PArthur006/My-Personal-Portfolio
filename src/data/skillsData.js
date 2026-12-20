// src/data/skillsData.js
// Dados centralizados das skills técnicas, organizados por categoria

import {
  FaAngular,
  FaCogs,
  FaDatabase,
  FaGitAlt,
  FaLinux,
  FaPython,
  FaReact,
  FaShieldAlt
} from 'react-icons/fa';
import {
  SiApachespark,
  SiDotnet,
  SiGnubash,
  SiJavascript,
  SiPandas,
  SiPytest,
  SiStreamlit,
  SiTailwindcss,
  SiTypescript
} from 'react-icons/si';

const skillsData = [
  {
    category: 'Dados, Engenharia & Governança',
    skills: [
      { name: 'SQL', IconComponent: FaDatabase },
      { name: 'Python', IconComponent: FaPython },
      { name: 'PySpark', IconComponent: SiApachespark },
      { name: 'ETL / ELT', IconComponent: FaCogs },
      { name: 'Pandas', IconComponent: SiPandas },
      { name: 'Boas práticas de LGPD', IconComponent: FaShieldAlt }
    ]
  },
  {
    category: 'Back-end, DevOps & Infraestrutura',
    skills: [
      { name: 'C# / .NET', IconComponent: SiDotnet },
      { name: 'C / C++', IconComponent: FaCogs },
      { name: 'Linux', IconComponent: FaLinux },
      { name: 'Git / GitFlow', IconComponent: FaGitAlt },
      { name: 'Bash / Shell', IconComponent: SiGnubash },
      { name: 'pytest', IconComponent: SiPytest },
      { name: 'Streamlit / Plotly', IconComponent: SiStreamlit }
    ]
  },
  {
    category: 'Front-end & Web',
    skills: [
      { name: 'Angular', IconComponent: FaAngular },
      { name: 'React', IconComponent: FaReact },
      { name: 'TypeScript', IconComponent: SiTypescript },
      { name: 'JavaScript', IconComponent: SiJavascript },
      { name: 'Tailwind CSS', IconComponent: SiTailwindcss },
    ]
  }
];

export default skillsData;
