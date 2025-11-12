import { Stack } from "expo-router";
import './global.css';

const RootLayout = () => {
  return (
    <Stack 
    screenOptions={{headerShown: false}}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="About" />
      <Stack.Screen name="Skills"/>
      <Stack.Screen name="Projects"/>
      <Stack.Screen name="Contact"/>

    </Stack>
  );
}

export default RootLayout
