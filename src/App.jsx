import React, { useState } from "react";

const projects = [
  {
    no: "01", type: "AUTOMATION · ROBOTICS", title: "Automated Stainer Machine",
    summary: "Contributed to the development and integration of a PLC-controlled gantry automation system for an automated sample stainer.",
    bullets: ["Worked with a Phoenix Contact ILC 151 ETH PLC-based control architecture.", "Contributed to machine automation, HMI integration and system testing.", "Worked with Visu+ Express and SQLite/CSV-based data logging."],
    tools: ["PLC", "Phoenix Contact", "Visu+", "SQLite"]
  },
  {
    no: "02", type: "INDUSTRIAL IoT · SOFTWARE", title: "Laboratory Monitoring System",
    summary: "An environmental monitoring workflow to centralize laboratory temperature and humidity readings.",
    bullets: ["Integrated sensor data through an Ethernet gateway.", "Used Node-RED for data processing and alert workflows.", "Worked with SQLite storage, email alerts and a React dashboard."],
    tools: ["Node-RED", "React", "Modbus TCP", "SQLite", "IIoT"]
  },
  {
    no: "03", type: "MONITORING · IoT", title: "Mobile Eye Surgical Unit Monitoring",
    summary: "Worked on local and remote monitoring for a mobile eye surgical unit using multi-sensor data.",
    bullets: ["Integrated multi-sensor monitoring with a local HMI.", "Implemented email alerts and CSV data logging.", "Worked on a remote web-monitoring application using MQTT."],
    tools: ["MQTT", "HMI", "Sensors", "Data Logging"]
  },
  {
    no: "04", type: "CONTROL SYSTEMS · PYTHON", title: "PID Pressure Control & Valve Characterisation",
    summary: "Contributed to the pressure-control subsystem of an engineering prototype, including automated testing of minimum valve opening.",
    bullets: ["Developed a Python tool to communicate with a PID controller over Modbus RTU.", "Supported pressure monitoring and minimum valve-opening detection.", "Performed stability and repeatability testing."],
    tools: ["Python", "Modbus RTU", "PID", "Testing"]
  },
  {
    no: "05", type: "MECHATRONICS · CONTROL", title: "Container-Based Levelling System",
    summary: "Worked on a PLC-based hydraulic levelling concept for positioning a container on uneven ground.",
    bullets: ["Worked with level sensors, solenoid valves and hydraulic jacks.", "Contributed to automation logic and system integration.", "Focused on controlled levelling through sensor feedback."],
    tools: ["PLC", "Hydraulics", "Sensors", "Solenoid Valves"]
  },
  {
    no: "06", type: "AUTONOMOUS SYSTEMS · HIL", title: "LiDAR-Based Autonomous Driving with HIL",
    summary: "M.E. project involving LiDAR data processing, autonomous driving strategy planning and hardware-in-the-loop integration.",
    bullets: ["Worked with MATLAB/Simulink for autonomous driving algorithms.", "Explored point-cloud processing, obstacle detection and path planning.", "Integrated a virtual vehicle with physical steering, accelerator and braking mechanisms in a HIL setup."],
    tools: ["MATLAB", "Simulink", "LiDAR", "Path Planning", "HIL"]
  }
];

const skillGroups = [
  { title: "Automation & Control", skills: ["PLC programming", "Industrial control", "PID control", "HMI / SCADA", "Modbus TCP/RTU"] },
  { title: "Software & IIoT", skills: ["Python", "React", "JavaScript", "Node-RED", "MQTT", "SQLite"] },
  { title: "Engineering Tools", skills: ["MATLAB / Simulink", "SolidWorks", "ABB RobotStudio", "CODESYS", "Control Expert"] }
];

function Heading({ label, title, description }) {
  return <div className="section-heading">
    <span className="eyebrow">{label}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

export default function App() {
  const [expanded, setExpanded] = useState("");
  return <>
    <header className="header">
      <a className="brand" href="#home">
        <span className="brand-mark">AS</span>AASHIK S.</a>
      <nav><a href="#about">About</a>
      <a href="#experience">Experience</a>
      <a href="#projects">Projects</a>
      <a href="#skills">Skills</a>
      <a className="nav-cta" href="#contact">Contact ↗</a></nav>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="dot">
              </span> MECHATRONICS · AUTOMATION · INDUSTRIAL SOFTWARE</div>
          <h1>Engineering ideas into <em>intelligent systems.</em></h1>
          <p className="hero-lead">I’m Aashik, a Mechatronics Engineer working across automation, control systems, robotics and industrial software integration.</p>
          <div className="actions">
            <a className="btn primary" href="#projects">Explore my work ↘</a>
            <a className="btn" href="#contact">Get in touch</a></div>
          <div className="quick-facts"><div><b>M.E.</b>
          <span>Mechatronics</span></div><div><b>IIT Madras</b>
          <span>Engineering R&D</span></div><div><b>Automation</b>
          <span>Core focus</span></div></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit one"></div>
          <div className="orbit two"></div>
          <div className="core"><span>+</span><b>SYSTEMS<br/>THINKING</b></div><small className="art-a">01 / CONTROL</small><small className="art-b">02 / AUTOMATION</small><small className="art-c">03 / INTEGRATION</small></div>
        <div className="hero-foot"><span>SCROLL TO EXPLORE</span><i></i><span>CHENNAI, INDIA</span></div>
      </section>

      <div className="intro">Bringing together <b>mechanical understanding</b>, 
      <b>electronics</b> and <b>software</b> to build practical engineering solutions.</div>

      <section className="section" id="about">
        <Heading label="01 — ABOUT" title="A multidisciplinary engineering approach." />
        <div className="two-col">
          <p className="lead">I work at the intersection of mechatronics, automation and software — integrating sensors, controllers, machines and data into usable systems.</p>
          <div className="body-copy">
            <p>My experience includes engineering R&D projects, industrial automation, PLC-based machine control, HMI development, monitoring systems and control-system testing.</p>
            <p>I enjoy understanding how a complete system works: from sensing and actuation to control logic, software interfaces and data.</p>
            <div className="facts">
              <div><small>EDUCATION</small><b>M.E. Mechatronics</b>
              <span>Anna University, Chennai</span></div>
              <div><small>CURRENT ROLE</small><b>Project Engineer</b>
              <span>SGBC, IIT Madras</span></div></div></div></div>
      </section>

      <section className="section ruled" id="experience">
        <Heading label="02 — EXPERIENCE" 
        title="Where I’ve contributed." 
        description="Experience across engineering R&D, industrial automation and automotive manufacturing." />
        <div className="timeline">
          <article><time>JUL 2025 — PRESENT</time>
          <div className="marker"></div>
          <div className="job">
            <div className="job-title">
              <h3>Project Engineer</h3>
              <span>CHENNAI, INDIA</span>
              </div><h4>Sudha Gopalakrishnan Brain Centre · IIT Madras</h4>
              <p>Working in an engineering R&D team developing custom automation machines and intelligent systems. Focus areas include electronics, control systems, software and data integration.</p>
              <ul><li>Sensor and actuator selection, controller integration and automation logic.</li>
              <li>HMI/software interfaces, data acquisition, logging, alerts and remote monitoring.</li>
              <li>System integration, testing and validation with multidisciplinary teams.</li>
              </ul><div className="chips">
                <span>Automation</span>
                <span>Controls</span>
                <span>IIoT</span>
                <span>Software Integration</span>
                </div></div></article>
          <article><time>JUN 2024 — AUG 2024</time>
          <div className="marker"></div>
          <div className="job">
            <div className="job-title">
              <h3>Automation & Control Systems Intern</h3>
              <span>BENGALURU, INDIA</span>
              </div><h4>Adarsha Automation & Control System</h4>
              <p>Industrial automation internship focused on PLC programming, process control and SCADA/HMI development.</p>
              <ul><li>Worked with Schneider Electric Modicon M580 and M340 PLCs.</li>
              <li>Developed and tested PLC logic using Control Expert.</li>
              <li>Worked on SCADA screens and HMI pages.</li></ul>
              <div className="chips"><span>Schneider PLC</span>
              <span>Control Expert</span>
              <span>SCADA</span><span>HMI</span></div></div></article>
          <article><time>AUG 2022 — AUG 2023</time>
          <div className="marker"></div>
          <div className="job">
            <div className="job-title">
              <h3>Manufacturing Engineering</h3>
              <span>CHENNAI, INDIA</span>
              </div>
              <h4>Renault Nissan Automotive India</h4>
              <p>Supported assembly-line automation and material flow activities for the door assembly area.</p>
              <ul><li>Supported automated roller conveyor system trials for material handling.</li>
              <li>Worked with position sensors for component-bin detection and conveyor operation.</li>
              <li>Participated in process validation, component inspection and process checks.</li>
              </ul><div className="chips">
                <span>Manufacturing</span>
                <span>Conveyors</span>
                <span>Sensors</span>
                <span>Process Validation</span>
                </div></div></article>
        </div>
      </section>

      <section className="section ruled" id="projects">
        <Heading label="03 — SELECTED PROJECTS" 
        title="Engineering work, across disciplines."
         description="A selection of projects involving automation, controls, monitoring and mechatronics." />
        <div className="project-grid">{projects.map(p => <article className="project" key={p.no}>
          <div className="project-top"><span>{p.no}</span>
          <span>{p.type}</span></div><h3>{p.title}</h3><p>{p.summary}</p>
          <div className="chips">{p.tools.map(t => <span key={t}>{t}</span>)}</div>
          {expanded === p.no && <ul className="details">{p.bullets.map(b => <li key={b}>{b}</li>)}</ul>}
          <button onClick={() => setExpanded(expanded === p.no ? "" : p.no)}>
            {expanded === p.no ? "Close details −" : "View details ↗"}</button>
        </article>)}</div>
      </section>

      <section className="section ruled" id="skills">
        <Heading label="04 — CAPABILITIES" title="Tools & technical skills." />
        <div className="skill-grid">{skillGroups.map(group => 
          <div className="skill-group" key={group.title}>
            <h3>{group.title}
              </h3>{group.skills.map(s => 
              <div className="skill" key={s}><span>{s}</span>
              <span>↗</span></div>)}</div>)}</div>
      </section>

      <section className="contact" id="contact"><div>
        <span className="eyebrow">05 — CONTACT</span>
        <h2>Let’s build something<br/>
        <em>that works.</em>
        </h2><p>Interested in engineering, automation, controls or industrial software opportunities? Let's connect.</p></div>
        <div className="contact-links">
          <a  href="https://mail.google.com/mail/?view=cm&fs=1&to=aashikadam240@gmail.com"
              target="_blank"
              rel="noreferrer">
            Email me <span>↗</span></a><a href="https://www.linkedin.com/in/aashik-s-78b8a21b1/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BExhUeO2tR62il%2BWQbYzobw%3D%3D" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a><a href="https://github.com/Aashik-S" target="_blank" rel="noreferrer">GitHub <span>↗</span></a></div></section>
    </main>
    <footer><a className="brand" href="#home"><span className="brand-mark">AS</span>AASHIK S.</a><span>© {new Date().getFullYear()} Aashik S. Built with React.</span><a href="#home">BACK TO TOP ↑</a></footer>
  </>;
}
