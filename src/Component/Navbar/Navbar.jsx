import React from "react";
import "./Navbar.css";
import { CiSearch } from "react-icons/ci";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div id="sitelink1">
        <a href="#">
          <span className="first-letter">Q</span>uickShow
        </a>
      </div>
      <div className="top">
        <a className="tap" href="#">
          Home
        </a>
        
        <a className="tap" href="#">
          Movies
        </a>

        <a className="tap" href="#">
          Theatres
        </a>
        <a className="tap" href="#">
          Releases
        </a>
      </div>
      <div className="end">
        <form className="form-inline">
          <div className="react-icon">
            <CiSearch />
          </div>

          <button className="btn btn-danger" type="submit">
            Login
          </button>
        </form>
      </div>
    </nav>
  );
};

export default Navbar;
