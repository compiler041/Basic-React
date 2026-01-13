import { useRef } from "react";

export default function Click() {
  const clicks = useRef(0);

  function handleClick() {
    clicks.current++;
    console.log("Clicks:", clicks.current);
  }

  return <button onClick={handleClick}>Click me</button>;
}



