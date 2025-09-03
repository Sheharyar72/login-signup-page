import * as React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar, 
} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import {
  createNativeStackNavigator,
  NativeStackScreenProps,
} from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

type RootStackParamList = {
  Login: undefined;
  Signup: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

type LoginProps = NativeStackScreenProps<RootStackParamList, "Login">;
function LoginScreen({ navigation }: LoginProps) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
     
      <TouchableOpacity
        style={styles.backCircle}
        onPress={() => navigation.navigate("Signup")}
      >
        <Ionicons name="arrow-back" size={20} color="white" />
      </TouchableOpacity>

      <Text style={styles.title}>Log in to Scale</Text>
       
      <Text style={styles.label}>Email</Text>
      <TextInput
        placeholder="hello@company.com"
        placeholderTextColor="gray"
        style={styles.input} 
      />

      <Text style={styles.label}>Password</Text>
      <View style={styles.passwordRow}>
        <TextInput
          placeholder="Your password"
          placeholderTextColor="gray"
          secureTextEntry
          style={[styles.inputField]}
        />
        <Ionicons name="eye" size={20} color="white"></Ionicons>
      </View>

      <TouchableOpacity>
        <Text style={styles.link}>Forgot Password?</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <View style={styles.divider}>
        <View style={styles.line} />
        <Text style={styles.or}>OR</Text>
        <View style={styles.line} />
      </View>

      <TouchableOpacity style={styles.socialButton}>
        <Ionicons
          style={styles.iconLeft}
          name="logo-apple"
          size={20}
          color="white"
        />
        <Text style={styles.socialText}>Continue with Apple</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.socialButton}>
        <Ionicons
          style={styles.iconLeft}
          name="logo-google"
          size={20}
          color="white"
        />
        <Text style={styles.socialText}>Continue with Google</Text>
      </TouchableOpacity>

      <Text style={styles.cookies}>
        Scale uses cookies for analytics, personalized content and ads. By using
        Scale’s services you agree to this use of cookies.{" "}
        <Text style={{ color: "white", textDecorationLine: "underline" }}>
          Learn more
        </Text>
      </Text>
    </View>
  );
}

type SignupProps = NativeStackScreenProps<RootStackParamList, "Signup">;
function SignupScreen({ navigation }: SignupProps) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="white"></StatusBar>
    
     
      <TouchableOpacity
        style={styles.backCircle}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={20} color="white" />
      </TouchableOpacity>

      <Text style={styles.title}>Get your free account</Text>

      <TouchableOpacity style={styles.socialButton}>
        <Ionicons
          style={styles.iconLeft}
          name="logo-apple"
          size={20}
          color="white"
        />
        <Text style={styles.socialText}>Continue with Apple</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.socialButton}>
        <Ionicons
          style={styles.iconLeft}
          name="logo-google"
          size={20}
          color="white"
        />
        <Text style={styles.socialText}>Continue with Google</Text>
      </TouchableOpacity>

      <View style={styles.divider}>
        <View style={styles.line} />
        <Text style={styles.or}>OR</Text>
        <View style={styles.line} />
      </View>

      <Text style={styles.label}>
        Work Email <Text style={styles.star}>*</Text>
      </Text>
      <TextInput
        placeholder="hello@company.com"
        placeholderTextColor="gray"
        style={styles.signupInput} 
      />

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Continue with Email</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        Already have an account{" "}
        <Text style={styles.link} onPress={() => navigation.navigate("Login")}>
          Login
        </Text>
      </Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
    padding: 20,
  },
  backCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#2A2A2A",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    marginTop: 14,
  },
  title: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 15,
  },
  label: {
    color: "white",
    fontSize: 14,
    marginBottom: 5,
    marginTop: 15,
  },
  star: {
    color: "#00FF85",
  },
  input: {
    borderWidth: 0.2,
    borderColor: "gray",
    padding: 14,
    borderRadius: 8,
    color: "white",
    marginBottom: 8,
  },
  signupInput: {
    borderWidth: 0.2,
    borderColor: "gray",
    padding: 14,
    borderRadius: 8,
    color: "white",
    marginBottom: 7,
  },
  inputField: {
    flex: 1,
    color: "black",
    paddingVertical: 14,
  },
  passwordRow: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 0.2,
    borderColor: "gray",
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 28,
  },
  button: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 7,
    alignItems: "center",
    marginTop: 26,
  },
  buttonText: {
    color: "black",
    fontWeight: "bold",
  },
  socialButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "black",
    padding: 14,
    borderRadius: 8,
    marginVertical: 6,
    borderWidth: 0.2,
    borderColor: "gray",
    justifyContent: "center",
    position: "relative",
  },
  socialText: {
    color: "white",
    textAlign: "center",
    flex: 1,
  },
  iconLeft: {
    position: "absolute",
    left: 15,
  },
  link: {
    color: "#00FF85",
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 15,
    marginTop: 22,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "gray",
    opacity: 0.5,
  },
  or: {
    color: "white",
    marginHorizontal: 8,
  },
  footer: {
    color: "gray",
    textAlign: "center",
    marginTop: 20,
  },
  cookies: {
    color: "gray",
    fontSize: 12,
    textAlign: "center",
    lineHeight: 20,
    marginTop: 50,
    marginBottom: 30,
  },
});
