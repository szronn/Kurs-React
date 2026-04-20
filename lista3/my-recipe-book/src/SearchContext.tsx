import type { SearchData, SearchAction } from "./types"
import { createContext, useContext, useReducer } from "react";

function searchReducer(state: SearchData, action: SearchAction) {
    switch (action.type) {
        case "SEARCH": {
            return {...state, search: action.payload.search};
        };
        case "TOGGLE_SHOWN": {
            return {...state, showFavourite: !state.showFavourite};
        };
        default: {
            return state;
        };
    }
}


interface SearchContextType {
    search: string;
    showFavourite: boolean;
    setSearch: (search: string) => void;
    toggleShown: () => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

const SearchProvider = ({children}: React.PropsWithChildren) => {
    const [searchData, dispatch] = useReducer(searchReducer, {search: '',showFavourite: false});

    const handleSetSearch = (search: string) => {
        dispatch({
            type: "SEARCH",
            payload: {
                search: search.trim(),
            }
        })
    }

    const handleToggleShown = () => {
        dispatch({
            type: "TOGGLE_SHOWN",
        })
    }

    return (
        <SearchContext.Provider value={{
            search: searchData.search, 
            showFavourite: searchData.showFavourite,
            setSearch: handleSetSearch,
            toggleShown: handleToggleShown,
        }}>
            {children}
        </SearchContext.Provider>
    )
}

const useSearchContext = () => {
    const ctx = useContext(SearchContext);
    if(!ctx) {
        throw new Error('useSearchContex must be called within a SearchProvider');
    }
    return ctx
}

export {useSearchContext, SearchProvider, SearchContext}