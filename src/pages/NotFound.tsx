import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="wrap notfound">
      <h1>Faille temporelle</h1>
      <p>Cette page n'existe ni dans le passé, ni dans le futur.</p>
      <p className="row center"><Link className="btn" to="/">Portail temporel</Link><Link className="btn-ghost" to="/passe">Le Passé</Link><Link className="btn-ghost" to="/futur">Le Futur</Link></p>
    </div>
  );
}
