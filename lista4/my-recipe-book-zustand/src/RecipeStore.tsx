import type { Recipe } from "./types"
import { create } from "zustand";


const initialRecipes : Recipe[] = [
  {id: crypto.randomUUID(), title: "chlebek", 
    contents: `Procedura.
  1. Wymieszać wszystkie składniki w misce
  2. Natłuszczyć blaszkę keksówkę
  3. Odłozyć 250 g masy na kolejny zakwas
  4. Przełozyć resztę masy do blaszki
  5. Przykryć szmatką i odczekać 6-10 godzin
  6. Piec 40-60 minut, przez pierwsze 10 minut w temp. 220oC, potem zmniejszamy do 190oC
  7. Wyciągnąć z blaszek zaraz po upieczeniu i pozwolić odparować bez przykrywania przez około godzine`,
    isFavourite: false},
  {id: crypto.randomUUID(), title: "szarlotka",
    contents: `Jabłka obrać, pokroić na ćwiartki i wyciąć gniazda nasienne. 
  Pokroić na mniejsze kawałki i włożyć do szerokiego garnka lub na głęboką patelnię.
  Dodać cukier i cynamon i smażyć przez ok. 20 minut co chwilę mieszając, aż jabłka zmiękną i zaczną się rozpadać.`,
    isFavourite: true},
]; 

interface RecipeStore {
    recipes: Recipe[];
    addRecipe: (title: string, contents: string) => void;
    toggleRecipe: (id: string) => void;
    deleteRecipe: (id: string) => void;
}

export const useRecipeStore = create<RecipeStore>((set) => ({
   recipes: initialRecipes,

  addRecipe: (title, contents) =>
    set((state) => ({
      recipes: [
        ...state.recipes,
        {
          id: crypto.randomUUID(),
          title,
          contents,
          isFavourite: false,
        },
      ],
    })),

  toggleRecipe: (id) =>
    set((state) => ({
      recipes: state.recipes.map((recipe) =>
        recipe.id === id
          ? { ...recipe, isFavourite: !recipe.isFavourite }
          : recipe
      ),
    })),

  deleteRecipe: (id) =>
    set((state) => ({
      recipes: state.recipes.filter((recipe) => recipe.id !== id),
    })),
}));


