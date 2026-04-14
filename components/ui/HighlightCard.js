import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

export const HighlightCard = ({ item }) => (
  <TouchableOpacity
    className={`${item.color} w-64 p-6 rounded-[32px] mr-4 shadow-lg`}
  >
    <View className="bg-white/20 self-start px-3 py-1 rounded-full">
      <Text className="text-white text-[10px] font-bold">{item.tag}</Text>
    </View>
    <Text className="text-white text-xl font-bold mt-4 leading-7">
      {item.title}
    </Text>
    <Text className="text-white/70 text-sm mt-1">
      {item.code} • {item.teacher}
    </Text>
    <View className="mt-6 flex-row items-center">
      <Text className="text-white font-semibold">Đăng ký ngay</Text>
    </View>
  </TouchableOpacity>
);
