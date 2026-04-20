import { createContext, useContext, useReducer, type PropsWithChildren } from "react";
import type { Recipe, RecipeAction} from "./types"

function recipeReducer(state: Recipe[], action: RecipeAction) {
    switch (action.type) {
        case "ADD_RECIPE": {
            const newRecipe: Recipe = {
                ...action.payload, id: crypto.randomUUID()
                // id: crypto.randomUUID(),
                // title: action.payload.title,
                // contents: action.payload.contents,
                // isFavourite: action.payload.isFavourite,
            };
            return [...state, newRecipe];
        };
        case "TOGGLE_RECIPE": {
            return state.map((recipe) => 
                recipe.id === action.payload.id
                    ? {...recipe, isFavourite: !recipe.isFavourite}
                    : recipe,
            );
        };
        case "DELETE_RECIPE": {
            return state.filter((recipe) =>
                recipe.id !== action.payload.id
            );
        };
        default:
            return state;
    }
}

interface RecipeContextType {
    recipes: Recipe[];
    addRecipe: (title: string, contents: string) => void;
    toggleRecipe: (id: string) => void;
    deleteRecipe: (id: string) => void;
}

const RecipeContext = createContext<RecipeContextType | undefined>(undefined);

interface Props {
    init: Recipe[];
}

const RecipeProvider: React.FC<PropsWithChildren<Props>> = ({init, children}) => {
    const [recipes, dispatch] = useReducer(recipeReducer, init);

    const handleAddRecipe = (title: string, contents: string) => {
        dispatch({
            type: "ADD_RECIPE",
            payload: {
                title,
                contents,
                isFavourite: false,
            }
        })
    };

    const handleToggleRecipe = (id: string) => {
        dispatch({
            type: "TOGGLE_RECIPE",
            payload: {
                id,
            }
        })
    };

    const handleDeleteRecipe = (id: string) => {
        dispatch({
            type: "DELETE_RECIPE",
            payload: {
                id,
            }
        })
    };

    return (
        <RecipeContext.Provider value={{recipes, addRecipe: handleAddRecipe, toggleRecipe: handleToggleRecipe, deleteRecipe: handleDeleteRecipe}}>
            {children}
        </RecipeContext.Provider>
    );
}

const useRecipeContext = () => {
    const ctx = useContext(RecipeContext);
    if(!ctx) {
        throw new Error('useRecipeContex must be called within a RecipeProvider');
    }
    return ctx
}




export {useRecipeContext, RecipeProvider, RecipeContext};

