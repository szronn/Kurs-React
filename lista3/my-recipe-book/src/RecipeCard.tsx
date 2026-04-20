import { useState } from "react";

interface Props {
    title: string;
    contents: string;
    isFavourite: boolean;
    toggleFavourite: () => void;
    remove: () => void;
}

function RecipeCard({title, contents, isFavourite, toggleFavourite, remove}: Props) {
    const [showMore, setShowMore] = useState(false);
    const cardStyle = isFavourite ? "favourite-card" : "recipe-card";
    return (
        <div className={cardStyle}>
            <h3>{title}</h3>
            {showMore ?
                (<>
                <button
                    className="show-more-btn" 
                    onClick = {() => setShowMore(false)}>
                    Show less
                </button>
                <p>
                    {contents}
                </p>
                </>):
                (<button 
                    className = "show-more-btn"
                    onClick = {() => setShowMore(true)}>
                    Show more
                </button>)
            }
            <br></br>
            <div>
                <button
                    className="fav-btn" 
                    onClick={toggleFavourite}>
                    {isFavourite ? "remove from favourites" : "add to favourites"}
                </button>
                <button
                    className="btn-delete" 
                    onClick={remove}>
                    remove recipe
                </button>
            </div>
        </div>
    )
}

export default RecipeCard;