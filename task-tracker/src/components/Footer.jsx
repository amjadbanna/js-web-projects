import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer>
      <p>Copyright - 2025 - Noman Atique</p>
      {/* <a href="/about">About</a> */}
      <Link to="/about" className="link">
        About
      </Link>
    </footer>
  );
};

export default Footer;
