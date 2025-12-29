import { Text, View, Dimensions, Image, StyleSheet, FlatList, Pressable } from "react-native";
import { slides } from "../data/slides";
import { useRef, useState } from "react";
import { router } from "expo-router";

const { width, height } = Dimensions.get("window");

// Fonction pour créer des dimensions responsives
const responsiveWidth = (percent: number) => width * (percent / 100);
const responsiveHeight = (percent: number) => height * (percent / 100);
const responsiveFontSize = (percent: number) => width * (percent / 100);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white"
  },
  carousselTitle: {
    fontSize: responsiveFontSize(8.8),
    fontWeight: "bold",
    textAlign: "center",
    marginHorizontal: responsiveWidth(5),
    marginBottom: responsiveHeight(0.5)
  },
  image: {
    width: responsiveWidth(70),
    height: responsiveHeight(40),
    resizeMode: "contain",
    marginTop: responsiveHeight(3),
    marginBottom: responsiveHeight(2)
  },
  paginationView: {
    position: "absolute",
    bottom: responsiveHeight(31),
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    width: responsiveWidth(100),
    zIndex: 10,
  },
  paginationDot: {
    height: responsiveHeight(1.5),
    width: responsiveHeight(1.5),
    borderRadius: responsiveHeight(0.75),
    marginHorizontal: responsiveWidth(1),
  },
  activePaginationDot: {
    width: responsiveWidth(6),
    backgroundColor: "#2563eb",
  },
  buttonContainer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    paddingHorizontal: responsiveWidth(6),
    paddingBottom: responsiveHeight(5),
    backgroundColor: "white",
    zIndex: 10,
  },
  loginButton: {
    backgroundColor: "#2563eb",
    paddingVertical: responsiveHeight(2),
    borderRadius: responsiveWidth(3),
    marginBottom: responsiveHeight(2),
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  signupButton: {
    borderWidth: 1,
    borderColor: "#2563eb",
    paddingVertical: responsiveHeight(2),
    borderRadius: responsiveWidth(3),
    marginBottom: responsiveHeight(2),
    backgroundColor: "white",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2.22,
    elevation: 3,
  },
  pressedLoginButton: {
    backgroundColor: "#1d4ed8",
    transform: [{ scale: 0.98 }],
    shadowColor: "#1d4ed8",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2.22,
    elevation: 3,
  },
  pressedSignupButton: {
    backgroundColor: "#f3f4f6",
    borderColor: "#1d4ed8",
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    textAlign: "center",
    fontWeight: "600",
    fontSize: responsiveFontSize(5)
  },
  loginButtonText: {
    color: "white"
  },
  signupButtonText: {
    color: "#2563eb"
  },
  pressedSignupButtonText: {
    color: "#1d4ed8"
  },
  termsText: {
    fontSize: responsiveFontSize(3.7),
    color: "#4b5563",
    textAlign: "center",
    lineHeight: responsiveHeight(2.5),
    paddingHorizontal: responsiveWidth(3)
  },
  linkText: {
    color: "#2563eb",
    fontWeight: "500",
    textDecorationLine: "underline"
  },
  slideContainer: {
    width: width,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: responsiveHeight(2)
  },
  carouselContainer: {
    flex: 1,
  }
});

export default function Index() {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);

  const onScroll = (e: any) => {
    const slideIndex = Math.round(
      e.nativeEvent.contentOffset.x / width
    );
    setIndex(slideIndex);
  };

  const handleLoginPress = () => {
    console.log("Login pressed");
    // Navigation vers la page de connexion (à créer)
    router.push("/login");
  };

  const handleSignupPress = () => {
    console.log("Signup pressed");
    // Navigation vers la page d'inscription
    router.push("/inscription");
  };

  return (
    <View style={styles.container}>
      {/* Carousel */}
      <View style={styles.carouselContainer}>
        <FlatList 
          ref={ref}
          data={slides} 
          horizontal 
          pagingEnabled 
          showsHorizontalScrollIndicator={false}
          onScroll={onScroll}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.slideContainer}>
              <Image 
                source={item.image} 
                style={styles.image} 
                resizeMode="contain"
              />
              <Text style={styles.carousselTitle}>{item.title}</Text>
            </View>
          )}
        />
      </View>
      
      {/* Pagination */}
      <View style={styles.paginationView}>
        {slides.map((_, i) => (
          <View
            key={i}
            style={[
              styles.paginationDot,
              {
                backgroundColor: i === index ? "#2563eb" : "#d1d5db"
              },
              i === index && styles.activePaginationDot
            ]}
          />
        ))}
      </View>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <Pressable 
          onPress={handleLoginPress}
          style={({ pressed }) => [
            styles.loginButton,
            pressed && styles.pressedLoginButton
          ]}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          {({ pressed }) => (
            <Text style={[styles.buttonText, styles.loginButtonText]}>
              {pressed ? "Connexion..." : "Se connecter"}
            </Text>
          )}
        </Pressable>

        <Pressable 
          onPress={handleSignupPress}
          style={({ pressed }) => [
            styles.signupButton,
            pressed && styles.pressedSignupButton
          ]}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          {({ pressed }) => (
            <Text style={[
              styles.buttonText, 
              styles.signupButtonText,
              pressed && styles.pressedSignupButtonText
            ]}>
              {pressed ? "Inscription..." : "S'inscrire"}
            </Text>
          )}
        </Pressable>

        <Text style={styles.termsText}>
          En continuant vous acceptez les{' '}
          <Text style={styles.linkText}>Conditions d&apos;utilisation</Text>
          {' '}et la{' '}
          <Text style={styles.linkText}>Politique de confidentialité</Text>
        </Text>
      </View>
    </View>
  );
}