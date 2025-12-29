import { useLocalSearchParams, router } from "expo-router";
import { 
  View, 
  Text, 
  TextInput, 
  Pressable, 
  StyleSheet, 
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Animated,
  Easing
} from "react-native";
import { useState, useRef, useEffect } from "react";
import { Mail, Shield, CheckCircle, AlertCircle } from "lucide-react-native";

const { width, height } = Dimensions.get("window");

const responsiveWidth = (percent: number) => width * (percent / 100);
const responsiveHeight = (percent: number) => height * (percent / 100);
const responsiveFontSize = (percent: number) => width * (percent / 100);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  content: {
    flex: 1,
    paddingHorizontal: responsiveWidth(6),
  },
  backButton: {
    position: "absolute",
    top: responsiveHeight(Platform.OS === "ios" ? 6 : 4),
    left: responsiveWidth(4),
    zIndex: 10,
    padding: responsiveWidth(2),
  },
  backButtonText: {
    fontSize: responsiveFontSize(6),
    color: "#2563eb",
    fontWeight: "600",
  },
  header: {
    alignItems: "center",
    marginTop: responsiveHeight(15),
    marginBottom: responsiveHeight(6),
  },
  iconContainer: {
    width: responsiveWidth(20),
    height: responsiveWidth(20),
    borderRadius: responsiveWidth(10),
    backgroundColor: "#eff6ff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: responsiveHeight(3),
    borderWidth: 2,
    borderColor: "#dbeafe",
  },
  title: {
    fontSize: responsiveFontSize(8),
    fontWeight: "bold",
    color: "#1f2937",
    textAlign: "center",
    marginBottom: responsiveHeight(1),
  },
  subtitle: {
    fontSize: responsiveFontSize(4.5),
    color: "#6b7280",
    textAlign: "center",
    marginBottom: responsiveHeight(1),
    lineHeight: responsiveHeight(2.8),
  },
  emailContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: responsiveHeight(2),
    paddingHorizontal: responsiveWidth(4),
  },
  emailText: {
    fontSize: responsiveFontSize(4.2),
    color: "#2563eb",
    fontWeight: "600",
    marginLeft: responsiveWidth(2),
  },
  codeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: responsiveHeight(8),
  },
  codeInputWrapper: {
    position: "relative",
  },
  codeInput: {
    width: responsiveWidth(14),
    height: responsiveWidth(14),
    borderWidth: 2,
    borderColor: "#e5e7eb",
    borderRadius: responsiveWidth(3.5),
    fontSize: responsiveFontSize(7),
    textAlign: "center",
    color: "#1f2937",
    backgroundColor: "#f9fafb",
    fontWeight: "700",
  },
  focusedCodeInput: {
    borderColor: "#3b82f6",
    backgroundColor: "#ffffff",
    shadowColor: "#3b82f6",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  filledCodeInput: {
    borderColor: "#10b981",
    backgroundColor: "#f0fdf4",
  },
  errorCodeInput: {
    borderColor: "#ef4444",
    backgroundColor: "#fef2f2",
  },
  inputLabel: {
    position: "absolute",
    top: -responsiveHeight(1.5),
    left: 0,
    right: 0,
    fontSize: responsiveFontSize(3),
    color: "#9ca3af",
    textAlign: "center",
  },
  verifyButton: {
    backgroundColor: "#3b82f6",
    paddingVertical: responsiveHeight(2.4),
    borderRadius: responsiveWidth(3),
    shadowColor: "#3b82f6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    overflow: "hidden",
  },
  pressedVerifyButton: {
    backgroundColor: "#2563eb",
  },
  verifyButtonText: {
    textAlign: "center",
    fontWeight: "700",
    fontSize: responsiveFontSize(4.8),
    color: "white",
    letterSpacing: 0.5,
  },
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  loadingDot: {
    width: responsiveWidth(1.5),
    height: responsiveWidth(1.5),
    borderRadius: responsiveWidth(0.75),
    backgroundColor: "white",
    marginHorizontal: responsiveWidth(0.5),
  },
  resendContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: responsiveHeight(5),
    paddingHorizontal: responsiveWidth(4),
  },
  resendText: {
    fontSize: responsiveFontSize(4),
    color: "#6b7280",
    textAlign: "center",
  },
  resendLink: {
    fontSize: responsiveFontSize(4),
    color: "#3b82f6",
    fontWeight: "600",
    marginLeft: responsiveWidth(1),
    textDecorationLine: "underline",
  },
  disabledResendLink: {
    color: "#9ca3af",
  },
  countdownText: {
    fontSize: responsiveFontSize(4),
    color: "#3b82f6",
    fontWeight: "600",
    marginLeft: responsiveWidth(1),
  },
  infoContainer: {
    backgroundColor: "#f8fafc",
    borderRadius: responsiveWidth(3),
    padding: responsiveWidth(4),
    marginTop: responsiveHeight(6),
    marginBottom: responsiveHeight(2),
    borderLeftWidth: 4,
    borderLeftColor: "#3b82f6",
  },
  infoText: {
    fontSize: responsiveFontSize(3.8),
    color: "#4b5563",
    lineHeight: responsiveHeight(2.5),
  },
  successContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: responsiveHeight(4),
  },
  successText: {
    fontSize: responsiveFontSize(4.5),
    color: "#10b981",
    fontWeight: "600",
    marginTop: responsiveHeight(1),
  },
  errorContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: responsiveHeight(2),
  },
  errorText: {
    fontSize: responsiveFontSize(4),
    color: "#ef4444",
    fontWeight: "500",
    textAlign: "center",
    marginTop: responsiveHeight(1),
  },
  shakeContainer: {
    width: "100%",
  },
});

export default function VerificationScreen() {
  const params = useLocalSearchParams();
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [countdown, setCountdown] = useState(60);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasShaken, setHasShaken] = useState(false);
  
  const email = params.email as string;
  const otp = params.otp as string;
  const type = params.type as string;
  
  const inputRefs = useRef<(TextInput | null)[]>([]);
  const shakeAnimation = useRef(new Animated.Value(0)).current;
  const scaleAnimation = useRef(new Animated.Value(1)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;
  const dotAnimations = useRef([
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0)
  ]).current;

  useEffect(() => {
    // Auto focus le premier input au chargement
    setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 300);
    
    // Démarrer le compte à rebours
    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Animation d'entrée des inputs
    Animated.sequence([
      Animated.delay(200),
      Animated.timing(scaleAnimation, {
        toValue: 1,
        duration: 300,
        easing: Easing.out(Easing.back(1)),
        useNativeDriver: true,
      }),
    ]).start();

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Animation des points de chargement
    if (isLoading) {
      dotAnimations.forEach((dot, index) => {
        Animated.loop(
          Animated.sequence([
            Animated.delay(index * 100),
            Animated.timing(dot, {
              toValue: 1,
              duration: 400,
              useNativeDriver: true,
            }),
            Animated.timing(dot, {
              toValue: 0,
              duration: 400,
              useNativeDriver: true,
            }),
          ])
        ).start();
      });
    } else {
      dotAnimations.forEach(dot => dot.setValue(0));
    }
  }, [isLoading]);

  const shakeInputs = () => {
    setHasShaken(true);
    Animated.sequence([
      Animated.timing(shakeAnimation, {
        toValue: 10,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnimation, {
        toValue: -10,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnimation, {
        toValue: 10,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnimation, {
        toValue: 0,
        duration: 50,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setTimeout(() => setHasShaken(false), 500);
    });
  };

  const animateButtonPress = () => {
    Animated.sequence([
      Animated.timing(buttonScale, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleCodeChange = (text: string, index: number) => {
    if (/^\d?$/.test(text)) {
      const newCode = [...code];
      newCode[index] = text;
      setCode(newCode);
      setError(null);
      
      // Animation de l'input rempli
      if (text) {
        Animated.timing(scaleAnimation, {
          toValue: 1.05,
          duration: 100,
          useNativeDriver: true,
        }).start(() => {
          Animated.timing(scaleAnimation, {
            toValue: 1,
            duration: 100,
            useNativeDriver: true,
          }).start();
        });
      }
      
      // Auto-focus next input
      if (text && index < 5) {
        setTimeout(() => {
          inputRefs.current[index + 1]?.focus();
        }, 50);
      }
      
      // Auto submit si tous les chiffres sont entrés
      if (text && index === 5) {
        const verificationCode = newCode.join("");
        if (verificationCode.length === 6) {
          setTimeout(() => handleVerify(verificationCode), 200);
        }
      }
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = (verificationCode?: string) => {
    animateButtonPress();
    const finalCode = verificationCode || code.join("");
    
    if (finalCode.length !== 6) {
      setError("Veuillez entrer un code de 6 chiffres");
      shakeInputs();
      return;
    }

    setIsLoading(true);
    setError(null);
    
    // Simulation de vérification
    setTimeout(() => {
      setIsLoading(false);
      
      if (finalCode === otp) {
        setIsSuccess(true);
        
        // Animation de succès
        Animated.sequence([
          Animated.timing(scaleAnimation, {
            toValue: 1.1,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnimation, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
          }),
        ]).start();
        
        // Navigation après délai
        setTimeout(() => {
          router.replace("/(tabs)");
        }, 1500);
      } else {
        setError("Code OTP incorrect. Veuillez réessayer.");
        shakeInputs();
        setCode(["", "", "", "", "", ""]);
        setTimeout(() => {
          inputRefs.current[0]?.focus();
        }, 300);
      }
    }, 1500);
  };

  const handleResendCode = () => {
    if (countdown === 0) {
      setCountdown(60);
      
      // Générer un nouveau OTP
      const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
      
      // Animation de renvoi
      Animated.sequence([
        Animated.timing(scaleAnimation, {
          toValue: 0.9,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnimation, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();
      
      // Redémarrer le compte à rebours
      const interval = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      
      // Note: En production, vous enverriez le code par email
    }
  };

  const handleBackPress = () => {
    if (type === "login") {
      router.back();
    } else {
      router.push("/");
    }
  };

  const getInputStyle = (index: number) => {
    const isFilled = code[index] !== "";
    const hasError = error && hasShaken;
    
    return [
      styles.codeInput,
      focusedIndex === index && styles.focusedCodeInput,
      isFilled && styles.filledCodeInput,
      hasError && styles.errorCodeInput,
    ];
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

          <View style={styles.content}>
            {/* Header */}
            <View style={styles.header}>
              <Animated.View 
                style={[
                  styles.iconContainer,
                  {
                    transform: [
                      { scale: scaleAnimation },
                      { rotate: scaleAnimation.interpolate({
                        inputRange: [0, 1],
                        outputRange: ['0deg', '360deg']
                      })}
                    ]
                  }
                ]}
              >
                {isSuccess ? (
                  <CheckCircle size={responsiveWidth(10)} color="#10b981" />
                ) : (
                  <Shield size={responsiveWidth(10)} color="#3b82f6" />
                )}
              </Animated.View>
              
              <Text style={styles.title}>Vérification OTP</Text>
              <Text style={styles.subtitle}>
                Entrez le code de vérification à 6 chiffres{'\n'}que nous avons envoyé à
              </Text>
              
              <View style={styles.emailContainer}>
                <Mail size={responsiveFontSize(4.5)} color="#2563eb" />
                <Text style={styles.emailText}>{email}</Text>
              </View>
            </View>

            {/* Code Inputs avec animation de shake */}
            <Animated.View 
              style={[
                styles.shakeContainer,
                {
                  transform: [{ translateX: shakeAnimation }]
                }
              ]}
            >
              <View style={styles.codeContainer}>
                {[0, 1, 2, 3, 4, 5].map((index) => (
                  <Animated.View 
                    key={index}
                    style={[
                      styles.codeInputWrapper,
                      {
                        transform: [
                          { scale: scaleAnimation },
                          { translateY: scaleAnimation.interpolate({
                            inputRange: [0.9, 1],
                            outputRange: [10, 0]
                          })}
                        ]
                      }
                    ]}
                  >
                    <Text style={styles.inputLabel}>
                      {index + 1}
                    </Text>
                    <TextInput
                      ref={ref => inputRefs.current[index] = ref}
                      style={getInputStyle(index)}
                      value={code[index]}
                      onChangeText={(text) => handleCodeChange(text, index)}
                      onKeyPress={(e) => handleKeyPress(e, index)}
                      onFocus={() => setFocusedIndex(index)}
                      onBlur={() => setFocusedIndex(null)}
                      keyboardType="number-pad"
                      maxLength={1}
                      selectTextOnFocus
                      editable={!isLoading && !isSuccess}
                      caretHidden={true}
                    />
                  </Animated.View>
                ))}
              </View>
            </Animated.View>

            {/* Message d'erreur */}
            {error && !isSuccess && (
              <Animated.View 
                style={[
                  styles.errorContainer,
                  {
                    opacity: shakeAnimation.interpolate({
                      inputRange: [-10, 0, 10],
                      outputRange: [0.7, 1, 0.7]
                    })
                  }
                ]}
              >
                <AlertCircle size={responsiveFontSize(6)} color="#ef4444" />
                <Text style={styles.errorText}>{error}</Text>
              </Animated.View>
            )}

            {/* Message de succès */}
            {isSuccess && (
              <Animated.View 
                style={[
                  styles.successContainer,
                  {
                    opacity: scaleAnimation,
                    transform: [{ scale: scaleAnimation }]
                  }
                ]}
              >
                <CheckCircle size={responsiveFontSize(8)} color="#10b981" />
                <Text style={styles.successText}>
                  {type === "login" ? "Connexion réussie !" : "Inscription réussie !"}
                </Text>
              </Animated.View>
            )}

            {/* Bouton de vérification */}
            <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
              <Pressable 
                onPress={() => handleVerify()}
                style={({ pressed }) => [
                  styles.verifyButton,
                  pressed && styles.pressedVerifyButton,
                  (isLoading || isSuccess) && { opacity: 0.8 }
                ]}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                disabled={isLoading || isSuccess}
              >
                {isLoading ? (
                  <View style={styles.loadingContainer}>
                    {dotAnimations.map((dotAnim, index) => (
                      <Animated.View
                        key={index}
                        style={[
                          styles.loadingDot,
                          {
                            opacity: dotAnim,
                            transform: [
                              { scale: dotAnim.interpolate({
                                inputRange: [0, 1],
                                outputRange: [0.5, 1]
                              })}
                            ]
                          }
                        ]}
                      />
                    ))}
                    <Text style={[styles.verifyButtonText, { marginLeft: 10 }]}>
                      Vérification...
                    </Text>
                  </View>
                ) : (
                  <Text style={styles.verifyButtonText}>
                    {isSuccess ? "Redirection..." : "Vérifier le code"}
                  </Text>
                )}
              </Pressable>
            </Animated.View>

            {/* Renvoyer le code */}
            <View style={styles.resendContainer}>
              <Text style={styles.resendText}>
                {countdown > 0 
                  ? "Renvoyer le code dans"
                  : "Vous n'avez pas reçu le code ?"
                }
              </Text>
              {countdown > 0 ? (
                <Text style={styles.countdownText}>{countdown}s</Text>
              ) : (
                <Pressable onPress={handleResendCode} disabled={isLoading || isSuccess}>
                  <Text style={[
                    styles.resendLink,
                    (isLoading || isSuccess) && styles.disabledResendLink
                  ]}>
                    Renvoyer
                  </Text>
                </Pressable>
              )}
            </View>

            {/* Informations */}
            <View style={styles.infoContainer}>
              <Text style={styles.infoText}>
                ⏱️  Ce code expire dans 10 minutes{'\n'}
                🔒  Ne le partagez avec personne{'\n'}
                📧  Vérifiez votre dossier spam si nécessaire
              </Text>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}