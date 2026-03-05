import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { type Crypto, useCrypto } from '@/context/CryptoContext';

function CryptoCard({ crypto, onPress }: { crypto: Crypto; onPress: () => void }) {
  const isPositive = crypto.change >= 0;
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      className="bg-white rounded-2xl p-4 mb-3 border border-gray-100"
      style={{
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
      }}
    >
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center" style={{ gap: 12 }}>
          <View className="w-12 h-12 rounded-full bg-blue-100 items-center justify-center">
            <Text className="text-blue-700 font-bold text-xs">{crypto.symbol}</Text>
          </View>
          <View>
            <Text className="text-gray-900 font-semibold text-base">{crypto.name}</Text>
            <Text className="text-gray-400 text-sm">{crypto.symbol}</Text>
          </View>
        </View>

        <View className="items-end">
          <Text className="text-gray-900 font-semibold text-base">
            ${crypto.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </Text>
          <View className={`mt-1 px-2 py-0.5 rounded-full ${isPositive ? 'bg-green-50' : 'bg-red-50'}`}>
            <Text className={`text-xs font-bold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {isPositive ? '▲' : '▼'} {Math.abs(crypto.change)}%
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function HomeScreen() {
  const { cryptos, loading } = useCrypto();
  const [search, setSearch] = useState('');
  const router = useRouter();

  const filtered = cryptos.filter(
    c =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.symbol.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-blue-700 pt-14 pb-8 px-5">
        <Text className="text-white text-2xl font-bold">CryptoApp</Text>
        <Text className="text-blue-300 text-sm mt-1">Mercado de criptomonedas</Text>
      </View>

      {/* Barra de búsqueda flotante */}
      <View className="px-5 -mt-5 mb-4">
        <TextInput
          className="bg-white rounded-xl px-4 py-3 text-gray-800 border border-gray-100"
          style={{ elevation: 3, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 6 }}
          placeholder="Buscar por nombre o símbolo..."
          placeholderTextColor="#9CA3AF"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Lista */}
      <View className="flex-1 px-5">
        {loading ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator size="large" color="#1D4ED8" />
            <Text className="text-gray-400 mt-3 text-sm">Cargando datos...</Text>
          </View>
        ) : (
          <FlatList
            data={filtered}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <CryptoCard
                crypto={item}
                onPress={() => router.push(`/details/${item.id}`)}
              />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 24 }}
            ListEmptyComponent={
              <View className="items-center mt-16">
                <Text className="text-gray-400 text-base">Sin resultados para "{search}"</Text>
              </View>
            }
          />
        )}
      </View>
    </View>
  );
}
