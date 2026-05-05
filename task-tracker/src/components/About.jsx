import { Link } from "react-router-dom";

const About = () => {
  return (
    <div>
      <h5>Version 1.0.0</h5>
      {/* <a href="/">Go back</a> */}
      <Link to="/" className="link">
        Go Back
      </Link>
    </div>
  );
};

export default About;
