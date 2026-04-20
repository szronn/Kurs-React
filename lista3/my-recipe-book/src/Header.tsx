import { useSearchContext } from "./SearchContext";
import { useState } from "react";

function Header() {
    const {toggleShown, showFavourite} = useSearchContext();
    const btnStyle = showFavourite ? "fav-btn-on" : "fav-btn";
    return (
        <div className="header">
            <SearchForm/>
            <button
                className={btnStyle} 
                onClick={toggleShown}>
                Show favourites only
            </button>
        </div>
    )
}

function SearchForm() {
    const { setSearch } = useSearchContext()
    const [toSearch, setToSearch] = useState('');
    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();
        setSearch(toSearch);
    }
    return (
        <form 
            className = "search-form" 
            onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="searh for a recipe"
                value={toSearch}
                onChange={(e) => setToSearch(e.target.value)}
            />
            <button type = "submit">Search</button>
        </form>
    )
}

export default Header
