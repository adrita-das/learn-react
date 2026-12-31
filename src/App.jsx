import { createRoot } from "react-dom/client";
import "./App.css";
// import { Fragment } from "react";

/** Challenge: 
 * Move the `main` element into its own component called "MainContent" 
 * and render that component inside the Page component.
 * 
 * Do the same with the `footer` element, moving it into a new
 * component called "Footer"
*/

const root = createRoot(document.getElementById("root"));

function Header() {
  return (
    <header>
      <img src="src/assets/react.svg" />
    </header>
  );
}

function MainComponent() {
  return (
    <main>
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
    <footer>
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
