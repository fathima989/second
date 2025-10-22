import  React  from "react";
import { Link } from "react-router-dom";
function Header(){
    return(
        <header class="">
            <nav className="bg-red">
                <Link to="/">Accueil</Link>
                <Link to="/catalogue">Catalogue</Link>
                <Link to="/assistantIA">Conseil IA</Link>
                <Link to="/contact">Contact</Link>
            </nav>
        </header>
    );
}

export default Header;