import React, { useContext, useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, Button, StyleSheet } from 'react-native';
import firestore from '@react-native-firebase/firestore';
import { AuthContext } from '../context/AuthContext';

export default function MahasiswaScreen() {
  const { user, logout } = useContext(AuthContext);
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // ambil data mahasiswa secara realtime
  useEffect(() => {
    const sub = firestore()
      .collection('mahasiswa')
      .orderBy('nim')
      .onSnapshot(snapshot => {
        const list: any[] = [];
        snapshot.forEach(doc => list.push({ id: doc.id, ...doc.data() }));
        setData(list);
        setLoading(false);
      });

    return sub;
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Memuat data mahasiswa...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Login sebagai: {user?.email}</Text>

      <FlatList
        data={data}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nama}>{item.nama}</Text>
            <Text>NIM      : {item.nim}</Text>
            <Text>Prodi    : {item.prodi}</Text>
            <Text>Semester : {item.semester}</Text>
          </View>
        )}
      />

      <Button title="LOGOUT" onPress={logout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 14, marginBottom: 10 },
  card: { padding: 10, marginBottom: 10, borderWidth: 1, borderRadius: 8 },
  nama: { fontWeight: 'bold', marginBottom: 5 },
});
