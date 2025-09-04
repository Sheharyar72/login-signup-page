import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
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
    marginBottom: 15,
     fontFamily:'pBold',
  },
  label: {
    color: "white",
    fontSize: 14,
    marginBottom: 5,
    marginTop: 15,
    fontFamily:'pBold',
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
    fontFamily: "pBold",
  },
     buttonDisabled: {
    opacity: 0.6,
  },
  
  // Home Screen Styles
  welcomeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 30,
  },
  logoutButton: {
    padding: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  userInfo: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 20,
    borderRadius: 10,
    width: '100%',
    marginBottom: 30,
  },
  userEmail: {
    color: 'white',
    fontSize: 18,
    fontFamily: 'pBold',
    marginTop: 5,
  },
  userId: {
    color: 'gray',
    fontSize: 12,
    fontFamily: 'pItalic',
    marginTop: 5,
  },
  features: {
    width: '100%',
  },
  featureButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  featureText: {
    color: 'white',
    fontSize: 16,
    fontFamily: 'pItalic',
    marginLeft: 10,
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
     fontFamily:'pBold',
  },
  socialText: {
    color: "white",
    textAlign: "center",
    flex: 1,
     fontFamily:'pBold',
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
     fontFamily:'pItalic',
  },
  cookies: {
    color: "gray",
    fontSize: 12,
    textAlign: "center",
    lineHeight: 20,
    marginTop: 98,
    marginBottom: 30,
    fontFamily:'pItalic',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",  
    alignItems: "center",      
    backgroundColor: "#121212", 
  }
});
