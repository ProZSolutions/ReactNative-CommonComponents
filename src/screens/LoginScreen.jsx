// src/screens/LoginScreen.jsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { AppButton } from '../components/AppButton';
import { AppInput }  from '../components/AppInput';
import { AppColors } from '../theme/theme';
import { useTheme } from 'react-native-paper';
import Feather from 'react-native-vector-icons/Feather';


export default function LoginScreen({ route,navigation }) {
  //dark/light setup
  const { toggleTheme, isDark } = route.params;
  const theme = useTheme();

  const [employeeId, setEmployeeId] = useState('');
  const [password,   setPassword]   = useState('');
  const [loading,    setLoading]    = useState(false);
  const [idError,    setIdError]    = useState('');
  const [pwError,    setPwError]    = useState('');

  // ── Validation ────────────────────────────────────────────────────────────
  const validate = () => {
    let valid = true;
    if (!employeeId.trim()) {
      setIdError('Employee ID is required');
      valid = false;
    } else {
      setIdError('');
    }
    if (!password) {
      setPwError('Password is required');
      valid = false;
    } else if (password.length < 6) {
      setPwError('Password must be at least 6 characters');
      valid = false;
    } else {
      setPwError('');
    }
    return valid;
  };

  // ── Submit ────────────────────────────────────────────────────────────────
  const handleLogin = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      // Replace with your actual auth call
      await new Promise(r => setTimeout(r, 1500));
      // navigation.replace('Home');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} >
      <StatusBar barStyle="dark-content" backgroundColor={AppColors.background} />

      <KeyboardAvoidingView
        style={styles.kav}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
           <View style={styles.heroWrapper}>
            <Image
              source={require('../assets/images/login_illustration.png')}
              style={styles.heroImage}
              resizeMode="cover"
             />
          </View>

           <View style={[styles.card]}>
             <Text style={styles.title}>Sign In</Text>
            <Text style={styles.subtitle}>Enter your credentials to continue</Text>
            <View style={styles.card_bg}>  
              <Feather name="sun" color={AppColors.lineOrange} size={24} style={styles.icon_style}/>
              <View>
                  <Text style={styles.shift_title}>Morning Shift . Auto-Detected</Text>
                  <Text style={styles.shift_desc}>Mon 27 Apr 2026</Text>
              </View>
              
            </View>
             <AppInput
              label="Employee ID"
              value={employeeId}
              onChangeText={setEmployeeId}
              placeholder="Enter your Employee ID"
              keyboardType="default"
              returnKeyType="next"
              autoCapitalize="none"
              autoCorrect={false}
              error={idError}
            />

             <AppInput
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="••••••••"
              secureTextEntry
              returnKeyType="done"
              onSubmitEditing={handleLogin}
              error={pwError}
            />

             <View style={styles.forgotRow}>
             <Text style={styles.forgot_title}> Forgot password? contact your supervisor</Text>
              
            </View>

             <AppButton
              label="Login"
              size="lg"
              fullWidth
              loading={loading}
              onPress={handleLogin}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex:            1,
    backgroundColor: AppColors.background,
  },
  kav: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
  },

   heroWrapper: {
    width:           '100%',
    height:          220,
    backgroundColor: '#A8D8EA',   
    overflow:        'hidden',
  },
  heroImage: {
    width:  '100%',
    height: '100%',
  },
  icon_style:{
    alignContent:'center',
    alignItems:'center',
    textAlign:'center'
  },
   card: {
    flex:            1,
    backgroundColor: AppColors.surface,
    borderTopLeftRadius:  28,
    borderTopRightRadius: 28,
    marginTop:       -28,          
    paddingTop:      32,
    paddingHorizontal: 24,
    paddingBottom:   40,

     ...Platform.select({
      ios: {
        shadowColor:   '#000',
        shadowOffset:  { width: 0, height: -4 },
        shadowOpacity: 0.07,
        shadowRadius:  12,
      },
      android: { elevation: 8 },
    }),
  },
  card_bg: {
     alignContent:'center',
     alignSelf:'center',
     textAlign:'center',
    backgroundColor: AppColors.cardBlue,
     borderRadius:10,
     marginBottom:20,
     padding:10,
     verticalAlign:'auto',
    flexDirection:'row',
     ...Platform.select({
      ios: {
        shadowColor:   '#000',
        shadowOffset:  { width: 0, height: -4 },
        shadowOpacity: 0.07,
        shadowRadius:  12,
      },
      android: { elevation: 8 },
    }),
  },
  card_diretion:{
    flexDirection:"row",
    alignContent:'center',
    alignItems:'center'    
  },
  shift_title:{
    marginLeft:10,
    fontSize:11,
    fontWeight:'700',
    color:AppColors.primary
  },
  shift_desc:{
     marginLeft:10,
    fontSize:11,
    fontWeight:'700',
    color:AppColors.onSurfaceDisabled
  },

   title: {
    fontSize:      23,
    fontWeight:    '700',
    color:         AppColors.textPrimary,
    textAlign:     'center',
    marginBottom:  6,
    letterSpacing: 0.2,
  },
  subtitle: {
    fontSize:     14,
    fontWeight:   '400',
    color:        AppColors.textSecondary,
    textAlign:    'center',
    marginBottom: 10,
    letterSpacing: 0.1,
  },
  forgot_title: {
    fontSize:      11,
    fontWeight:    '400',
    color:         AppColors.textSecondary,
    textAlign:     'center',
    marginBottom:  6,
    letterSpacing: 0.2,
  },
   forgotRow: {
    alignItems:   'center',
    marginTop:    -8,
    marginBottom: 20,
  },
});