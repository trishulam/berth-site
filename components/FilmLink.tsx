import Link from "next/link";
import { FILM_LENGTH } from "./film";

export default function FilmLink() {
  return (
    <Link className="textlink" href="/film">
      <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M2.5 1v10l8-5z" fill="currentColor" /></svg>
      Watch the film · {FILM_LENGTH}
    </Link>
  );
}
