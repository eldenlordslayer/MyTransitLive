/**
 * LineSelector Component - Displays a transit line with checkbox for selection
 */
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const LineSelector = ({ line, isSelected, onToggle }) => {
  return (
    <TouchableOpacity
      style={[styles.container, isSelected && styles.containerSelected]}
      onPress={onToggle}
      activeOpacity={0.7}
    >
      <View style={styles.leftSection}>
        {/* Line Color Indicator */}
        <View
          style={[styles.colorIndicator, { backgroundColor: line.color }]}
        />

        {/* Line Icon */}
        <MaterialCommunityIcons
          name={line.icon}
          size={24}
          color={line.color}
          style={styles.icon}
        />

        {/* Line Info */}
        <View style={styles.lineInfo}>
          <Text style={styles.lineName}>{line.name}</Text>
          <Text style={styles.lineType}>
            {line.type} • {line.operator}
          </Text>
        </View>
      </View>

      {/* Checkbox */}
      <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
        {isSelected && (
          <MaterialCommunityIcons
            name="check"
            size={20}
            color="#fff"
          />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E5EA',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  containerSelected: {
    borderColor: '#007AFF',
    backgroundColor: '#F0F8FF',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  colorIndicator: {
    width: 4,
    height: 40,
    borderRadius: 2,
    marginRight: 12,
  },
  icon: {
    marginRight: 12,
  },
  lineInfo: {
    flex: 1,
  },
  lineName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 2,
  },
  lineType: {
    fontSize: 13,
    color: '#8E8E93',
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#C7C7CC',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  checkboxSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
});

export default LineSelector;
