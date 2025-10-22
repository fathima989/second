import { useState } from "react";

function Button(props) {
    const[count, setCount] = useState(5);
  return (
    <div>
      <p>{props.label}:{count}</p>
      <button onClick={() => setCount(count + 1)}>incrimenter</button>
    </div>
  );
}
export default Button;