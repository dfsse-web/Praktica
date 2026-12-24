// src/screens/LoginScreen.jsx
import { useState } from 'react';
import Screen from '../components/Screen';
import AppInput from '../components/ui/AppInput';
import AppButton from '../components/ui/AppButton';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  return (
    <Screen title="Вход">
      <AppInput label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <AppInput label="Пароль" value={password} onChangeText={setPassword} isPassword />
      <AppButton title="Войти" disabled={!email || password.length < 6} onPress={navigation.goBack} />
      <AppButton title="Назад" variant="outline" style={{ marginTop: 10 }} onPress={navigation.goBack} />
    </Screen>
  );
}