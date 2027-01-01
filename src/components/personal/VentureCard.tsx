// One "Also running" box, dressed as the site it opens: its colours, type and hero picture.
import { Link } from "react-router-dom";
import wolf from "@/assets/alpha-prep/wolf.svg";
import racket from "@/assets/hero-badminton.jpg";
import windowPhoto from "@/assets/mist-window.jpg";

const LOOKS: Record<string, { look: string; headline: string; art: string; artClass: string }> = {
  "/stringing": {
    look: "venture-stringing",
    headline: "String your racket like a pro",
    art: racket,
    artClass: "inset-0 h-full w-full object-cover",
  },
  "https://mistwindowcleaning.ca": {
    look: "venture-mist",
    headline: "Sparkling clean windows, guaranteed",
    art: windowPhoto,
    artClass: "inset-0 h-full w-full object-cover",
  },
  "/alpha-prep": {
    look: "venture-alpha",
    headline: "Need tutoring?",
    art: wolf,
    artClass: "-right-6 top-0 h-full w-1/2 object-contain object-right",
  },
};

const VentureCard = ({ name, href, description }: { name: string; href: string; description: string }) => {
  const v = LOOKS[href];
  const className = `venture ${v?.look ?? ""} relative flex min-h-60 items-center overflow-hidden rounded-xl p-6 text-left md:p-10`;
  const body = (
    <>
      {v && <img src={v.art} alt="" loading="lazy" className={`absolute ${v.artClass}`} />}
      <span className="venture-shade absolute inset-0" />
      <span className="relative block max-w-[75%] md:max-w-[60%]">
        <span className="venture-name block text-sm font-semibold uppercase tracking-wide">{name}</span>
        <span className="venture-title mt-2 block text-3xl leading-tight md:text-5xl">{v?.headline ?? name}</span>
        <span className="mt-3 block opacity-80">{description}</span>
      </span>
    </>
  );
  return href.startsWith("/") ? (
    <Link to={href} className={className}>
      {body}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {body}
    </a>
  );
};

export default VentureCard;
