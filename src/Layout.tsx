import React from 'react';
import './Layout.css';

interface LayoutProps {
  children: React.ReactNode;
}

const Header: React.FC = () => {
  return (
    <header className="header">
      <h1>Engineering College Portal</h1>
    </header>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <small>© 2025 Engineering College</small>
    </footer>
  );
};

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="layout-container">
      <Header />
      <main className="main-content">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
