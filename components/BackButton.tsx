import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { useRouter } from 'expo-router';

export function BackButton() {
  const router = useRouter();

  return (
    <TouchableOpacity
      onPress={() => router.back()}
      activeOpacity={0.7}
      className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 items-center justify-center mr-3"
    >
      <Text className="text-slate-100 text-2xl font-semibold leading-none -mt-0.5">{'\u2039'}</Text>
    </TouchableOpacity>
  );
}
