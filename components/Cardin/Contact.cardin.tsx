import { site } from "../../lib/site";
import { Com, File, FILES, Key, Kw, L, Pu, Str } from "./Code.cardin";

const file = FILES[5];

const channels = [
  { key: "email", text: site.email, url: `mailto:${site.email}` },
  { key: "github", text: "Ne-k", url: site.github },
  { key: "linkedin", text: "Cardin Nguyen", url: site.linkedin },
  { key: "discord", text: "Direct message", url: site.discord },
  { key: "instagram", text: "nekk.ng", url: site.instagram },
  { key: "spotify", text: "What I listen to", url: site.spotify },
];

const Contact = () => (
  <File {...file}>
    <L>
      <Com>
        {
          "// Internships, freelance backend work, security projects, or a question about a repo."
        }
      </Com>
    </L>
    <L>
      <Kw>export const</Kw> <Key>contact</Key> <Pu>= {"{"}</Pu>
    </L>
    {channels.map((channel) => (
      <L key={channel.key} indent={1}>
        <Key>{channel.key}</Key>
        <Pu>: </Pu>
        <Str href={channel.url}>{channel.text}</Str>
        <Pu>,</Pu>
      </L>
    ))}
    <L>
      <Pu>{"};"}</Pu>
    </L>
    <L />
    <L>
      <Com>
        {`// © ${new Date().getFullYear()}. Built in Next.js, hosted on a domain I probably overpaid for.`}
      </Com>
    </L>
  </File>
);

export default Contact;
