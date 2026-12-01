import { Modal, View, Pressable, TouchableWithoutFeedback } from "react-native";
import { FontAwesomeFreeSolid } from "@react-native-vector-icons/fontawesome-free-solid";
import { Text } from "@/components/ui/text";

export type AlertType = "success" | "error" | "warning" | "info";

interface CustomAlertProps {
  visible: boolean;
  type?: AlertType;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  showCancel?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
  onClose: () => void;
  dismissible?: boolean;
}

const alertStyles = {
  success: {
    icon: "circle-check" as const,
    color: "#16A34A",
    background: "#DCFCE7",
  },
  error: {
    icon: "circle-xmark" as const,
    color: "#DC2626",
    background: "#FEE2E2",
  },
  warning: {
    icon: "circle-exclamation" as const,
    color: "#D97706",
    background: "#FEF3C7",
  },
  info: {
    icon: "circle-info" as const,
    color: "#2563EB",
    background: "#DBEAFE",
  },
};

export default function CustomAlert({
  visible,
  type = "info",
  title,
  message,
  confirmText = "Okay",
  cancelText = "Cancel",
  showCancel = false,
  onConfirm,
  onCancel,
  onClose,
  dismissible = true,
}: CustomAlertProps) {
  const style = alertStyles[type];

  const handleConfirm = () => {
    onClose();
    onConfirm?.();
  };

  const handleCancel = () => {
    onClose();
    onCancel?.();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={dismissible ? onClose : undefined}
    >
      <View className="flex-1 justify-center items-center px-6 bg-black/50">
        {/* Backdrop */}
        {dismissible && (
          <Pressable className="absolute inset-0" onPress={onClose} />
        )}

        {/* Modal Card */}
        <TouchableWithoutFeedback>
          <View
            className="w-full max-w-[380px] bg-white rounded-[28px] p-6 items-center"
            style={{
              elevation: 12,
              shadowColor: "#000",
              shadowOpacity: 0.12,
              shadowRadius: 20,
              shadowOffset: { width: 0, height: 8 },
            }}
          >
            {/* Icon */}
            <View
              className="w-[68px] h-[68px] rounded-full items-center justify-center mb-5"
              style={{ backgroundColor: style.background }}
            >
              <FontAwesomeFreeSolid
                name={style.icon}
                size={36}
                color={style.color}
              />
            </View>

            {/* Title */}
            <Text className="text-[21px] font-bold text-[#252525] text-center mb-2">
              {title}
            </Text>

            {/* Message */}
            <Text className="text-[14px] leading-[22px] text-[#888] text-center mb-7">
              {message}
            </Text>

            {/* Actions */}
            <View className="flex-row w-full gap-3">
              {showCancel && (
                <Pressable
                  onPress={handleCancel}
                  className="flex-1 h-[50px] rounded-2xl bg-[#F5F5F5] items-center justify-center"
                >
                  <Text className="text-[#555] font-semibold text-[15px]">
                    {cancelText}
                  </Text>
                </Pressable>
              )}

              <Pressable
                onPress={handleConfirm}
                className="flex-1 h-[50px] rounded-2xl items-center justify-center"
                style={{
                  backgroundColor: "#FF6B35",
                }}
              >
                <Text className="text-white font-bold text-[15px]">
                  {confirmText}
                </Text>
              </Pressable>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </View>
    </Modal>
  );
}
