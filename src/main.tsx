import { createRoot } from "react-dom/client";
import App from "./app/App.tsx";
import "./styles/index.css";

document.title = "Driver License Portal";

const link = document.createElement("link");
link.rel = "icon";
link.href = "/logo.png";
document.head.appendChild(link);

createRoot(document.getElementById("root")!).render(<App />);