import { 
  Text, 
  View, 
  Dimensions, 
  StyleSheet, 
  Pressable, 
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  TouchableWithoutFeedback,
  Keyboard
} from "react-native";
import { useState } from "react";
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
  scrollContainer: {
    flexGrow: 1,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  header: {
    alignItems: "center",
    marginTop: responsiveHeight(12),
    marginBottom: responsiveHeight(6),
  },
  backButton: {
    position: "absolute",
    top: responsiveHeight(4),
    left: responsiveWidth(4),
    zIndex: 10,
    padding: responsiveWidth(2),
  },
  backButtonText: {
    fontSize: responsiveFontSize(6),
    color: "#2563eb",
    fontWeight: "600",
  },
  logo: {
    width: responsiveWidth(30),
    height: responsiveWidth(30),
    resizeMode: "contain",
    marginBottom: responsiveHeight(2),
  },
  title: {
    fontSize: responsiveFontSize(9),
    fontWeight: "bold",
    color: "#1f2937",
    textAlign: "center",
    marginBottom: responsiveHeight(0.5),
  },
  subtitle: {
    fontSize: responsiveFontSize(4.5),
    color: "#6b7280",
    textAlign: "center",
    paddingHorizontal: responsiveWidth(8),
    marginBottom: responsiveHeight(6),
  },
  formContainer: {
    paddingHorizontal: responsiveWidth(6),
  },
  inputContainer: {
    marginBottom: responsiveHeight(4),
  },
  inputLabel: {
    fontSize: responsiveFontSize(4.2),
    fontWeight: "600",
    color: "#374151",
    marginBottom: responsiveHeight(1.5),
    marginLeft: responsiveWidth(1),
  },
  input: {
    backgroundColor: "#f9fafb",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: responsiveWidth(3),
    paddingHorizontal: responsiveWidth(4),
    paddingVertical: responsiveHeight(2.2),
    fontSize: responsiveFontSize(4.5),
    color: "#1f2937",
  },
  focusedInput: {
    borderColor: "#2563eb",
    backgroundColor: "#eff6ff",
  },
  errorInput: {
    borderColor: "#dc2626",
  },
  errorText: {
    fontSize: responsiveFontSize(3.5),
    color: "#dc2626",
    marginTop: responsiveHeight(0.8),
    marginLeft: responsiveWidth(1),
  },
  loginButton: {
    backgroundColor: "#2563eb",
    paddingVertical: responsiveHeight(2.4),
    borderRadius: responsiveWidth(3),
    marginTop: responsiveHeight(2),
    marginBottom: responsiveHeight(3),
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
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
  loginButtonText: {
    textAlign: "center",
    fontWeight: "600",
    fontSize: responsiveFontSize(5),
    color: "white"
  },
  pressedLoginButtonText: {
    color: "#f0f9ff"
  },
  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: responsiveHeight(1),
    marginBottom: responsiveHeight(4),
  },
  signupText: {
    fontSize: responsiveFontSize(4.2),
    color: "#6b7280",
  },
  signupLink: {
    fontSize: responsiveFontSize(4.2),
    color: "#2563eb",
    fontWeight: "600",
    marginLeft: responsiveWidth(1),
    textDecorationLine: "underline"
  },
  termsText: {
    fontSize: responsiveFontSize(3.5),
    color: "#6b7280",
    textAlign: "center",
    lineHeight: responsiveHeight(2.5),
    paddingHorizontal: responsiveWidth(4),
    marginBottom: responsiveHeight(2),
  },
  linkText: {
    color: "#2563eb",
    fontWeight: "500",
    textDecorationLine: "underline"
  },
  footer: {
    alignItems: "center",
    paddingBottom: responsiveHeight(4),
  },
});

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [focusedInput, setFocusedInput] = useState<string | null>(null);
  const [errors, setErrors] = useState<{email?: string}>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleLogin = async () => {
    const newErrors: {email?: string} = {};

    if (!email.trim()) {
      newErrors.email = "L'email est requis";
    } else if (!validateEmail(email)) {
      newErrors.email = "Veuillez entrer un email valide";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setIsLoading(true);
      
      // Simulation d'un appel API pour vérifier l'email
      setTimeout(() => {
        setIsLoading(false);
        
        // Vérifier si l'email existe dans le système
        // Pour cette démo, on simule que l'email existe toujours
        const emailExists = true;
        
        if (emailExists) {
          // Navigation vers la page de sécurité (code secret)
          router.push({
            pathname: "/security",
            params: { email }
          });
        } else {
          Alert.alert(
            "Email non trouvé",
            "Cet email n'est pas enregistré. Veuillez vous inscrire d'abord.",
            [
              { text: "S'inscrire", onPress: () => router.push("/inscription") },
              { text: "Réessayer", style: "cancel" }
            ]
          );
        }
      }, 1500);
    }
  };

  const handleSignupPress = () => {
    router.push("/inscription");
  };

  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.keyboardAvoidingView}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView 
          style={styles.container}
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Bouton retour */}
          <Pressable 
            style={styles.backButton}
            onPress={handleBackPress}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.backButtonText}>←</Text>
          </Pressable>

          {/* Header avec logo et titre */}
          <View style={styles.header}>
            <Text style={styles.title}>Connexion</Text>
            <Text style={styles.subtitle}>
              Entrez votre adresse email pour continuer
            </Text>
          </View>

          {/* Formulaire */}
          <View style={styles.formContainer}>
            {/* Input Email */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Adresse email</Text>
              <TextInput
                style={[
                  styles.input,
                  focusedInput === 'email' && styles.focusedInput,
                  errors.email && styles.errorInput
                ]}
                placeholder="votre@email.com"
                placeholderTextColor="#9ca3af"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (errors.email) {
                    setErrors(prev => ({ ...prev, email: undefined }));
                  }
                }}
                onFocus={() => setFocusedInput('email')}
                onBlur={() => setFocusedInput(null)}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                textContentType="emailAddress"
                returnKeyType="done"
                onSubmitEditing={handleLogin}
                editable={!isLoading}
              />
              {errors.email && (
                <Text style={styles.errorText}>{errors.email}</Text>
              )}
            </View>

            {/* Bouton de connexion */}
            <Pressable 
              onPress={handleLogin}
              style={({ pressed }) => [
                styles.loginButton,
                pressed && styles.pressedLoginButton,
                isLoading && { opacity: 0.7 }
              ]}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              disabled={isLoading}
            >
              {({ pressed }) => (
                <Text style={[
                  styles.loginButtonText,
                  pressed && styles.pressedLoginButtonText
                ]}>
                  {isLoading ? "Vérification..." : (pressed ? "Connexion..." : "Continuer")}
                </Text>
              )}
            </Pressable>

            {/* Lien vers inscription */}
            <View style={styles.signupContainer}>
              <Text style={styles.signupText}>Vous n&apos;avez pas de compte ?</Text>
              <Pressable onPress={handleSignupPress}>
                <Text style={styles.signupLink}>S&apos;inscrire</Text>
              </Pressable>
            </View>

            {/* Conditions */}
            <View style={styles.footer}>
              <Text style={styles.termsText}>
                En continuant, vous acceptez les{' '}
                <Text style={styles.linkText}>Conditions d&apos;utilisation</Text>
                {' '}et la{' '}
                <Text style={styles.linkText}>Politique de confidentialité</Text>
              </Text>
            </View>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}