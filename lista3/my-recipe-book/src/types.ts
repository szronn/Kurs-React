export interface Recipe {
    id: string;
    title: string;
    contents: string;
    isFavourite: boolean;
}

interface AddRecipeAction {
    type: "ADD_RECIPE";
    payload: {
        title: string;
        contents: string;
        isFavourite: boolean;
    };
}

interface ToggleRecipeAction {
    type: "TOGGLE_RECIPE";
    payload: {
        id: string;
    };
}

interface DeleteRecipeAction {
    type: "DELETE_RECIPE";
    payload: {
        id: string;
    };
}

export type RecipeAction =
    | AddRecipeAction
    | ToggleRecipeAction
    | DeleteRecipeAction;


export interface SearchData {
    search: string;
    showFavourite: boolean;
}

interface SetSearchAction {
    type: "SEARCH";
    payload: {
        search: string;
    };
}

interface ToggleShownAction {
    type: "TOGGLE_SHOWN";
};

export type SearchAction =
    | SetSearchAction
    | ToggleShownAction;
