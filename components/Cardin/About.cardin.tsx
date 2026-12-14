import { File, FILES, H, Key, L, Pu } from "./Code.cardin";

const file = FILES[1];

// The quick facts sit in the file's front matter, where a Markdown file keeps its metadata.
const facts = [
  [
    "studying",
    "Computer science, cybersecurity track. PCC now, Oregon State after that",
  ],
  [
    "working",
    "C/C++ embedded developer at the OPEnS Lab, on Loom V4 and the Evaporometer",
  ],
  [
    "volunteering",
    "AV crew at FIRST Robotics events, the same ones I used to compete in",
  ],
  [
    "shooting",
    "Sony A7R IV and A7 IV. Stills, video, the occasional sports sideline",
  ],
];

const About = () => (
  <File {...file}>
    <L>
      <Pu>---</Pu>
    </L>
    {facts.map(([key, value]) => (
      <L key={key}>
        <Key>{key}</Key>
        <Pu>: </Pu>
        {value}
      </L>
    ))}
    <L>
      <Pu>---</Pu>
    </L>
    <L />
    <L>
      <H level={2}>About me</H>
    </L>
    <L />
    <L>
      I got into this through robotics. In 2021 I joined FRC Team 7034 and FTC
      Team 10332 as a software developer, which in practice meant debugging
      autonomous routines at 11pm the night before a match with the whole team
      watching.
    </L>
    <L />
    <L>
      Later I got more interested in where systems break than in making them
      work, which is how I ended up on the cybersecurity track, working through
      penetration testing and digital forensics.
    </L>
    <L />
    <L>
      The rest of my time goes to firmware at the OPEnS Lab and a couple of
      Linux servers I keep running for no good reason. One of my old Discord
      bots reached about six thousand servers before I archived it, which is
      still the strangest thing on my GitHub.
    </L>
  </File>
);

export default About;
