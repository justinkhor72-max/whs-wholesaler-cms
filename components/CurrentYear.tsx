// components/CurrentYear.tsx
'use client';

import { useState, useEffect } from 'react';

export default function CurrentYear() {
  // Set a default static value for the server to safely render
  const [year, setYear] = useState(2026); 

  useEffect(() => {
    // This only runs in the user's browser
    setYear(new Date().getFullYear()); 
  }, []);

  return <>{year}</>;
}