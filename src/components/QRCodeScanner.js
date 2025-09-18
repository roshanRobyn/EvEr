import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
// Conditional import for barcode scanner
let BarCodeScanner;
try {
  BarCodeScanner = require('expo-barcode-scanner').BarCodeScanner;
} catch (error) {
  console.warn('expo-barcode-scanner not available');
}
import { colors, typography } from '../styles/theme';

const { width, height } = Dimensions.get('window');

const QRCodeScanner = ({ visible, onScan, onClose }) => {
  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    const getBarCodeScannerPermissions = async () => {
      if (!BarCodeScanner) {
        setHasPermission(false);
        return;
      }
      
      try {
        const { status } = await BarCodeScanner.requestPermissionsAsync();
        setHasPermission(status === 'granted');
      } catch (error) {
        console.warn('Error requesting camera permissions:', error);
        setHasPermission(false);
      }
    };

    if (visible) {
      getBarCodeScannerPermissions();
      setScanned(false);
    }
  }, [visible]);

  const handleBarCodeScanned = ({ type, data }) => {
    setScanned(true);
    onScan(data);
  };

  const handleManualEntry = () => {
    Alert.prompt(
      'Manual Entry',
      'Enter the QR code data manually:',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Submit',
          onPress: (text) => {
            if (text) {
              onScan(text);
            }
          }
        }
      ],
      'plain-text'
    );
  };

  if (hasPermission === null) {
    return (
      <Modal visible={visible} animationType="slide">
        <SafeAreaView style={styles.container}>
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color={colors.text} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>QR Scanner</Text>
            <View style={{ width: 24 }} />
          </View>
          <View style={styles.centerContent}>
            <Text style={styles.message}>Requesting camera permission...</Text>
          </View>
        </SafeAreaView>
      </Modal>
    );
  }

  if (hasPermission === false) {
    return (
      <Modal visible={visible} animationType="slide">
        <SafeAreaView style={styles.container}>
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color={colors.text} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>QR Scanner</Text>
            <View style={{ width: 24 }} />
          </View>
          <View style={styles.centerContent}>
            <Ionicons name="camera-outline" size={64} color={colors.textSecondary} />
            <Text style={styles.message}>Camera permission not granted</Text>
            <Text style={styles.submessage}>
              Please enable camera access in your device settings to scan QR codes
            </Text>
            <TouchableOpacity style={styles.manualButton} onPress={handleManualEntry}>
              <Text style={styles.manualButtonText}>Enter Code Manually</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>
    );
  }

  return (
    <Modal visible={visible} animationType="slide">
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color={colors.white} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.white }]}>Scan QR Code</Text>
          <TouchableOpacity onPress={handleManualEntry}>
            <Ionicons name="create-outline" size={24} color={colors.white} />
          </TouchableOpacity>
        </View>

        <View style={styles.scannerContainer}>
          {BarCodeScanner ? (
            <BarCodeScanner
              onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
              style={styles.scanner}
            />
          ) : (
            <View style={[styles.scanner, styles.scannerPlaceholder]}>
              <Ionicons name="camera-outline" size={64} color={colors.textSecondary} />
              <Text style={styles.scannerPlaceholderText}>Camera not available</Text>
            </View>
          )}
          
          {/* Scanner Overlay */}
          <View style={styles.overlay}>
            <View style={styles.scanArea}>
              <View style={[styles.corner, styles.topLeft]} />
              <View style={[styles.corner, styles.topRight]} />
              <View style={[styles.corner, styles.bottomLeft]} />
              <View style={[styles.corner, styles.bottomRight]} />
            </View>
          </View>

          {/* Instructions */}
          <View style={styles.instructions}>
            <Text style={styles.instructionText}>
              Position the QR code within the frame
            </Text>
            <Text style={styles.instructionSubtext}>
              The code will be scanned automatically
            </Text>
          </View>

          {/* Manual Entry Button */}
          <View style={styles.bottomActions}>
            <TouchableOpacity style={styles.manualEntryButton} onPress={handleManualEntry}>
              <Ionicons name="create-outline" size={20} color={colors.primary} />
              <Text style={styles.manualEntryText}>Enter Manually</Text>
            </TouchableOpacity>
          </View>

          {scanned && (
            <View style={styles.scannedOverlay}>
              <View style={styles.scannedContent}>
                <Ionicons name="checkmark-circle" size={48} color={colors.success} />
                <Text style={styles.scannedText}>QR Code Scanned!</Text>
                <Text style={styles.scannedSubtext}>Processing attendance...</Text>
              </View>
            </View>
          )}
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'rgba(0,0,0,0.8)',
  },
  headerTitle: {
    fontSize: typography.h3.fontSize,
    fontWeight: typography.h3.fontWeight,
    color: colors.text,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  message: {
    fontSize: typography.h3.fontSize,
    color: colors.text,
    textAlign: 'center',
    marginTop: 16,
  },
  submessage: {
    fontSize: typography.body.fontSize,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
  manualButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  manualButtonText: {
    fontSize: typography.body.fontSize,
    color: colors.white,
    fontWeight: '600',
  },
  scannerContainer: {
    flex: 1,
    position: 'relative',
  },
  scanner: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanArea: {
    width: 250,
    height: 250,
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: colors.white,
  },
  topLeft: {
    top: 0,
    left: 0,
    borderTopWidth: 3,
    borderLeftWidth: 3,
  },
  topRight: {
    top: 0,
    right: 0,
    borderTopWidth: 3,
    borderRightWidth: 3,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 3,
    borderLeftWidth: 3,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 3,
    borderRightWidth: 3,
  },
  instructions: {
    position: 'absolute',
    bottom: 120,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  instructionText: {
    fontSize: typography.body.fontSize,
    color: colors.white,
    textAlign: 'center',
    marginBottom: 8,
  },
  instructionSubtext: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.white,
    opacity: 0.8,
    textAlign: 'center',
  },
  bottomActions: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  manualEntryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
  },
  manualEntryText: {
    fontSize: typography.body.fontSize,
    color: colors.primary,
    marginLeft: 8,
    fontWeight: '600',
  },
  scannedOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scannedContent: {
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: 32,
    borderRadius: 16,
    marginHorizontal: 40,
  },
  scannedText: {
    fontSize: typography.h3.fontSize,
    fontWeight: typography.h3.fontWeight,
    color: colors.text,
    marginTop: 16,
    marginBottom: 8,
  },
  scannedSubtext: {
    fontSize: typography.body.fontSize,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  scannerPlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  scannerPlaceholderText: {
    fontSize: typography.body.fontSize,
    color: colors.textSecondary,
    marginTop: 16,
  },
});

export default QRCodeScanner;