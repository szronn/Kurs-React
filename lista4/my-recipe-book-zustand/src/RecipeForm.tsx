import { useRecipeStore } from "./RecipeStore";
import { useState } from "react";

function RecipeForm() {
    const addRecipe = useRecipeStore((state) => state.addRecipe);
    const [title, setTitle] = useState('');
    const [contents, setContents] = useState('');
    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();
        addRecipe(title.trim(), contents);
        setTitle('');
        setContents('');
    }
    return (
        <form 
            className="add-recipe-form"
            onSubmit={handleSubmit}>
            <h3>Add a recipe</h3>
            <input
                type="text"
                placeholder="Recipe Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
                placeholder="Recipe contents"
                value={contents}
                onChange={(e) => setContents(e.target.value)}
            />
            <button type = "submit">Add a recipe</button>
        </form>
    )
}

export default RecipeForm;