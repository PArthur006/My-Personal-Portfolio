import React from 'react';
import './Header.css';
import { HashLink } from 'react-router-hash-link';
import { useLocation } from 'react-router-dom';
import ThemeSwitcher from '../ThemeSwitcher/ThemeSwitcher';

function Header() {
  const { pathname } = useLocation();

  return (
    <header id="navbar">
      <div className="navbar-inner">
        <HashLink smooth to="/#" className="navbar-brand" aria-label="Ir para o início">
          parthur<span className="brand-dot">.dev</span>
        </HashLink>
        <nav aria-label="Navegação principal">
          <HashLink
            smooth
            to="/#"
            className={pathname === '/' ? 'nav-active' : ''}
            aria-current={pathname === '/' ? 'page' : undefined}
          >
            Início
          </HashLink>
          <HashLink smooth to="/#about">Sobre</HashLink>
          <HashLink
            smooth
            to="/projects#"
            className={pathname === '/projects' ? 'nav-active' : ''}
            aria-current={pathname === '/projects' ? 'page' : undefined}
          >
            Projetos
          </HashLink>
          <HashLink smooth to="/#contact">Contato</HashLink>
          <ThemeSwitcher />
        </nav>
      </div>
    </header>
  );
}

export default Header;
