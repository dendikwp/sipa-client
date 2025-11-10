import React, { createContext, useContext, useMemo, ReactNode, useCallback } from 'react';
import useSuratUser from 'src/hooks/use-surat-user';

interface UserSuratContextProps {
  listTerimaSuratTTD: any;
  notif_count: string | null;
  preloading: boolean;
  handleFetchSurat: (tahun?: any) => void;
}

const UserSuratContext = createContext<UserSuratContextProps | undefined>(undefined);

interface UserSuratProviderProps {
  children: ReactNode;
}

export const UserSuratProvider: React.FC<UserSuratProviderProps> = ({ children }) => {
  const { viewListSuratUserTTD, listTerimaSuratTTD, notif_count, preloading } = useSuratUser();

  const handleFetchSurat = useCallback((tahun?: any) => {
    viewListSuratUserTTD(tahun);
  }, [viewListSuratUserTTD]);

  const contextValue = useMemo(
    () => ({
      listTerimaSuratTTD,
      notif_count,
      preloading,
      handleFetchSurat,
    }),
    [listTerimaSuratTTD, notif_count, preloading, handleFetchSurat]
  );

  return (
    <UserSuratContext.Provider value={contextValue}>
      {children}
    </UserSuratContext.Provider>
  );
};

export const useUserSuratContext = (): UserSuratContextProps => {
  const context = useContext(UserSuratContext);
  if (!context) {
    throw new Error('useAppContext must be used within a UserSuratProvider');
  }
  return context;
};
