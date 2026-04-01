function GenreSelector({ selectedGenre, setSelectedGenre}) {
    return (
        <div> 
            <h2>Select a Genre</h2>
            <button onClick={() => setSelectedGenre("fiction")}>Fiction</button>
            <button onClick={() => setSelectedGenre("non-fiction")}>Non-Fiction</button>
            <button onClick={() => setSelectedGenre("children")}>Children</button>

            <p>Currently viewing: {selectedGenre}</p>
            
        </div> 
    );
}
export default GenreSelector;