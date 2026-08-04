import React from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Colors, Radius, Spacing } from '@/theme';

interface Props {
  value: string;
  onChangeText: (text: string) => void;
}

export default function CropSearchBar({
                                        value,
                                        onChangeText,
                                      }: Props) {
  return (
      <View style={styles.container}>
        <View style={styles.iconContainer}>
          <Ionicons
              name='search'
              size={20}
              color={Colors.primary}
          />
        </View>

        <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder='Search crops, diseases, or advisory'
            placeholderTextColor='#9CA3AF'
            style={styles.input}
            returnKeyType='search'
            autoCorrect={false}
            autoCapitalize='none'
            clearButtonMode='never'
        />

        {value.length > 0 && (
            <Pressable
                onPress={() => onChangeText('')}
                hitSlop={10}
                style={styles.clearButton}
            >
              <Ionicons
                  name='close-circle'
                  size={20}
                  color='#9CA3AF'
              />
            </Pressable>
        )}
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 14,
    height: 58,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: '#E5E7EB',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },

  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#ECFDF5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: Colors.textPrimary,
    paddingVertical: 0,
  },

  clearButton: {
    marginLeft: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
});