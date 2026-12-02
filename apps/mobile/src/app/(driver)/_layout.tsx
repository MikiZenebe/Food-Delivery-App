import { useEffect } from "react";
import { Tabs, type BottomTabBarProps } from "expo-router/js-tabs";
import { View, Text, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolate,
} from "react-native-reanimated";

import { House, CarFront, History, UserRound } from "lucide-react-native";

const TAB_ITEMS = [
  { name: "index", label: "Home", Icon: House },
  { name: "active", label: "Active", Icon: CarFront },
  { name: "history", label: "History", Icon: History },
  { name: "profile", label: "Profile", Icon: UserRound },
];

const SPRING_CONFIG = {
  damping: 15,
  stiffness: 180,
  mass: 0.7,
};

function AnimatedTabItem({
  item,
  focused,
  onPress,
  onLongPress,
}: {
  item: (typeof TAB_ITEMS)[number];
  focused: boolean;
  onPress: () => void;
  onLongPress: () => void;
}) {
  const progress = useSharedValue(focused ? 1 : 0);
  const Icon = item.Icon;

  useEffect(() => {
    progress.value = withSpring(focused ? 1 : 0, SPRING_CONFIG);
  }, [focused]);

  const iconStyle = useAnimatedStyle(() => ({
    transform: [
      {
        scale: interpolate(progress.value, [0, 1], [1, 1.12]),
      },
      {
        translateY: interpolate(progress.value, [0, 1], [0, -1]),
      },
    ],
  }));

  const indicatorStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [
      {
        scale: interpolate(progress.value, [0, 1], [0.65, 1]),
      },
    ],
  }));

  const labelStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 1], [0.55, 1]),
    transform: [
      {
        translateY: interpolate(progress.value, [0, 1], [3, 0]),
      },
    ],
  }));

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: focused }}
      className="flex-1 items-center justify-center gap-1.5 py-1"
    >
      <View className="h-10 w-14 items-center justify-center">
        <Animated.View
          pointerEvents="none"
          style={indicatorStyle}
          className="absolute inset-0 rounded-2xl bg-[#FF6B35]"
        />

        <Animated.View style={iconStyle}>
          <Icon
            size={21}
            strokeWidth={focused ? 2.5 : 2}
            color={focused ? "#FFFFFF" : "#8993A4"}
          />
        </Animated.View>
      </View>

      <Animated.View style={labelStyle}>
        <Text
          className={`text-[11px] ${
            focused
              ? "font-bold text-[#FF6B35]"
              : "font-medium text-muted-foreground"
          }`}
        >
          {item.label}
        </Text>
      </Animated.View>
    </Pressable>
  );
}

function CustomTabBar({ state, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="bg-transparent px-5 pt-2"
      style={{
        paddingBottom: Math.max(insets.bottom, 12),
      }}
    >
      <View
        className="flex-row items-center justify-around rounded-[28px] border border-border/60 bg-background px-2 py-2 shadow-lg shadow-black/10"
        style={{
          elevation: 10,
        }}
      >
        {TAB_ITEMS.map((item) => {
          const route = state.routes.find((r) => r.name === item.name);

          if (!route) return null;

          const focused = state.routes[state.index]?.key === route.key;

          return (
            <AnimatedTabItem
              key={item.name}
              item={item}
              focused={focused}
              onPress={() => {
                const event = emitter.emit({
                  type: "tabPress",
                  target: route.key,
                  canPreventDefault: true,
                });

                if (!focused && !event.defaultPrevented) {
                  navigateToTab(route.key);
                }
              }}
              onLongPress={() => {
                emitter.emit({
                  type: "tabLongPress",
                  target: route.key,
                });
              }}
            />
          );
        })}
      </View>
    </View>
  );
}

export default function DriverLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        animation: "fade",
      }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="active" />
      <Tabs.Screen name="history" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
