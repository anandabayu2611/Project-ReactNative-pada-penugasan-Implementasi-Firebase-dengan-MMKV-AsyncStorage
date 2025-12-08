import React, { createContext, useState, useEffect, ReactNode } from 'react';
import auth from '@react-native-firebase/auth';
import { saveUser, getUser, clearUser } from '../storage/mmkv';

interface AuthProps {
  children: ReactNode;
}

export const AuthContext = createContext<any>(null);

export const AuthProvider = ({ children }: AuthProps) => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // cek user dari MMKV + listen perubahan Auth
  useEffect(() => {
    const cached = getUser();
    if (cached) setUser(cached);

    const sub = auth().onAuthStateChanged(firebaseUser => {
      if (firebaseUser) {
        const u = { uid: firebaseUser.uid, email: firebaseUser.email };
        setUser(u);
        saveUser(u);   // simpan ke MMKV
      } else {
        setUser(null);
        clearUser();   // hapus dari MMKV
      }
      setLoading(false);
    });

    return sub;
  }, []);

  const login = (email: string, password: string) =>
    auth().signInWithEmailAndPassword(email, password);

  const register = (email: string, password: string) =>
    auth().createUserWithEmailAndPassword(email, password);

  const logout = () => auth().signOut();

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
