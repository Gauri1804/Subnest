import { Link } from "expo-router";
import { styled } from "nativewind";
import { Text } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
const SafeAreaView = styled(RNSafeAreaView);
export default function Index() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-red-500">
        Welcome to Gauriwind!
      </Text>

      <Link
        href={"/onBoarding"}
        className="bg-primary text-white mt-4 p-4 rounded-2xl"
      >
        click to onBoard
      </Link>

      <Link
        href={"/(auth)/signIn"}
        className="bg-primary text-white mt-4 p-4 rounded-2xl"
      >
        click to Login
      </Link>

      <Link
        href={"/(auth)/signUp"}
        className="bg-primary text-white mt-4 p-4 rounded-2xl"
      >
        click to Signup
      </Link>
    </SafeAreaView>
  );
}
