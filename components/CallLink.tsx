import Arrow from "./Arrow";
import { CALL_HREF } from "./links";

export default function CallLink({ onClick }: { onClick?: () => void }) {
  return (
    <a className="btn" href={CALL_HREF} onClick={onClick}>
      Book a 20-minute call <Arrow />
    </a>
  );
}
