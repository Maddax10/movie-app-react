import { useState } from "react";
import "./App.css";
import Search from "./components/Search.jsx";

function App() {
	const [SearchTerm, SetSearchTerm] = useState("");
	return (
		<main>
			<div className="pattern" />

			<div className="wrapper">
				<header>
					<h1>Find Movies You'll Enjoy Without The Hassle</h1>
					<Search SearchTerm={SearchTerm} SetSearchTerm={SetSearchTerm} />
				</header>
			</div>
		</main>
	);
}

export default App;
