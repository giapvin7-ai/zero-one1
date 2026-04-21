import {
  Bell,
  BookOpen,
  Calendar,
  GraduationCap,
  Home,
  Search,
  ShoppingCart,
  User,
} from "lucide-react-native";
import React from "react";
import {
  Dimensions,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

const HIGHLIGHT_COURSES = [
  {
    id: "1",
    title: "Trí tuệ nhân tạo",
    code: "CS-402",
    teacher: "TS. Lê Văn A",
    tag: "AI",
    color: "#1e1b4b",
  },
  {
    id: "2",
    title: "Thiết kế UI/UX",
    code: "DS-201",
    teacher: "KTS. Nguyễn B",
    tag: "DESIGN",
    color: "#1d4ed8",
  },
];
const loadData = async () => {
  try {
    // Lưu ý: Thay localhost bằng IP máy tính của bạn (vd: 192.168.1.x)
    // để chạy được trên điện thoại thật
    const response = await fetch("http://localhost:5215/api/courses");
    const data = await response.json();
    console.log("Danh sách môn học:", data);
  } catch (error) {
    console.error("Lỗi kết nối API:", error);
  }
};

const ENROLLED_COURSES = [
  {
    id: "IT-204",
    title: "Kỹ thuật lập trình",
    credits: 3,
    teacher: "TS. Trần Hoàng Quân",
  },
  {
    id: "EC-101",
    title: "Kinh tế vĩ mô",
    credits: 2,
    teacher: "ThS. Đặng Minh Tuấn",
  },
  {
    id: "MA-102",
    title: "Giải tích 2",
    credits: 3,
    teacher: "TS. Nguyễn Thúy Anh",
  },
];

// Thay đổi từ localhost thành IP thực của máy
const API_URL = "http://192.168.3.155:5215/api/courses";

const fetchData = async () => {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    setCourses(data);
  } catch (error) {
    console.error("Không thể kết nối tới API:", error);
  }
};

const AcademicScreen = () => {
  return (
    <View style={{ flex: 1, backgroundColor: "#F8FAFC" }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{ paddingHorizontal: 20 }}
        >
          {/* Header */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: 20,
            }}
          >
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: "white",
                alignItems: "center",
                justifyContent: "center",
                elevation: 2,
              }}
            >
              <User size={20} color="#1E1B4B" />
            </View>
            <View
              style={{
                backgroundColor: "#E0E7FF",
                paddingHorizontal: 15,
                paddingVertical: 6,
                borderRadius: 20,
              }}
            >
              <Text
                style={{ color: "#1E1B4B", fontWeight: "bold", fontSize: 10 }}
              >
                TBD UNIVERSITY
              </Text>
            </View>
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: "white",
                alignItems: "center",
                justifyContent: "center",
                elevation: 2,
              }}
            >
              <Bell size={20} color="#1E1B4B" />
            </View>
          </View>

          {/* Title */}
          <View style={{ marginTop: 30 }}>
            <Text style={{ fontSize: 30, fontWeight: "900", color: "#0F172A" }}>
              Academic Pulse
            </Text>
            <Text style={{ color: "#64748B", fontSize: 14 }}>
              Quản lý lộ trình học tập của bạn.
            </Text>
          </View>

          {/* Search */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: "white",
              borderRadius: 16,
              padding: 14,
              marginTop: 25,
              elevation: 1,
            }}
          >
            <Search size={20} color="#94A3B8" />
            <TextInput
              placeholder="Tìm tên môn học..."
              style={{ marginLeft: 10, flex: 1 }}
            />
          </View>

          {/* Gợi ý */}
          <Text
            style={{
              fontSize: 20,
              fontWeight: "bold",
              color: "#1E293B",
              marginTop: 35,
              marginBottom: 15,
            }}
          >
            Khóa học gợi ý
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {HIGHLIGHT_COURSES.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={{
                  backgroundColor: item.color,
                  padding: 25,
                  borderRadius: 30,
                  width: 260,
                  marginRight: 20,
                }}
              >
                <View
                  style={{
                    backgroundColor: "rgba(255,255,255,0.2)",
                    alignSelf: "flex-start",
                    paddingHorizontal: 10,
                    paddingVertical: 4,
                    borderRadius: 10,
                  }}
                >
                  <Text
                    style={{ color: "white", fontSize: 10, fontWeight: "bold" }}
                  >
                    {item.tag}
                  </Text>
                </View>
                <Text
                  style={{
                    color: "white",
                    fontSize: 22,
                    fontWeight: "bold",
                    marginTop: 15,
                  }}
                >
                  {item.title}
                </Text>
                <Text style={{ color: "rgba(255,255,255,0.7)", marginTop: 5 }}>
                  {item.code} • {item.teacher}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Danh sách môn học */}
          <Text
            style={{
              fontSize: 20,
              fontWeight: "bold",
              color: "#1E293B",
              marginTop: 35,
              marginBottom: 15,
            }}
          >
            Môn học đang mở
          </Text>
          <View style={{ paddingBottom: 120 }}>
            {ENROLLED_COURSES.map((course) => (
              <View
                key={course.id}
                style={{
                  backgroundColor: "white",
                  padding: 18,
                  borderRadius: 20,
                  marginBottom: 15,
                  flexDirection: "row",
                  alignItems: "center",
                  elevation: 1,
                }}
              >
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontSize: 17,
                      fontWeight: "bold",
                      color: "#0F172A",
                    }}
                  >
                    {course.title}
                  </Text>
                  <Text
                    style={{ color: "#64748B", fontSize: 12, marginTop: 4 }}
                  >
                    {course.id} • {course.teacher}
                  </Text>
                </View>
                <TouchableOpacity
                  style={{
                    backgroundColor: "#1E1B4B",
                    paddingHorizontal: 15,
                    paddingVertical: 8,
                    borderRadius: 12,
                  }}
                >
                  <Text
                    style={{ color: "white", fontWeight: "600", fontSize: 12 }}
                  >
                    Đăng ký
                  </Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </ScrollView>

        {/* --- THANH TASKBAR (TAB BAR) PHÍA DƯỚI --- */}
        <View
          style={{
            position: "absolute",
            bottom: 20,
            left: 20,
            right: 20,
            backgroundColor: "white",
            height: 70,
            borderRadius: 25,
            flexDirection: "row",
            justifyContent: "space-around",
            alignItems: "center",
            elevation: 10,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 5 },
            shadowOpacity: 0.1,
            shadowRadius: 10,
          }}
        >
          <TouchableOpacity style={{ alignItems: "center" }}>
            <Home size={22} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity style={{ alignItems: "center" }}>
            <Calendar size={22} color="#94A3B8" />
          </TouchableOpacity>

          {/* Tab Academics - Đang hoạt động */}
          <TouchableOpacity style={{ alignItems: "center" }}>
            <GraduationCap size={26} color="#1E1B4B" />
            <Text
              style={{
                fontSize: 10,
                color: "#1E1B4B",
                fontWeight: "bold",
                marginTop: 2,
              }}
            >
              Academics
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={{ alignItems: "center" }}>
            <BookOpen size={22} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity style={{ alignItems: "center" }}>
            <ShoppingCart size={22} color="#94A3B8" />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default AcademicScreen;
