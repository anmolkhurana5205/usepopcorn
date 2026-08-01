import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import StarRating from "./StarRating";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
    {/* <StarRating maxStar={10} />
    <StarRating maxStar={5} color="red" size={24} defaultRating={4} />
    <StarRating maxStar={15} color="purple" size={20} />
    <StarRating
      maxStar={5}
      color="green"
      size={32}
      className="test"
      messages={["Poor", "Bad", "Okay", "Good", "Excellent"]}
    /> */}
  </React.StrictMode>,
);
