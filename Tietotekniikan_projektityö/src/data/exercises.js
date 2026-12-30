/* Harjoituskategoriat ja niiden harjoitukset.
   Etusivu ja harjoitusten valintasivu käyttävät samaa dataa. */

import { Wind, PersonStanding, Flower2 } from "lucide-react";

const placeholderExercises = [
  { id: "harjoitus-1", name: "Harjoitus 1", duration: "1 min", description: "Lyhyt kuvaus harjoituksesta." },
  { id: "harjoitus-2", name: "Harjoitus 2", duration: "1 min", description: "Lyhyt kuvaus harjoituksesta." },
  { id: "harjoitus-3", name: "Harjoitus 3", duration: "1 min", description: "Lyhyt kuvaus harjoituksesta." },
];

export const categories = [
  { id: "hengitys", name: "Hengitysharjoitukset", icon: Wind, exercises: placeholderExercises },
  { id: "keho", name: "Keholliset harjoitukset", icon: PersonStanding, exercises: placeholderExercises },
  { id: "mieli", name: "Mielen palautuminen", icon: Flower2, exercises: placeholderExercises },
];
