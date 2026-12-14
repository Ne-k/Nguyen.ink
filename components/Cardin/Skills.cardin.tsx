import { File, FILES, Key, Kw, L, Pu, Str } from "./Code.cardin";
import { alsoKnows, skills } from "./skills.data";

const file = FILES[2];

// An object key as TypeScript would need it written: bare if it is an identifier, quoted if not.
const keyFor = (name: string) => {
  const key = name.toLowerCase();
  return /^[a-z_$][\w$]*$/.test(key) ? <Key>{key}</Key> : <Str>{key}</Str>;
};

const List = ({ items }: { items: string[] }) => (
  <>
    <Pu>[</Pu>
    {items.map((item, i) => (
      <span key={item}>
        <Str>{item}</Str>
        {i < items.length - 1 ? <Pu>, </Pu> : null}
      </span>
    ))}
    <Pu>]</Pu>
  </>
);

const Skills = () => (
  <File {...file}>
    <L>
      <Kw>export const</Kw> <Key>skills</Key> <Pu>= {"{"}</Pu>
    </L>
    {skills.map((skill) => (
      <div key={skill.name} className="blk">
        <L indent={1}>
          {keyFor(skill.name)}
          <Pu>: {"{"}</Pu>
        </L>
        <L indent={2}>
          <Key>use</Key>
          <Pu>: </Pu>
          <Str>{skill.blurb}</Str>
          <Pu>,</Pu>
        </L>
        <L indent={2}>
          <Key>tools</Key>
          <Pu>: </Pu>
          <List items={skill.tags} />
          <Pu>,</Pu>
        </L>
        <L indent={1}>
          <Pu>{"},"}</Pu>
        </L>
      </div>
    ))}
    <L>
      <Pu>{"}"}</Pu> <Kw>as const</Kw>
      <Pu>;</Pu>
    </L>
    <L />
    <L>
      <Kw>export const</Kw> <Key>alsoComfortable</Key> <Pu>= </Pu>
      <List items={alsoKnows} />
      <Pu>;</Pu>
    </L>
  </File>
);

export default Skills;
