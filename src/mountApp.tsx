import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

export const mount = (el: HTMLElement, props: any) => {
  const root = ReactDOM.createRoot(el);
  root.render(<App sso={props.sso} />);
}
