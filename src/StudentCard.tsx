import React from 'react';

interface StudentCardProps {
  name: string;
  group: string;
  track: string;
}

const StudentCard: React.FC<StudentCardProps> = ({ name, group, track }) => {
  return (
    <div style={{ border: '1px solid gray', padding: '10px', margin: '10px' }}>
      <h3>{name}</h3>
      <p>Group: {group}</p>
      <p>Track: {track}</p>
    </div>
  );
}

export default StudentCard;
