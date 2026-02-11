import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useTasks } from '../context/TaskContext';
import { useNavigation } from '@react-navigation/native';
import styles from './AddTaskScreen.styles';

export default function AddTaskScreen() {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const { addTask } = useTasks();
  const navigation = useNavigation();

  const handleAdd = () => {
    const trimmed = title.trim();
    if (!trimmed) {
      setError('Task title must not be empty');
      return;
    }
    setError('');
    addTask(trimmed);
    setTitle('');
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={100}
    >
      <View style={styles.inner}>
        <Text style={styles.label}>Task title</Text>
        <TextInput
          style={[styles.input, error ? styles.inputError : null]}
          placeholder="Enter task title"
          placeholderTextColor="#94a3b8"
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            if (error) setError('');
          }}
          autoFocus
          maxLength={200}
        />
        {error ? <Text style={styles.errorText}>{error}</Text> : null}
        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleAdd}
          activeOpacity={0.8}
        >
          <Text style={styles.submitButtonText}>Add Task</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
