import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';

const FormV2 = () => {
  const showAlert = () => {
    Alert.alert('Button Pressed', 'This is just a UI alert.');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Form</Text>
        <Text style={styles.headerSubtitle}>Enter details below</Text>
      </View>

      <View style={styles.formContainer}>
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Label</Text>
          <TextInput
            style={styles.input}
            placeholder=""
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Label</Text>
          <TextInput
            style={styles.input}
            placeholder=""
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Label</Text>
          <TextInput
            style={styles.input}
            placeholder=""
          />
        </View>
      </View>

      <View style={styles.actionContainer}>
        <TouchableOpacity style={styles.firstButton} onPress={showAlert}>
          <Text style={styles.firstButtonText}>Button</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondButton} onPress={showAlert}>
          <Text style={styles.secondButtonText}>Button</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    fontWeight: '400',
  },
  formContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  fieldGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#34495e',
    marginBottom: 8,
    marginLeft: 4,
  },
  input: {
    height: 52,
    borderWidth: 2,
    borderColor: '#ecf0f1',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: '#fafbfc',
    color: '#2c3e50',
    fontWeight: '500',
  },
  actionContainer: {
    paddingBottom: 40,
    gap: 12,
  },
  firstButton: {
    backgroundColor: '#27ae60',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#27ae60',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  firstButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
  },
  secondButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e74c3c',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  secondButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#e74c3c',
  },
});

export default FormV2;
