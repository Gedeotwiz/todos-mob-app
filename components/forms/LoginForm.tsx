
import { UseTogleEye } from '@/hooks/usetogle';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Input } from '@ui-kitten/components';
import { Formik } from 'formik';
import { Alert, Text, View } from 'react-native';
import { useLoginMutation } from '../Redux/auth/api.slice';
import { LoginInput } from '../Redux/types/integration.type';
import FormButton from './FormButton';






interface IProps {
  onPress?: () => void;
  onLogin?:() => void       
}

export default function LoginForm(Props:IProps) {
     const [login,{isLoading}] = useLoginMutation()
     const {renderIcon,secureTextEntry} = UseTogleEye()
  return (
    <View>
      <Formik<LoginInput>
        initialValues={{ email: '', password: '' }}
        validate={(values) => {
          const errors: Partial<LoginInput> = {};
          if (!values.email) {
            errors.email = 'Required';
          } else if (
            !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
          ) {
            errors.email = 'Invalid email address';
          }
          if (!values.password) {
            errors.password = 'Required';
          }
          return errors;
        }}
        onSubmit={async(values, { setSubmitting }) => {
        try {
            const res = await login(values).unwrap();
             const token = res.token;
              if (!token) throw new Error("Login response did not include an access token");
              await AsyncStorage.setItem('token', token);
                 Alert.alert("Success", "login successfully!", [
                   {
                    text: "OK",
                     onPress: () => {
                    if (Props.onLogin) Props.onLogin();
                  },
                    },
                  ]);
             } catch (error: any) {
              Alert.alert("Error", error?.data?.message || "Something went wrong");
              console.error("Login error:", error);
              } finally {
                    setSubmitting(false);
                  }
        }}
      >
        {({ values,handleBlur,handleChange,handleSubmit, isSubmitting }) => (
          <View className='flex gap-4'>
            <View>
            <Input value={values.email}
              label='Email Adress'
              placeholder='tgedeon@gmail.com'
              onChangeText={handleChange('email')}
              onBlur={handleBlur('email')}
            />
            </View>

             <View>
            <View className='flex flex-row justify-end items-end'>
                <Text className='text-violet-600 font-poppins-medium' onPress={Props.onPress}>Forgot password?</Text>
            </View>
              <Input 
                value={values.password}
                onChangeText={handleChange("password")}
                placeholder="*********"
                accessoryRight={renderIcon}
                secureTextEntry={secureTextEntry}
                label="Password"
                onBlur={handleBlur('password')}
              />
            </View>

            <View>
             <FormButton onPress={() => void handleSubmit()} name={isLoading ? "Signing in..." : "Sign in"}
                  disabled={isSubmitting || isLoading}/>
            </View>
          </View>
        )}
      </Formik>
    </View>
  );
}
