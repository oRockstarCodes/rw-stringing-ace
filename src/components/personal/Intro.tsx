import { me } from "@/data/personal";
import WideLine from "./WideLine";

// The start-up card that covers the home page on a visit's first load. Home animates it.
const Intro = () => (
  <div data-intro="panel" aria-hidden="true" className="fixed inset-0 z-[100] grid place-items-center bg-background">
    <div className="w-[min(78vw,640px)]">
      <div className="overflow-hidden">
        <div data-intro="name">
          <WideLine text={me.name.toUpperCase()} width={1200} />
        </div>
      </div>
      <div data-intro="rule" className="mt-4 h-1.5 origin-left bg-accent" />
    </div>
  </div>
);

export default Intro;
