import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Contacts } from "./src/component/Contacts";
import { ColorType, defaultColor } from "./src/theme/Colors";
import {Configure} from "./src/component/Configure";
import {Image, StyleSheet, TouchableOpacity} from "react-native";
import assets from "./src/assets";

const Stack = createNativeStackNavigator();

const StackScreen = () => {
  return <Stack.Navigator>
    <Stack.Screen
      name={"Home"} component={Contacts}
      options={({ navigation, route }) => ({
        title: "",
        headerStyle: styles.header,
        headerTintColor: defaultColor(ColorType.Primary, 2),
        headerRight: () => <TouchableOpacity
          onPress={() => navigation.navigate("Configure")}>
          <Image source={assets.config} style={styles.icon}/>
        </TouchableOpacity>
      })}
    />
    <Stack.Screen
      name="Configure" component={Configure}
      options={{
        title: "Preferences",
        headerStyle: styles.header,
        headerTintColor: defaultColor(ColorType.Base, 1),
        headerTitleStyle: styles.headerTitle,
      }}/>
  </Stack.Navigator>
};

export default function App() {
  return (
    <NavigationContainer>
      <StackScreen/>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 25,
    height: 25
  },
  header: {
    backgroundColor: defaultColor(ColorType.Secondary, 1)
  },
  headerTitle: {
    color:  defaultColor(ColorType.Base, 1),
    fontSize: 18
  }
});
