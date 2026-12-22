<picture>
  <source media="(max-width: 620px)" srcset="./assets/motion/intro-mobile.svg" />
  <img src="./assets/motion/intro.svg" width="100%" alt="Chandrashekhar Ahirwar · IoT, embedded systems and web development" />
</picture>

B.Tech CSE · LNCT Group of Colleges · 2025–2029 · [LinkedIn](https://www.linkedin.com/in/chandrashekhar-ahirwar-489b86385/)

I build dashboards that explain what triggered an alert, whether it came from a mine sensor or a vehicle crash detector.

## Selected projects&nbsp; <picture><img src="./assets/motion/signal.svg" width="78" height="26" alt="" /></picture>

<a href="https://github.com/chandrashekharahirwar/ResQMine">
  <picture>
    <source media="(max-width: 620px)" srcset="./assets/motion/mine-monitor-mobile.svg" />
    <img src="./assets/motion/mine-monitor.svg" width="100%" alt="ResQMine simulation with four underground zones. Zone 2 turns red when gas, temperature and vibration raise its risk score from 0% to 80%. The control room logs a mock SMS." />
  </picture>
</a>

**[<img src="./assets/motion/sensor.svg" width="20" height="20" align="middle" alt="" /> ResQMine](https://github.com/chandrashekharahirwar/ResQMine)** · Mine safety  
I [contributed to the system architecture](https://github.com/chandrashekharahirwar/ResQMine/commit/d34fd3a5fa9d26d98244abb0bb6fea8f7e94971f) for our Smart India Hackathon prototype. The control room monitors four simulated mine zones. In this demo, a gas anomaly near the main conveyor triggers a critical alert in Zone 2.

<details>
<summary>Why is the Zone 2 risk score 80%?</summary>

<picture><img src="./assets/zone-2.svg" width="100%" alt="Zone 2 simulation. Gas adds 0.3, vibration adds 0.3 and temperature adds 0.2 for a critical score of 0.8." /></picture>

The [simulator](https://github.com/chandrashekharahirwar/ResQMine/blob/main/simulation/simulator.js) sends readings to an MQTT broker. The Node.js [risk engine](https://github.com/chandrashekharahirwar/ResQMine/blob/main/backend/src/services/riskEngine.js) scores vibration (+0.3), temperature (+0.2) and gas (+0.3). The backend sends the result to the React dashboard over [Socket.IO](https://github.com/chandrashekharahirwar/ResQMine/blob/main/backend/src/services/socketService.js). The animation shows a mock SMS and uses sample data.

</details>

<a href="https://github.com/AmitKumarPrasad1846/ResQ_RoadSoS_IITM">
<picture>
  <source media="(max-width: 620px)" srcset="./assets/motion/route-mobile.svg" />
  <img src="./assets/motion/route.svg" width="100%" alt="Illustration of an ambulance travelling to an SOS location. Open ResQ RoadSOS." />
</picture>
</a>

**[<img src="./assets/motion/beacon.svg" width="20" height="20" align="middle" alt="" /> ResQ RoadSOS](https://github.com/AmitKumarPrasad1846/ResQ_RoadSoS_IITM)** · Emergency response  
As dashboard and backend lead, I worked on a system that combines mobile SOS requests with ESP32 crash alerts. My [20 merged pull requests](https://github.com/AmitKumarPrasad1846/ResQ_RoadSoS_IITM/pulls?q=is%3Apr+is%3Amerged+author%3Achandrashekharahirwar) include changes to navigation, login links and page layouts.

## Skills

<picture>
  <source media="(max-width: 620px)" srcset="./assets/motion/stack-mobile.svg" />
  <img src="./assets/motion/stack.svg" width="100%" alt="" />
</picture>

<picture><img src="./assets/motion/code.svg" width="20" height="20" align="middle" alt="" /></picture>&nbsp; **Languages** · C, C++, Python, JavaScript  
<picture><img src="./assets/motion/browser.svg" width="20" height="20" align="middle" alt="" /></picture>&nbsp; **Web** · React, Node.js, Express, MongoDB, Socket.IO  
<picture><img src="./assets/motion/chip.svg" width="20" height="20" align="middle" alt="" /></picture>&nbsp; **Embedded systems** · Arduino, ESP32, ESP8266, MQTT

**Currently learning** &nbsp;<picture><img src="./assets/motion/learning.svg" width="278" align="middle" alt="Data structures and algorithms, Python, C/C++, embedded systems, Git and GitHub" /></picture>

## Highlights

<picture><img src="./assets/motion/award.svg" width="20" height="20" align="middle" alt="" /></picture>&nbsp; **Best Technical Execution, AI Manthan 2026** · Our team won for Smart Home Automation at IPS Academy.

<picture><img src="./assets/motion/work.svg" width="20" height="20" align="middle" alt="" /></picture>&nbsp; **Marketing Intern at Zeravia** · 2026, in collaboration with Mood Indigo, IIT Bombay.

<details>
<summary><picture><img src="./assets/motion/events.svg" width="18" height="18" align="middle" alt="" /></picture>&nbsp; Hackathons and workshops</summary>

My team, ZenithByte, was selected for **SPARK HACK 2026** at Sanskriti University. I also participated in Open Source Connect’s **OSC AI Build 1.0**.

| Event | My involvement |
| --- | --- |
| [The DevForge](https://unstop.com/o/lfn0aR6) | Hackathon participant |
| [Hack & Build](https://unstop.com/o/NbtKjYv) | Hackathon participant |
| [HackSamarth 2026](https://unstop.com/o/QVp5eLx) | Hackathon participant |
| [Avinya 2026 · Prakriti EcoInnovate Challenge](https://unstop.com/o/80dx2K7) | Challenge participant |
| [Hactoberfest × BFIT Dehradun](https://unstop.com/o/nyxE29C) | Event participant |
| [Git & GitHub · From Zero to Master](https://unstop.com/o/qaOtPB1) | Completed the Bug Busters Community workshop |
| Generative AI | Completed the Bleep Education workshop in collaboration with E-Cell, IIT Bombay |

</details>

## GitHub activity&nbsp; <picture><img src="./assets/motion/activity.svg" width="24" height="24" align="middle" alt="" /></picture>

<picture>
  <source media="(max-width: 620px)" srcset="https://raw.githubusercontent.com/chandrashekharahirwar/chandrashekharahirwar/output/activity-mobile.svg?v=2" />
  <img src="https://raw.githubusercontent.com/chandrashekharahirwar/chandrashekharahirwar/output/activity.svg?v=2" width="100%" alt="My GitHub activity over the past year. Each block is a day and taller buildings represent more contributions. Includes streaks, commits, pull requests and languages." />
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/chandrashekharahirwar/chandrashekharahirwar/output/github-snake-dark.svg?v=2" />
  <img alt="A snake follows my GitHub contributions" src="https://raw.githubusercontent.com/chandrashekharahirwar/chandrashekharahirwar/output/github-snake.svg?v=2" width="100%" />
</picture>

<a href="https://www.linkedin.com/in/chandrashekhar-ahirwar-489b86385/"><img src="./assets/motion/outro.svg" alt="Connect with Chandrashekhar on LinkedIn" width="100%" /></a>
