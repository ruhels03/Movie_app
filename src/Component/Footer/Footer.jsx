import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer id="container" style={{backgroundColor:'black'}}>
      <div id="part1">
        <div id="companyinfo">
          <a id="sitelink" href="#"><span className='first-letter'>Q</span>uickShow</a>
          <p id="detail">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Culpa minima consequuntur ut laudantium officiis necessitatibus, maiores adipisci possimus.
          </p>
        </div>

        <div id="explore">
          <p id="txt1">Company</p>
          <a className="link" href="#">Home</a>
          <a className="link" href="#">About us</a>
          <a className="link" href="#">Contact us</a>
          <a className="link" href="#">Privacy policy</a>
        </div>

        <div id="visit">
          <p id="txt2">Get in touch</p>
          <a className='link' href="#">+1-212-456-7890</a>
          <a className='link' href="#">contact@emple.com</a>
        </div>
      </div>

      <div id="part2">
        <p id="txt6">
          <i className="icons">Copyright 2025 © GreatStack. All rights reserved.</i>
          
        </p>
      </div>
    </footer>
  );
};

export default Footer;
