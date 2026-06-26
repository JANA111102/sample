import { createRoot } from "react-dom/client";
import App from "./App";

let reactRoot = createRoot(document.getElementById("root"));
reactRoot.render(<h1>Hello</h1>);
reactRoot.render("Hello");

reactRoot.render(<App/>)
