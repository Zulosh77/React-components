import React, { useState } from 'react';

const CourseDetails: React.FC = () => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div>
      <h3>Web and Internet Technologies</h3>
      <button onClick={() => setShowDetails(!showDetails)}>
        {showDetails ? "Hide details" : "Show details"}
      </button>
      {showDetails && (
        <p>
          This course covers HTML, CSS, JavaScript, and basic React components.
        </p>
      )}
    </div>
  );
}

export default CourseDetails;
