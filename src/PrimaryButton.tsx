import React from 'react';

interface PrimaryButtonProps {
  label: string;
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({ label }) => {
  return <button>{label}</button>;
}

export default PrimaryButton;
