import { useState, useEffect } from "react";
import { useParams, Link, useNavigate, useLocation } from "react-router-dom";

import Button from "./Button";

const TaskDetails = () => {
  const [task, setTask] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const params = useParams();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    const fetchTask = async () => {
      const res = await fetch(`http://localhost:7000/tasks/${params.id}`);

      if (res.status === 404) {
        navigate("/");
      }
      const data = await res.json();
      console.log(data);
      setTask(data);
      setLoading(false);
    };
    fetchTask();
  }, []);

  return (
    <div>
      {loading ? (
        <h3>Loading...</h3>
      ) : (
        <div className="detail">
          <h3>{task.title}</h3>
          <hr />
          <p>{task.day}</p>
          <p>{task.reminder.toString()}</p>
          {/* <Link to="/" className="link">
            Back
          </Link> */}
          <Button text="Go Back" onAdd={() => navigate(-1)} color="maroon" />

          <h6>This is located at: {pathname}</h6>
        </div>
      )}
    </div>
  );
};

export default TaskDetails;
