import React, { createContext, useContext, useState, useEffect } from 'react';

interface BetaContextType {
  hasBetaAccess: boolean;
  betaEmail: string | null;
  setBetaAccess: (value: boolean) => void;
  setBetaEmail: (email: string | null) => void;
}

const BetaContext = createContext<BetaContextType>({
  hasBetaAccess: false,
  betaEmail: null,
  setBetaAccess: () => {},
  setBetaEmail: () => {},
});

export const useBeta = () => useContext(BetaContext);

export const BetaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hasBetaAccess, setHasBetaAccess] = useState<boolean>(false);
  const [betaEmail, setBetaEmail] = useState<string | null>(null);

  useEffect(() => {
    // Check localStorage for beta access on mount
    const storedBetaAccess = localStorage.getItem('betaAccess') === 'true';
    const storedBetaEmail = localStorage.getItem('betaEmail');
    
    setHasBetaAccess(storedBetaAccess);
    setBetaEmail(storedBetaEmail);
  }, []);

  const setBetaAccess = (value: boolean) => {
    setHasBetaAccess(value);
    localStorage.setItem('betaAccess', value.toString());
  };

  const handleSetBetaEmail = (email: string | null) => {
    setBetaEmail(email);
    if (email) {
      localStorage.setItem('betaEmail', email);
    } else {
      localStorage.removeItem('betaEmail');
    }
  };

  return (
    <BetaContext.Provider
      value={{
        hasBetaAccess,
        betaEmail,
        setBetaAccess,
        setBetaEmail: handleSetBetaEmail,
      }}
    >
      {children}
    </BetaContext.Provider>
  );
}; 