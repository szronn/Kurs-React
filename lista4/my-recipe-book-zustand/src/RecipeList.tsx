import RecipeCard from "./RecipeCard"
import { useRecipeStore } from "./RecipeStore";
import { useSearchStore } from "./SearchStore";

function RecipeList() {
    const recipes = useRecipeStore((state) => state.recipes);
    const toggleRecipe = useRecipeStore((state) => state.toggleRecipe);
    const deleteRecipe = useRecipeStore((state) => state.deleteRecipe);
    const search = useSearchStore((state) => state.search);
    const showFavourite = useSearchStore((state) => state.showFavourite);
    
    const filtered = recipes.filter((r) =>
        r.isFavourite || !showFavourite
    ).filter((r) => (
        r.title.includes(search) || r.contents.includes(search)
    ));
    
    return (
        <ul>
            {filtered.map((r) =>
            <li key={r.id}> 
                <RecipeCard 
                    title={r.title} 
                    contents={r.contents}
                    isFavourite={r.isFavourite}
                    toggleFavourite = {() => toggleRecipe(r.id)}
                    remove = {() => deleteRecipe(r.id)}    
                />
            </li>
            )}
        </ul>
    )
}

export default RecipeList;