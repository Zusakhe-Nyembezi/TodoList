import { Stack } from "expo-router";
import MenuScreen from "./deleted";
import Index from "./index";
import { createDrawerNavigator } from "@react-navigation/drawer";
import Deleted from "./deleted";
import Completed from "./completed";
import Pending from "./pending";
import { Ionicons } from "@expo/vector-icons";

const Drawer = createDrawerNavigator();

export default function RootLayout() {
  return (
    <Drawer.Navigator
      screenOptions={{
        drawerPosition: 'left',
        drawerType: 'slide',
        headerShown: false, 
        drawerStyle: {
          backgroundColor: '#859cb6',
          width: '50%',
        },
        drawerActiveTintColor: '#859cb6',
        drawerActiveBackgroundColor: 'aliceblue',
        drawerInactiveTintColor: 'aliceblue',
        drawerInactiveBackgroundColor: '#859cb6',
        drawerItemStyle: {
          marginVertical: 5,
          borderRadius: 15,
        },
      }}
    >
      <Drawer.Screen name="index" component={Index} options={{ title: "Home" }} />
      <Drawer.Screen name="Completed" component={Completed} />
      <Drawer.Screen name="Pending" component={Pending} />
      <Drawer.Screen name="Bin" component={Deleted} />
    </Drawer.Navigator>
  );
}