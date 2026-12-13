import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

const subscriptionsDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View>
      <Text>Subscriptions Details : {id}</Text>
    </View>
  );
};

export default subscriptionsDetails;
