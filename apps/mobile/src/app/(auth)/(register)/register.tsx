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
import { FontAwesomeFreeSolid } from "@react-native-vector-icons/fontawesome-free-solid";

import { Input } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import { useAuth } from "@/context/auth-context";
import CustomAlert, { AlertType } from "@/components/ui/custom-alert";
import { UserRole } from "@food-delivery/types";

const ROLES = [
  { label: "Customer", value: UserRole.CUSTOMER, icon: "user" },
  {
    label: "Restaurant",
    value: UserRole.RESTAURANT_OWNER,
    icon: "store",
  },
  { label: "Driver", value: UserRole.DRIVER, icon: "motorcycle" },
] as const;

export default function RegisterScreen() {
  const { register } = useAuth();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>(UserRole.CUSTOMER);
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
    setAlert({ visible: true, type, title, message });
  }

  async function handleRegister() {
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !password) {
      showAlert(
        "warning",
        "Missing information",
        "Please fill in all fields to create your account.",
      );
      return;
    }

    setIsLoading(true);

    try {
      await register({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim().toLowerCase(),
        password,
        role,
      });
      showAlert(
        "success",
        "Registration Success",
        "Your account has been created successfully again.",
      );
      setFirstName("");
      setLastName("");
      setEmail("");
      setPassword("");
      setRole(UserRole.CUSTOMER);
    } catch (error: any) {
      showAlert(
        "error",
        "Registration failed",
        error?.response?.data?.message ??
          "Something went wrong. Please try again.",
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
        <View className="flex-1 px-7 pt-14 pb-10">
          {/* Brand */}
          <View className="flex-row items-center mb-10">
            <View className="w-11 h-11 rounded-2xl bg-[#FF6B35] items-center justify-center">
              <FontAwesomeFreeSolid name="burger" size={25} color="white" />
            </View>

            <Text className="text-xl font-extrabold text-[#252525] ml-3">
              Foodie<Text className="text-[#FF6B35]">.</Text>
            </Text>
          </View>

          {/* Hero */}
          <View className="mb-8">
            <View className="w-full h-36 bg-[#FFE8D9] rounded-[28px] items-center justify-center mb-7">
              <FontAwesomeFreeSolid name="utensils" size={58} color="#FF6B35" />
              <Text className="text-sm font-semibold text-[#A65B3B] mt-2">
                Your favorite food, one tap away
              </Text>
            </View>

            <Text className="text-[32px] leading-[40px] font-extrabold text-[#252525]">
              Create your{"\n"}account
            </Text>

            <Text className="text-[15px] text-[#888] mt-3 leading-6">
              Join Foodie and enjoy delicious meals delivered straight to your
              doorstep.
            </Text>
          </View>

          {/* Form */}
          <View className="gap-5">
            {/* First and Last name */}
            <View className="flex-row gap-3">
              <View className="flex-1">
                <Text className="text-sm font-semibold text-[#333] mb-2">
                  First name
                </Text>

                <View className="h-[54px] bg-white border border-[#EDE5DF] rounded-2xl px-3 justify-center">
                  <Input
                    className="border-0 bg-transparent text-[14px]"
                    placeholder="John"
                    value={firstName}
                    onChangeText={setFirstName}
                    autoCapitalize="words"
                  />
                </View>
                <View className="flex-1 mt-4">
                  <Text className="text-sm font-semibold text-[#333] mb-2">
                    Last name
                  </Text>

                  <View className="h-[54px] bg-white border border-[#EDE5DF] rounded-2xl px-3 justify-center">
                    <Input
                      className="border-0 bg-transparent text-[14px]"
                      placeholder="Doe"
                      value={lastName}
                      onChangeText={setLastName}
                      autoCapitalize="words"
                    />
                  </View>
                </View>
              </View>
            </View>

            {/* Email */}
            <View>
              <Text className="text-sm font-semibold text-[#333] mb-2">
                Email address
              </Text>

              <View className="flex-row items-center h-[56px] bg-white border border-[#EDE5DF] rounded-2xl px-4">
                <FontAwesomeFreeSolid name="envelope" size={17} color="#999" />

                <Input
                  className="flex-1 border-0 bg-transparent ml-3 text-[15px]"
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
                <FontAwesomeFreeSolid name="lock" size={19} color="#999" />

                <Input
                  className="flex-1 border-0 bg-transparent mx-2 text-[15px]"
                  placeholder="Create a password"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                />

                <Pressable onPress={() => setShowPassword(!showPassword)}>
                  <FontAwesomeFreeSolid
                    name={showPassword ? "eye-slash" : "eye"}
                    size={18}
                    color="#999"
                  />
                </Pressable>
              </View>
            </View>

            {/* Role selector */}
            <View>
              <Text className="text-sm font-semibold text-[#333] mb-3">
                I want to join as
              </Text>

              <View className="flex-row gap-2">
                {ROLES.map((item) => {
                  const selected = role === item.value;

                  return (
                    <Pressable
                      key={item.value}
                      onPress={() => setRole(item.value)}
                      className={`flex-1 rounded-2xl border p-3 items-center justify-center ${
                        selected
                          ? "bg-[#FFF0E8] border-[#FF6B35]"
                          : "bg-white border-[#EDE5DF]"
                      }`}
                    >
                      <FontAwesomeFreeSolid
                        name={item.icon}
                        size={20}
                        color={selected ? "#FF6B35" : "#999"}
                      />

                      <Text
                        className={`text-[11px] mt-2 text-center ${
                          selected
                            ? "text-[#FF6B35] font-bold"
                            : "text-[#777] font-medium"
                        }`}
                      >
                        {item.label}
                      </Text>

                      {selected && (
                        <View className="absolute top-2 right-2">
                          <FontAwesomeFreeSolid
                            name="check-circle"
                            size={12}
                            color="#FF6B35"
                          />
                        </View>
                      )}
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* Register button */}
            <Pressable
              onPress={handleRegister}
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
                    Create account
                  </Text>

                  <FontAwesomeFreeSolid
                    name="arrow-right"
                    size={17}
                    color="white"
                  />
                </View>
              )}
            </Pressable>
          </View>

          {/* Login link */}
          <View className="flex-row justify-center items-center mt-8">
            <Text className="text-[#888] text-sm">
              Already have an account?{" "}
            </Text>

            <Pressable onPress={() => router.back()}>
              <Text className="text-[#FF6B35] font-bold text-sm">Sign in</Text>
            </Pressable>
          </View>

          {/* Footer */}
          <View className="mt-auto pt-10 items-center">
            <Text className="text-xs text-[#BBB]">
              Made with love for food lovers ❤️
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Custom Alert */}
      <CustomAlert
        visible={alert.visible}
        type={alert.type}
        title={alert.title}
        message={alert.message}
        confirmText="Got it"
        onClose={() => setAlert((prev) => ({ ...prev, visible: false }))}
      />
    </KeyboardAvoidingView>
  );
}
