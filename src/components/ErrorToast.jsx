import { useEffect, useState } from "react";

const ErrorToast = ({ message, onClose }) => {
  const [isVisible, setIsVisible] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      onClose(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]); // dissappear after 3 sec

  if (!isVisible) return null;
  return (
    <>
      <div>
        <p>{message}</p>
        <button onClick={onClose}>X</button>
      </div>
    </>
  );
};
export default ErrorToast;
