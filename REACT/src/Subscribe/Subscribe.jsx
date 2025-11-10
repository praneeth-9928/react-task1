import { useState } from "react";

function Subscribe() {
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleClick = () => {
    setIsSubscribed(!isSubscribed);
  };

  return (
    <button onClick={handleClick}>
      {isSubscribed ? "Unsubscribe" : "Subscribe"}
    </button>
  );
}

export default Subscribe;