import { site } from "../../lib/site";
import { A, File, FILES, H, L } from "./Code.cardin";
import NowPlaying from "./NowPlaying.cardin";

const file = FILES[4];

const Life = () => (
  <File {...file}>
    <L>
      <H level={2}>Behind a camera</H>
    </L>
    <L />
    <L>
      I shoot stills on a Sony A7R IV and video on an A7 IV. For two years that
      meant running multi-camera setups and live switching for IConnect007 at
      trade shows in Anaheim. These days it is mostly whatever catches my eye on
      a weekend, plus the occasional sports sideline.
    </L>
    <L />
    <L>
      <A href={site.instagram}>See what I have been shooting</A>
    </L>
    <L />
    <L>
      <H level={2}>On repeat</H>
    </L>
    <L />
    <L>
      <NowPlaying variant="line" />
    </L>
  </File>
);

export default Life;
