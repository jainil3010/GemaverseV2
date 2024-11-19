import { useState, useEffect } from 'react';

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768); // Adjust breakpoint as needed
    };
    
    handleResize(); // Check on mount
    window.addEventListener('resize', handleResize); // Add resize event listener
    
    return () => window.removeEventListener('resize', handleResize); // Cleanup
  }, []);

  return isMobile;
};

export default useIsMobile;
