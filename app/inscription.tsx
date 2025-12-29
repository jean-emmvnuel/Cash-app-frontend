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
    marginTop: responsiveHeight(8),
    marginBottom: responsiveHeight(4),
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
    marginBottom: responsiveHeight(4),
  },
  formContainer: {
    paddingHorizontal: responsiveWidth(6),
  },
  inputContainer: {
    marginBottom: responsiveHeight(3),
  },
  inputLabel: {
    fontSize: responsiveFontSize(4.2),
    fontWeight: "600",
    color: "#374151",
    marginBottom: responsiveHeight(1),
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
  phoneInputContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  countryCodeContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9fafb",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRightWidth: 0,
    borderTopLeftRadius: responsiveWidth(3),
    borderBottomLeftRadius: responsiveWidth(3),
    paddingHorizontal: responsiveWidth(4),
    paddingVertical: responsiveHeight(2.2),
  },
  countryCodeText: {
    fontSize: responsiveFontSize(4.5),
    color: "#1f2937",
    fontWeight: "500",
  },
  phoneInput: {
    flex: 1,
    backgroundColor: "#f9fafb",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderTopRightRadius: responsiveWidth(3),
    borderBottomRightRadius: responsiveWidth(3),
    paddingHorizontal: responsiveWidth(4),
    paddingVertical: responsiveHeight(2.2),
    fontSize: responsiveFontSize(4.5),
    color: "#1f2937",
  },
  signupButton: {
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
  pressedSignupButton: {
    backgroundColor: "#1d4ed8",
    transform: [{ scale: 0.98 }],
    shadowColor: "#1d4ed8",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2.22,
    elevation: 3,
  },
  signupButtonText: {
    textAlign: "center",
    fontWeight: "600",
    fontSize: responsiveFontSize(5),
    color: "white"
  },
  pressedSignupButtonText: {
    color: "#f0f9ff"
  },
  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: responsiveHeight(1),
    marginBottom: responsiveHeight(4),
  },
  loginText: {
    fontSize: responsiveFontSize(4.2),
    color: "#6b7280",
  },
  loginLink: {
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

export default function InscriptionScreen() {
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [focusedInput, setFocusedInput] = useState<string | null>(null);
    const [errors, setErrors] = useState<{email?: string; phone?: string}>({});

    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validatePhone = (phone: string) => {
        // Supprime tous les caractères non numériques
        const digitsOnly = phone.replace(/\D/g, '');

        // Vérifie que le numéro contient exactement 10 chiffres
        return /^\d{10}$/.test(digitsOnly)
    };

    const handleSignup = () => {
        const newErrors: {email?: string; phone?: string} = {};

        if (!email.trim()) {
            newErrors.email = "L'email est requis";
        } else if (!validateEmail(email)) {
            newErrors.email = "Veuillez entrer un email valide";
        }

        if (!phone.trim()) {
            newErrors.phone = "Le numéro de téléphone est requis";
        } else if (!validatePhone(phone)) {
            newErrors.phone = "Veuillez entrer un numéro valide";
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            Alert.alert(
                "Inscription réussie",
                `Un code de vérification a été envoyé à:\n${email}`,
                [{ 
                    text: "OK", 
                    onPress: () => {
                        console.log("Signup data:", { email, phone });
                        // Navigation vers la page de vérification
                        router.push({
                            pathname: "/verification",
                            params: { email, phone }
                        });
                    }
                }]
            );
        }
    };

    const handleLoginPress = () => {
        router.push("/login");
    };

    const formatPhoneNumber = (text: string) => {
        // Format français : 06 12 34 56 78
        const digits = text.replace(/\D/g, '');
    
        if (digits.length <= 2) {
            return digits;
        } else if (digits.length <= 4) {
            return `${digits.slice(0, 2)} ${digits.slice(2)}`;
        } else if (digits.length <= 6) {
            return `${digits.slice(0, 2)} ${digits.slice(2, 4)} ${digits.slice(4)}`;
        } else if (digits.length <= 8) {
            return `${digits.slice(0, 2)} ${digits.slice(2, 4)} ${digits.slice(4, 6)} ${digits.slice(6)}`;
        } else {
            return `${digits.slice(0, 2)} ${digits.slice(2, 4)} ${digits.slice(4, 6)} ${digits.slice(6, 8)} ${digits.slice(8, 10)}`;
        }
    };

    const handlePhoneChange = (text: string) => {
        const formatted = formatPhoneNumber(text);
        setPhone(formatted);
    
        // Clear error when user starts typing
        if (errors.phone) {
            setErrors(prev => ({ ...prev, phone: undefined }));
        }
    };

    return (
        <KeyboardAvoidingView style={styles.keyboardAvoidingView} behavior={Platform.OS === "ios" ? "padding" : "height"}>
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <ScrollView style={styles.container} contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
                    {/* Bouton retour */}
                    <Pressable style={styles.backButton} onPress={() => router.back()} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                        <Text style={styles.backButtonText}>←</Text>
                    </Pressable>

                    {/* Header avec logo et titre */}
                    <View style={styles.header}>
                        {/* Vous pouvez ajouter un logo ici */}
                        {/* <Image source={require('../assets/logo.png')} style={styles.logo} /> */}
                        <Text style={styles.title}>Créer un compte</Text>
                        <Text style={styles.subtitle}>
                            Inscrivez-vous avec votre email et numéro de téléphone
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
                            />
                            {errors.email && (
                                <Text style={styles.errorText}>{errors.email}</Text>
                            )}
                        </View>

                        {/* Input Téléphone */}
                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Numéro de téléphone</Text>
                            <View style={styles.phoneInputContainer}>
                                <View style={[
                                    styles.countryCodeContainer,
                                    focusedInput === 'phone' && styles.focusedInput,
                                    errors.phone && styles.errorInput
                                ]}>
                                    <Text style={styles.countryCodeText}>+225</Text>
                                </View>
                                <TextInput
                                    style={[
                                        styles.phoneInput,
                                        focusedInput === 'phone' && styles.focusedInput,
                                        errors.phone && styles.errorInput
                                    ]}
                                    placeholder="07 04 52 64 37"
                                    placeholderTextColor="#9ca3af"
                                    value={phone}
                                    onChangeText={handlePhoneChange}
                                    onFocus={() => setFocusedInput('phone')}
                                    onBlur={() => setFocusedInput(null)}
                                    keyboardType="phone-pad"
                                    maxLength={17} // Pour le format français
                                />
                            </View>
                            {errors.phone && (
                                <Text style={styles.errorText}>{errors.phone}</Text>
                            )}
                        </View>

                        {/* Bouton d'inscription */}
                        <Pressable 
                            onPress={handleSignup}
                            style={({ pressed }) => [
                                styles.signupButton,
                                pressed && styles.pressedSignupButton
                            ]}
                            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                        >
                            {({ pressed }) => (
                                <Text style={[
                                    styles.signupButtonText,
                                    pressed && styles.pressedSignupButtonText
                                ]}>
                                    {pressed ? "Inscription en cours..." : "S'inscrire"}
                                </Text>
                            )}
                        </Pressable>

                        {/* Lien vers connexion */}
                        <View style={styles.loginContainer}>
                            <Text style={styles.loginText}>Vous avez déjà un compte ?</Text>
                            <Pressable onPress={handleLoginPress}>
                                <Text style={styles.loginLink}>Se connecter</Text>
                            </Pressable>
                        </View>

                        {/* Conditions */}
                        <View style={styles.footer}>
                            <Text style={styles.termsText}>
                                En vous inscrivant, vous acceptez les{' '}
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