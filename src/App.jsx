import { createElement } from "react";
import { createRoot } from "react-dom/client";

 

// const reactElemet = createElement("h1",null,"hello from React")

// createRoot(document.getElementById('root')).render(
//   //createElement('h1', null,'Hello from React')
//   reactElemet
// )

const root = createRoot(document.getElementById('root'))

const reactEl = createElement('h3',null,'Hi, React!')


root.render(
  reactEl

)