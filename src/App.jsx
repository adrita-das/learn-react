import { createRoot } from "react-dom/client";
import "./App.css";

const root = createRoot(document.getElementById("root"));

function Page() {
  return (
    
      <ol>
        <li>Was first release in 2013</li>
        <li>Was originally created by Jordan Walke</li>
        <li>Has well over 200K stars on GitHub</li>
        <li>Is maintained by Meta</li>
        <li>Powers thousands of enterprise apps, including mobile apps</li>
      </ol>
   
  );
}

root.render(
  
    <Page />
);

