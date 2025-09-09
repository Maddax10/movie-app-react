import { React } from "react";
import "./Search.scss";
const Search = ({ SearchTerm, SetSearchTerm }) => {
	return <input className="search-bar" type="text" placeholder="Search through thousands of movies" value={SearchTerm} onChange={(event) => SetSearchTerm(event.target.value)} />;
};

export default Search;
