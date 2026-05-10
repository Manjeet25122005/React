import { useState, useEffect } from "react";

function ResizeComponent() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
    
    }
    console.log("Event Listener Added");
    window.addEventListener("resize", handleResize);

    // cleanup (very important)
    return () => {
      console.log("Event Listener Removed");
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div>
      <h2>Window Width: {width}px</h2>
    </div>
  );
}

export default ResizeComponent;
