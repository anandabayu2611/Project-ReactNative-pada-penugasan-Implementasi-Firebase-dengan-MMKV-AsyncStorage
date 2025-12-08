import { createMMKV } from 'react-native-mmkv';

export const storage = createMMKV({
  id: 'MahasiswaStorage',
});

// simpan user ke MMKV
export const saveUser = (user: any) => {
  storage.set('user', JSON.stringify(user));
};

// ambil user dari MMKV
export const getUser = () => {
  const value = storage.getString('user');
  if (!value) return null;
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
};

// hapus user dari MMKV (saat logout)
export const clearUser = () => {
  storage.remove('user');
};
