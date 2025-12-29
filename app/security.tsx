import { 
  Text, 
  View, 
  Dimensions, 
  StyleSheet, 
  Pressable, 
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableWithoutFeedback,
  Keyboard
} from "react-native";
import { useState, useRef, useEffect } from "react";
import { router, useLocalSearchParams } from "expo-router";

const { width, height } = Dimensions.get("window");

// Fonction pour créer des dimensions responsives
const responsiveWidth = (percent: number) => width * (percent / 100);
const responsiveHeight = (percent: number) => height * (percent / 100);
const responsiveFontSize = (percent: number) => width * (percent / 100);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    paddingHorizontal: responsiveWidth(6),
  },
  header: {
    marginTop: responsiveHeight(12),
    alignItems: "center",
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
    marginBottom: responsiveHeight(1),
  },
  emailText: {
    fontSize: responsiveFontSize(4.5),
    color: "#2563eb",
    fontWeight: "600",
    textAlign: "center",
    marginBottom: responsiveHeight(6),
  },
  codeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: responsiveHeight(8),
  },
  codeInput: {
    width: responsiveWidth(12),
    height: responsiveWidth(12),
    borderWidth: 2,
    borderColor: "#d1d5db",
    borderRadius: responsiveWidth(2),
    fontSize: responsiveFontSize(6),
    textAlign: "center",
    color: "#1f2937",
    backgroundColor: "#f9fafb",
    fontWeight: "600",
  },
  focusedCodeInput: {
    borderColor: "#2563eb",
    backgroundColor: "#eff6ff",
  },
  errorCodeInput: {
    borderColor: "#dc2626",
    backgroundColor: "#fef2f2",
  },
  verifyButton: {
    backgroundColor: "#2563eb",
    paddingVertical: responsiveHeight(2.4),
    borderRadius: responsiveWidth(3),
    marginBottom: responsiveHeight(3),
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  pressedVerifyButton: {
    backgroundColor: "#1d4ed8",
    transform: [{ scale: 0.98 }],
  },
  verifyButtonText: {
    textAlign: "center",
    fontWeight: "600",
    fontSize: responsiveFontSize(5),
    color: "white"
  },
  forgotCodeContainer: {
    alignItems: "center",
    marginTop: responsiveHeight(2),
  },
  forgotCodeText: {
    fontSize: responsiveFontSize(4.2),
    color: "#6b7280",
    textAlign: "center",
    marginBottom: responsiveHeight(1),
  },
  resendLink: {
    fontSize: responsiveFontSize(4.2),
    color: "#2563eb",
    fontWeight: "600",
    textDecorationLine: "underline"
  },
  infoText: {
    fontSize: responsiveFontSize(3.5),
    color: "#6b7280",
    textAlign: "center",
    marginTop: responsiveHeight(4),
    paddingHorizontal: responsiveWidth(4),
  },
  attemptsText: {
    fontSize: responsiveFontSize(3.5),
    color: "#dc2626",
    textAlign: "center",
    marginTop: responsiveHeight(1),
    fontWeight: "500",
  },
});

export default function SecurityScreen() {
    const params = useLocalSearchParams();
    const [code, setCode] = useState(["", "", "", "", "", ""]);
    const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
    const [attempts, setAttempts] = useState(3);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    // const ref = useRef(null);

    const email = params.email as string;

    const inputRefs = useRef<(TextInput | null)[]>([]);

    useEffect(() => {
        // Auto focus le premier input au chargement
        inputRefs.current[0]?.focus();
    }, []);

  const handleCodeChange = (text: string, index: number) => {
    if (/^\d?$/.test(text)) {
      const newCode = [...code];
      newCode[index] = text;
      setCode(newCode);
      setError(null);
      
      // Auto-focus next input
      if (text && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
      
      // Auto submit si tous les chiffres sont entrés
      if (text && index === 5) {
        const verificationCode = newCode.join("");
        if (verificationCode.length === 6) {
          handleVerify(verificationCode);
        }
      }
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async (verificationCode?: string) => {
    const finalCode = verificationCode || code.join("");
    
    if (finalCode.length !== 6) {
      setError("Veuillez entrer un code de 6 chiffres");
      return;
    }

    setIsLoading(true);
    
    // Simulation de vérification du code secret
    setTimeout(() => {
      setIsLoading(false);
      
      // Pour cette démo, on vérifie si le code est "123456"
      // En réalité, vous vérifierez avec votre backend
      if (finalCode === "123456") {
        // Code correct - envoyer l'OTP par email
        sendOTPEmail();
      } else {
        // Code incorrect
        const newAttempts = attempts - 1;
        setAttempts(newAttempts);
        
        if (newAttempts > 0) {
          setError(`Code incorrect. Il vous reste ${newAttempts} tentative(s).`);
          // Réinitialiser les inputs
          setCode(["", "", "", "", "", ""]);
          inputRefs.current[0]?.focus();
        } else {
          Alert.alert(
            "Tentatives épuisées",
            "Vous avez dépassé le nombre maximum de tentatives. Veuillez réessayer plus tard ou réinitialiser votre code secret.",
            [
              { 
                text: "Réinitialiser", 
                onPress: () => {
                  // Navigation vers la réinitialisation
                  router.push({
                    pathname: "/reset-code",
                    params: { email }
                  });
                }
              },
              { 
                text: "Retour", 
                onPress: () => router.back(),
                style: "cancel" 
              }
            ]
          );
        }
      }
    }, 1500);
  };

  const sendOTPEmail = () => {
    // Générer un OTP à 6 chiffres
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    Alert.alert(
      "OTP envoyé",
      `Un code de vérification à usage unique a été envoyé à:\n${email}\n\nCode OTP: ${otp} (pour la démo)`,
      [
        { 
          text: "OK", 
          onPress: () => {
            // Navigation vers la page de vérification OTP
            router.push({
              pathname: "/verification",
              params: { 
                email,
                otp,
                type: "login" 
              }
            });
          }
        }
      ]
    );
  };

  const handleForgotCode = () => {
    Alert.alert(
      "Code secret oublié ?",
      "Voulez-vous réinitialiser votre code secret ? Un email de réinitialisation vous sera envoyé.",
      [
        { 
          text: "Réinitialiser", 
          onPress: () => {
            router.push({
              pathname: "/reset-code",
              params: { email }
            });
          }
        },
        { 
          text: "Annuler", 
          style: "cancel" 
        }
      ]
    );
  };

  const handleBackPress = () => {
    router.back();
  };

  return (
    <KeyboardAvoidingView 
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          {/* Bouton retour */}
          <Pressable 
            style={styles.backButton}
            onPress={handleBackPress}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.backButtonText}>←</Text>
          </Pressable>

          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Sécurité</Text>
            <Text style={styles.subtitle}>
              Entrez votre code secret à 6 chiffres
            </Text>
            <Text style={styles.emailText}>{email}</Text>
          </View>

          {/* Code Inputs */}
          <View style={styles.codeContainer}>
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <TextInput
                key={index}
                ref={ref => inputRefs.current[index] = ref}
                style={[
                  styles.codeInput,
                  focusedIndex === index && styles.focusedCodeInput,
                  error && styles.errorCodeInput
                ]}
                value={code[index]}
                onChangeText={(text) => handleCodeChange(text, index)}
                onKeyPress={(e) => handleKeyPress(e, index)}
                onFocus={() => setFocusedIndex(index)}
                onBlur={() => setFocusedIndex(null)}
                keyboardType="number-pad"
                maxLength={1}
                selectTextOnFocus
                editable={!isLoading && attempts > 0}
                secureTextEntry
              />
            ))}
          </View>

          {error && (
            <Text style={styles.attemptsText}>{error}</Text>
          )}

          {/* Bouton de vérification */}
          <Pressable 
            onPress={() => handleVerify()}
            style={({ pressed }) => [
              styles.verifyButton,
              pressed && styles.pressedVerifyButton,
              isLoading && { opacity: 0.7 }
            ]}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            disabled={isLoading || attempts === 0}
          >
            {({ pressed }) => (
              <Text style={styles.verifyButtonText}>
                {isLoading ? "Vérification..." : (pressed ? "Vérification..." : "Vérifier")}
              </Text>
            )}
          </Pressable>

          {/* Code oublié */}
          <View style={styles.forgotCodeContainer}>
            <Text style={styles.forgotCodeText}>Vous avez oublié votre code secret ?</Text>
            <Pressable onPress={handleForgotCode}>
              <Text style={styles.resendLink}>Réinitialiser le code</Text>
            </Pressable>
          </View>

          {/* Informations */}
          <Text style={styles.infoText}>
            Ce code secret est personnel et ne doit pas être partagé. 
            Il est utilisé pour sécuriser l&apos;accès à votre compte.
          </Text>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}