import React from 'react';

interface MenuProps {
  links?: string[];
}

const Menu: React.FC<MenuProps> = ({ links = ["Home", "Courses", "About", "Contact"] }) => {
  return (
    <nav>
      <ul style={{ display: 'flex', listStyle: 'none', gap: '15px' }}>
        {links.map((link, index) => (
          <li key={index}>{link}</li>
        ))}
      </ul>
    </nav>
  );
}

export default Menu;
