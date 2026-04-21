import { ChevronRight } from "lucide-react-native";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

export const CourseCard = ({ course }) => (
  <TouchableOpacity className="bg-white p-5 rounded-2xl mb-4 flex-row items-center justify-between shadow-sm border border-slate-50">
    <View className="flex-1">
      <Text className="text-slate-900 font-bold text-lg">{course.title}</Text>
      <View className="flex-row items-center mt-1">
        <Text className="text-slate-500 text-sm">
          {course.id} • {course.teacher}
        </Text>
      </View>
    </View>
    <View className="bg-slate-100 p-2 rounded-full">
      <ChevronRight size={18} color="#64748b" />
    </View>
  </TouchableOpacity>
);
