import { createRoot } from "react-dom/client";
import "./App.css";
// import { Fragment } from "react";


/**
 * Challenge:
 * 
 * - Add a `nav` > `ul` > `li` (x3). The 3 items should say:
 *   "Pricing", "About", and "Contact"
 */

const root = createRoot(document.getElementById("root"));

function Header() {
  return (
    <header className="header">
          <img src="src/assets/react.svg" />
          <nav className="nav-style">
              <ul className="nav-list">
                  <li className="nav-list-item">Pricing</li>
                  <li className="nav-list-item">About</li>
                  <li className="nav-list-item">Contact</li>
    
              </ul>
          </nav>
    </header>
  );
}

function MainComponent() {
  return (
    <main className="main">
      <h1>Reasons I'm excited to learn React</h1>
      <ol>
        <li>
          React is a popular library, so I will be able to fit in with all the
          coolest devs out there! 😎
        </li>
        <li>
          I am more likely to get a job as a front end developer if I know React
        </li>
      </ol>
    </main>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <small>© 2024 Adrita development. All rights reserved.</small>
    </footer>
  );
}

function Page() {
  return (
    <>
      <Header />

      <MainComponent />

      <Footer />
    </>
  );
}

root.render(<Page />);
