/**
 * OnboardingScreen - First-time user setup
 */
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import LineSelector from '../components/LineSelector';
import TransportLines from '../constants/transportLines';
import useStore from '../store/useStore';
import storageService from '../services/storageService';
import notificationService from '../services/notificationService';

const OnboardingScreen = ({ navigation }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const { selectedLines, setSelectedLines, setExpoPushToken, setIsOnboardingComplete } = useStore();

  const allLines = Object.values(TransportLines);

  // Handle line selection toggle
  const handleLineToggle = (lineCode) => {
    if (selectedLines.includes(lineCode)) {
      setSelectedLines(selectedLines.filter((code) => code !== lineCode));
    } else {
      setSelectedLines([...selectedLines, lineCode]);
    }
  };

  // Handle notification setup
  const handleNotificationSetup = async () => {
    try {
      const token = await notificationService.registerForPushNotifications();

      if (token) {
        setExpoPushToken(token);
        await storageService.saveExpoPushToken(token);

        // Setup notification listeners
        notificationService.setupNotificationListeners(
          (notification) => {
            console.log('Notification received:', notification);
          },
          (response) => {
            console.log('Notification tapped:', response);
            // Handle navigation to alert detail
          }
        );

        return true;
      } else {
        Alert.alert(
          'Notification Permission',
          'Push notifications are disabled. You can enable them in settings later.',
          [{ text: 'OK' }]
        );
        return false;
      }
    } catch (error) {
      console.error('Error setting up notifications:', error);
      return false;
    }
  };

  // Complete onboarding
  const handleComplete = async () => {
    if (selectedLines.length === 0) {
      Alert.alert(
        'No Lines Selected',
        'Please select at least one transit line to receive alerts for.',
        [{ text: 'OK' }]
      );
      return;
    }

    // Save selected lines
    await storageService.saveSelectedLines(selectedLines);

    // Setup notifications
    await handleNotificationSetup();

    // Mark onboarding complete
    await storageService.setOnboardingComplete(true);
    setIsOnboardingComplete(true);

    // Navigate to main screen
    navigation.replace('Main');
  };

  // Render step 1: Welcome
  const renderWelcome = () => (
    <View style={styles.stepContainer}>
      <MaterialCommunityIcons name="train" size={80} color="#007AFF" />
      <Text style={styles.title}>Welcome to MyTransitLive</Text>
      <Text style={styles.subtitle}>
        Get instant alerts for delays and disruptions on your daily transit lines
      </Text>

      <View style={styles.featuresList}>
        <View style={styles.featureItem}>
          <MaterialCommunityIcons
            name="bell-ring"
            size={24}
            color="#007AFF"
          />
          <Text style={styles.featureText}>Real-time service alerts</Text>
        </View>
        <View style={styles.featureItem}>
          <MaterialCommunityIcons
            name="map-marker-alert"
            size={24}
            color="#007AFF"
          />
          <Text style={styles.featureText}>Track line disruptions</Text>
        </View>
        <View style={styles.featureItem}>
          <MaterialCommunityIcons
            name="shield-check"
            size={24}
            color="#007AFF"
          />
          <Text style={styles.featureText}>No account required</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => setCurrentStep(2)}
      >
        <Text style={styles.primaryButtonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );

  // Render step 2: Select lines
  const renderLineSelection = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.title}>Select Your Lines</Text>
      <Text style={styles.subtitle}>
        Choose the transit lines you use regularly
      </Text>

      <ScrollView
        style={styles.linesList}
        showsVerticalScrollIndicator={false}
      >
        {allLines.map((line) => (
          <LineSelector
            key={line.code}
            line={line}
            isSelected={selectedLines.includes(line.code)}
            onToggle={() => handleLineToggle(line.code)}
          />
        ))}
      </ScrollView>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => setCurrentStep(1)}
        >
          <Text style={styles.secondaryButtonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.primaryButton,
            styles.flexButton,
            selectedLines.length === 0 && styles.disabledButton,
          ]}
          onPress={handleComplete}
          disabled={selectedLines.length === 0}
        >
          <Text style={styles.primaryButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Progress Indicator */}
      <View style={styles.progressContainer}>
        <View style={[styles.progressDot, currentStep >= 1 && styles.progressDotActive]} />
        <View style={[styles.progressLine, currentStep >= 2 && styles.progressLineActive]} />
        <View style={[styles.progressDot, currentStep >= 2 && styles.progressDotActive]} />
      </View>

      {currentStep === 1 ? renderWelcome() : renderLineSelection()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },
  progressDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#C7C7CC',
  },
  progressDotActive: {
    backgroundColor: '#007AFF',
  },
  progressLine: {
    width: 60,
    height: 2,
    backgroundColor: '#C7C7CC',
    marginHorizontal: 8,
  },
  progressLineActive: {
    backgroundColor: '#007AFF',
  },
  stepContainer: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  featuresList: {
    width: '100%',
    marginVertical: 30,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  featureText: {
    fontSize: 16,
    color: '#000',
    marginLeft: 16,
    fontWeight: '500',
  },
  linesList: {
    flex: 1,
    width: '100%',
    marginBottom: 20,
  },
  primaryButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    minWidth: 200,
    alignItems: 'center',
    marginTop: 'auto',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: '#fff',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#007AFF',
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#007AFF',
    fontSize: 17,
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 12,
    marginTop: 'auto',
  },
  flexButton: {
    flex: 1,
    minWidth: 0,
  },
  disabledButton: {
    backgroundColor: '#C7C7CC',
  },
});

export default OnboardingScreen;
