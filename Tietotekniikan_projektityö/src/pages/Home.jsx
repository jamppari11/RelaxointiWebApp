/* Sovelluksen etusivu.
   Sisältää harjoituskategorioiden valinnan. */

import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { categories } from "../data/exercises";
import "./Home.css";

function Home() {
  return (
    <main className="home">
      <h1>Palautumisharjoitukset</h1>
      <p>Ota hetki aikaa palautumiseen.</p>

      <h2>Valitse itsellesi sopiva harjoitus</h2>

      <div className="category-grid">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <Link
              key={category.id}
              to={`/harjoitukset/${category.id}`}
              className="category-tile"
            >
              <span className="category-icon">
                <Icon size={32} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="category-name">{category.name}</span>
              <ChevronRight className="category-chevron" size={22} aria-hidden="true" />
            </Link>
          );
        })}
      </div>
    </main>
  );
}

export default Home;
