import * as React from 'react';
import { View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useFonts } from 'expo-font';
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';

import { styles } from './styles';
import { RootStackParamList } from '../types';

import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import HomeScreen from './screens/HomeScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [fontsLoaded, error] = useFonts({
    "pThinItalic": require("./assets/fonts/Roboto-ThinItalic.ttf"),
    "pBold": require("./assets/fonts/Roboto-Bold.ttf"),
    "pItalic": require("./assets/fonts/Roboto-Italic.ttf"),
  });
  const [initializing, setInitializing] = React.useState(true);
  const [user, setUser] = React.useState<FirebaseAuthTypes.User | null>(null);

  function onAuthStateChanged(user: FirebaseAuthTypes.User | null) {
    setUser(user);
    if (initializing) setInitializing(false);
  }

  // React.useEffect(() => {
  //   const subscriber = auth().onAuthStateChanged(onAuthStateChanged);
  //   return subscriber; 
  // }, [initializing]);

  console.log("font-error===", error);

  if (!fontsLoaded || initializing) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={{ fontFamily: "pItalic", color: "white" }}>
          {!fontsLoaded ? "Loading Fonts..." : "Loading..."}
        </Text>
      </View>
    );
  }

  return (
    <div style={{display:"flex", flex:1, justifyContent:'center', alignItems:'center'}}></div>
  )

  // return (
  //   <NavigationContainer>
  //     <Stack.Navigator screenOptions={{ headerShown: false }}>
  //       {user ? (
         
  //         <Stack.Screen name="Home" component={HomeScreen} />
  //       ) : (
      
  //         <>
  //           <Stack.Screen name="Login" component={LoginScreen} />
  //           <Stack.Screen name="Signup" component={SignupScreen} />
  //         </>
  //       )}
  //     </Stack.Navigator>
  //   </NavigationContainer>
  // );
}