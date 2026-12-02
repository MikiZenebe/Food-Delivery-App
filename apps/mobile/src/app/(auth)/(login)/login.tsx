import { useState } from "react";
import {
  View,
  Pressable,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import { Utensils, Mail, Lock, Eye, EyeOff, LogIn } from "lucide-react-native";

import { Input } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import { useAuth } from "@/context/auth-context";
import CustomAlert, { AlertType } from "@/components/ui/custom-alert";

export default function LoginScreen() {
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [alert, setAlert] = useState<{
    visible: boolean;
    type: AlertType;
    title: string;
    message: string;
  }>({
    visible: false,
    type: "info",
    title: "",
    message: "",
  });

  function showAlert(type: AlertType, title: string, message: string) {
    setAlert({
      visible: true,
      type,
      title,
      message,
    });
  }

  async function handleLogin() {
    if (!email.trim() || !password) {
      showAlert(
        "warning",
        "Missing information",
        "Please enter your email and password to continue.",
      );
      return;
    }

    setIsLoading(true);

    try {
      await login(email.trim(), password);
      router.replace("/");
    } catch {
      showAlert(
        "error",
        "Login failed",
        "Your email or password is incorrect. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-[#FFFAF5]"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 px-7 pt-16 pb-10">
          {/* Brand */}
          <View className="flex-row items-center mb-12">
            <View className="w-11 h-11 rounded-2xl bg-[#FF6B35] items-center justify-center">
              <Utensils size={24} color="#FFFFFF" strokeWidth={2.5} />
            </View>

            <Text className="text-xl font-extrabold text-[#252525] ml-3">
              Foodie<Text className="text-[#FF6B35]">.</Text>
            </Text>
          </View>

          {/* Hero */}
          <View className="mb-10">
            <View className="w-full h-44 bg-[#FFE8D9] rounded-[28px] items-center justify-center mb-8">
              <Utensils size={68} color="#FF6B35" strokeWidth={1.8} />

              <View className="flex-row items-center mt-3">
                <Text className="text-sm font-semibold text-[#A65B3B]">
                  Delicious food, delivered to you
                </Text>
              </View>
            </View>

            <Text className="text-[32px] leading-[40px] font-extrabold text-[#252525]">
              Welcome back!
            </Text>

            <Text className="text-[15px] text-[#888] mt-3 leading-6">
              Sign in to discover delicious meals and get your favorites
              delivered right to your door.
            </Text>
          </View>

          {/* Form */}
          <View className="gap-5">
            {/* Email */}
            <View>
              <Text className="text-sm font-semibold text-[#333] mb-2">
                Email address
              </Text>

              <View className="flex-row items-center h-[56px] bg-white border border-[#EDE5DF] rounded-2xl px-4">
                <Mail size={20} color="#999" strokeWidth={2} />

                <Input
                  className="flex-1 border-0 bg-transparent ml-2 text-[15px]"
                  placeholder="you@example.com"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            </View>

            {/* Password */}
            <View>
              <Text className="text-sm font-semibold text-[#333] mb-2">
                Password
              </Text>

              <View className="flex-row items-center h-[56px] bg-white border border-[#EDE5DF] rounded-2xl px-4">
                <Lock size={20} color="#999" strokeWidth={2} />

                <Input
                  className="flex-1 border-0 bg-transparent ml-2 text-[15px]"
                  placeholder="Enter your password"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                />

                <Pressable
                  onPress={() => setShowPassword(!showPassword)}
                  hitSlop={10}
                >
                  {showPassword ? (
                    <EyeOff size={20} color="#999" strokeWidth={2} />
                  ) : (
                    <Eye size={20} color="#999" strokeWidth={2} />
                  )}
                </Pressable>
              </View>
            </View>

            {/* Login button */}
            <Pressable
              onPress={handleLogin}
              disabled={isLoading}
              className={`h-[56px] rounded-2xl bg-[#FF6B35] items-center justify-center mt-2 ${
                isLoading ? "opacity-70" : ""
              }`}
              style={{
                elevation: 4,
                shadowColor: "#FF6B35",
                shadowOpacity: 0.2,
                shadowRadius: 8,
                shadowOffset: { width: 0, height: 4 },
              }}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <View className="flex-row items-center">
                  <Text className="text-white text-base font-bold mr-2">
                    Sign in
                  </Text>

                  <LogIn size={19} color="#FFFFFF" strokeWidth={2.5} />
                </View>
              )}
            </Pressable>
          </View>

          {/* Register */}
          <View className="flex-row justify-center items-center mt-10">
            <Text className="text-[#888] text-sm">
              Don&apos;t have an account?{" "}
            </Text>

            <Pressable
              onPress={() => router.push("/(auth)/(register)/register")}
            >
              <Text className="text-[#FF6B35] font-bold text-sm">Sign up</Text>
            </Pressable>
          </View>

          {/* Footer */}
          <View className="mt-auto pt-12 items-center">
            <Text className="text-xs text-[#BBB]">
              Made with love for food lovers ❤️
            </Text>
          </View>
        </View>
      </ScrollView>

      <CustomAlert
        visible={alert.visible}
        type={alert.type}
        title={alert.title}
        message={alert.message}
        onClose={() => setAlert((prev) => ({ ...prev, visible: false }))}
      />
    </KeyboardAvoidingView>
  );
}
