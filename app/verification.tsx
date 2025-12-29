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
import { Smartphone, Shield, CheckCircle, AlertCircle, RotateCcw } from "lucide-react-native";

const { width, height } = Dimensions.get("window");

const responsiveWidth = (percent: number) => width * (percent / 100);
const responsiveHeight = (percent: number) => height * (percent / 100);
const responsiveFontSize = (percent: number) => width * (percent / 100);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingHorizontal: responsiveWidth(6),
  },
  header: {
    marginTop: responsiveHeight(15),
    alignItems: "center",
    marginBottom: responsiveHeight(8),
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
  iconContainer: {
    width: responsiveWidth(22),
    height: responsiveWidth(22),
    borderRadius: responsiveWidth(11),
    backgroundColor: "#eff6ff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: responsiveHeight(3),
    borderWidth: 3,
    borderColor: "#dbeafe",
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  title: {
    fontSize: responsiveFontSize(8),
    fontWeight: "bold",
    color: "#1f2937",
    textAlign: "center",
    marginBottom: responsiveHeight(1),
    letterSpacing: 0.3,
  },
  subtitle: {
    fontSize: responsiveFontSize(4.5),
    color: "#6b7280",
    textAlign: "center",
    marginBottom: responsiveHeight(1.5),
    lineHeight: responsiveHeight(2.8),
    paddingHorizontal: responsiveWidth(4),
  },
  phoneContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: responsiveHeight(2),
    backgroundColor: "#f8fafc",
    paddingHorizontal: responsiveWidth(5),
    paddingVertical: responsiveHeight(1.5),
    borderRadius: responsiveWidth(3),
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  phoneText: {
    fontSize: responsiveFontSize(4.2),
    color: "#2563eb",
    fontWeight: "600",
    marginLeft: responsiveWidth(2),
  },
  codeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: responsiveHeight(8),
    paddingHorizontal: responsiveWidth(2),
  },
  codeInputWrapper: {
    position: "relative",
    alignItems: "center",
  },
  codeInput: {
    width: responsiveWidth(12),
    height: responsiveWidth(12),
    borderWidth: 2.5,
    borderColor: "#e5e7eb",
    borderRadius: responsiveWidth(3),
    fontSize: responsiveFontSize(7),
    textAlign: "center",
    color: "#1f2937",
    backgroundColor: "#ffffff",
    fontWeight: "700",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  focusedCodeInput: {
    borderColor: "#3b82f6",
    backgroundColor: "#ffffff",
    shadowColor: "#3b82f6",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
    transform: [{ scale: 1.05 }],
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
    fontSize: responsiveFontSize(3.2),
    color: "#9ca3af",
    fontWeight: "500",
    marginTop: responsiveHeight(0.8),
  },
  verifyButton: {
    backgroundColor: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
    paddingVertical: responsiveHeight(2.4),
    borderRadius: responsiveWidth(3),
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
    overflow: "hidden",
  },
  pressedVerifyButton: {
    backgroundColor: "#1d4ed8",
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
    width: responsiveWidth(1.8),
    height: responsiveWidth(1.8),
    borderRadius: responsiveWidth(0.9),
    backgroundColor: "white",
    marginHorizontal: responsiveWidth(0.8),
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
    marginLeft: responsiveWidth(2),
    textDecorationLine: "underline",
  },
  countdownContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8fafc",
    paddingHorizontal: responsiveWidth(4),
    paddingVertical: responsiveHeight(1),
    borderRadius: responsiveWidth(3),
    marginTop: responsiveHeight(2),
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  countdownText: {
    fontSize: responsiveFontSize(4.2),
    color: "#3b82f6",
    fontWeight: "700",
    marginLeft: responsiveWidth(1.5),
  },
  countdownLabel: {
    fontSize: responsiveFontSize(3.8),
    color: "#6b7280",
  },
  infoContainer: {
    backgroundColor: "#f8fafc",
    borderRadius: responsiveWidth(3),
    padding: responsiveWidth(5),
    marginTop: responsiveHeight(6),
    borderLeftWidth: 4,
    borderLeftColor: "#3b82f6",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  infoText: {
    fontSize: responsiveFontSize(3.8),
    color: "#4b5563",
    lineHeight: responsiveHeight(2.6),
  },
  successContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: responsiveHeight(4),
    padding: responsiveWidth(4),
    backgroundColor: "#f0fdf4",
    borderRadius: responsiveWidth(3),
    borderWidth: 2,
    borderColor: "#10b981",
  },
  successText: {
    fontSize: responsiveFontSize(4.5),
    color: "#10b981",
    fontWeight: "600",
    marginTop: responsiveHeight(1),
    textAlign: "center",
  },
  errorContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: responsiveHeight(3),
    padding: responsiveWidth(4),
    backgroundColor: "#fef2f2",
    borderRadius: responsiveWidth(3),
    borderWidth: 2,
    borderColor: "#ef4444",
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
  gradientBackground: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: responsiveWidth(3),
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
  const phone = params.phone as string;
  const displayText = phone || email;
  
  const inputRefs = useRef<(TextInput | null)[]>([]);
  const shakeAnimation = useRef(new Animated.Value(0)).current;
  const scaleAnimation = useRef(new Animated.Value(0.9)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;
  const iconRotation = useRef(new Animated.Value(0)).current;
  const dotAnimations = useRef([
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0)
  ]).current;

  useEffect(() => {
    // Animation d'entrée
    Animated.parallel([
      Animated.timing(scaleAnimation, {
        toValue: 1,
        duration: 500,
        easing: Easing.out(Easing.back(1.5)),
        useNativeDriver: true,
      }),
      Animated.timing(iconRotation, {
        toValue: 1,
        duration: 800,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();

    // Auto focus le premier input
    setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 400);
    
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

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Animation des points de chargement
    if (isLoading) {
      dotAnimations.forEach((dot, index) => {
        Animated.loop(
          Animated.sequence([
            Animated.delay(index * 150),
            Animated.timing(dot, {
              toValue: 1,
              duration: 500,
              useNativeDriver: true,
            }),
            Animated.timing(dot, {
              toValue: 0,
              duration: 500,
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
        toValue: 15,
        duration: 60,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnimation, {
        toValue: -15,
        duration: 60,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnimation, {
        toValue: 15,
        duration: 60,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnimation, {
        toValue: -15,
        duration: 60,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnimation, {
        toValue: 0,
        duration: 60,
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
        Animated.sequence([
          Animated.timing(scaleAnimation, {
            toValue: 1.05,
            duration: 100,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnimation, {
            toValue: 1,
            duration: 100,
            useNativeDriver: true,
          }),
        ]).start();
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
      setTimeout(() => {
        inputRefs.current[index - 1]?.focus();
      }, 10);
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
      
      // Pour la démo, on accepte n'importe quel code de 6 chiffres
      // En production, vous vérifierez avec votre backend
      const isValid = finalCode.length === 6; // Simulation
      
      if (isValid) {
        setIsSuccess(true);
        
        // Animation de succès
        Animated.parallel([
          Animated.timing(scaleAnimation, {
            toValue: 1.2,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.spring(iconRotation, {
            toValue: 2,
            friction: 3,
            tension: 40,
            useNativeDriver: true,
          }),
        ]).start();
        
        // Navigation après délai
        setTimeout(() => {
          router.replace("/(tabs)");
        }, 1500);
      } else {
        setError("Code de vérification incorrect. Veuillez réessayer.");
        shakeInputs();
        setCode(["", "", "", "", "", ""]);
        setTimeout(() => {
          inputRefs.current[0]?.focus();
        }, 400);
      }
    }, 1800);
  };

  const handleResendCode = () => {
    if (countdown === 0 && !isLoading && !isSuccess) {
      setCountdown(60);
      setCode(["", "", "", "", "", ""]);
      setError(null);
      
      // Animation de renvoi
      Animated.sequence([
        Animated.timing(iconRotation, {
          toValue: iconRotation._value + 1,
          duration: 400,
          easing: Easing.out(Easing.back(2)),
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
      
      // Focus sur le premier input
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 300);
    }
  };

  const handleBackPress = () => {
    router.back();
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

  const rotateInterpolation = iconRotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg']
  });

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
            hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
          >
            <Text style={styles.backButtonText}>←</Text>
          </Pressable>

          {/* Header */}
          <View style={styles.header}>
            <Animated.View 
              style={[
                styles.iconContainer,
                {
                  transform: [
                    { scale: scaleAnimation },
                    { rotate: rotateInterpolation }
                  ]
                }
              ]}
            >
              {isSuccess ? (
                <CheckCircle size={responsiveWidth(12)} color="#10b981" strokeWidth={2.5} />
              ) : (
                <Shield size={responsiveWidth(12)} color="#3b82f6" strokeWidth={2.5} />
              )}
            </Animated.View>
            
            <Text style={styles.title}>Vérification SMS</Text>
            <Text style={styles.subtitle}>
              Entrez le code à 6 chiffres{'\n'}envoyé à votre numéro
            </Text>
            
            <View style={styles.phoneContainer}>
              <Smartphone size={responsiveFontSize(4.8)} color="#2563eb" />
              <Text style={styles.phoneText}>{displayText}</Text>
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
              {[1, 2, 3, 4, 5, 6].map((number, index) => (
                <Animated.View 
                  key={index}
                  style={[
                    styles.codeInputWrapper,
                    {
                      transform: [
                        { scale: scaleAnimation },
                        { translateY: scaleAnimation.interpolate({
                          inputRange: [0.9, 1],
                          outputRange: [15, 0]
                        })}
                      ]
                    }
                  ]}
                >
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
                    placeholder="•"
                    placeholderTextColor="#d1d5db"
                  />
                  <Text style={styles.inputLabel}>{number}</Text>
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
                    inputRange: [-15, 0, 15],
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
              <CheckCircle size={responsiveFontSize(8)} color="#10b981" strokeWidth={2.5} />
              <Text style={styles.successText}>
                Vérification réussie !{'\n'}Redirection en cours...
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
                              outputRange: [0.5, 1.2]
                            })}
                          ]
                        }
                      ]}
                    />
                  ))}
                  <Text style={[styles.verifyButtonText, { marginLeft: 12 }]}>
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

          {/* Compte à rebours */}
          <View style={styles.countdownContainer}>
            <RotateCcw size={responsiveFontSize(4.5)} color="#3b82f6" />
            <Text style={styles.countdownLabel}>Code valable pendant :</Text>
            <Text style={styles.countdownText}>{countdown}s</Text>
          </View>

          {/* Renvoyer le code */}
          <View style={styles.resendContainer}>
            <Text style={styles.resendText}>
              {countdown === 0 
                ? "Vous n'avez pas reçu le code ?"
                : "Code expiré ?"
              }
            </Text>
            {countdown === 0 && (
              <Pressable 
                onPress={handleResendCode} 
                disabled={isLoading || isSuccess}
              >
                <Text style={[
                  styles.resendLink,
                  (isLoading || isSuccess) && { opacity: 0.5 }
                ]}>
                  Renvoyer le code
                </Text>
              </Pressable>
            )}
          </View>

          {/* Informations */}
          <View style={styles.infoContainer}>
            <Text style={styles.infoText}>
              🔐  Ce code est personnel et sécurisé{'\n'}
              ⏱️  Valable pendant 10 minutes seulement{'\n'}
              📱  Vérifiez vos messages SMS{'\n'}
              ⚠️  Ne partagez jamais ce code avec qui que ce soit
            </Text>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}