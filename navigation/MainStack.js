import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MainTab from "./MainTab";
import ParcelDetailsScreen from "../screens/ParcelDetailsScreen";

const Stack = createNativeStackNavigator();

export default function MainStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MainTabs"
        component={MainTab}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ParcelDetails"
        component={ParcelDetailsScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}