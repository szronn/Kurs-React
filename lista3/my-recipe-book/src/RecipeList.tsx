import RecipeCard from "./RecipeCard"
import { useRecipeContext } from "./RecipeContext";
import { useSearchContext } from "./SearchContext";

function RecipeList() {
    const {recipes, toggleRecipe, deleteRecipe} = useRecipeContext();
    const {search, showFavourite} = useSearchContext();
    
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