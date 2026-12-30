/* Harjoituksen valintasivu.
   Näyttää valitun kategorian harjoitukset. Kategoria tulee osoitteesta,
   esim. /harjoitukset/hengitys */

import { Link, useParams } from "react-router-dom";
import { ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { categories } from "../data/exercises";
import "./Home.css";
import "./Exercises.css";

function Exercises() {
  const { categoryId } = useParams();
  const category = categories.find((c) => c.id === categoryId);

  if (!category) {
    return (
      <main className="home">
        <Link to="/" className="back-link">
          <ChevronLeft size={20} aria-hidden="true" />
          Takaisin
        </Link>
        <h1>Kategoriaa ei löytynyt</h1>
      </main>
    );
  }

  return (
    <main className="home">
      <Link to="/" className="back-link">
        <ChevronLeft size={20} aria-hidden="true" />
        Takaisin
      </Link>

      <h1>{category.name}</h1>
      <p>Valitse harjoitus.</p>

      <div className="categories">
        {category.exercises.map((exercise) => (
          <button key={exercise.id} className="category-card exercise-card">
            <span className="exercise-info">
              <span className="exercise-name">{exercise.name}</span>
              <span className="exercise-description">{exercise.description}</span>
              <span className="exercise-duration">
                <Clock size={16} aria-hidden="true" />
                {exercise.duration}
              </span>
            </span>
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        ))}
      </div>
    </main>
  );
}

export default Exercises;
