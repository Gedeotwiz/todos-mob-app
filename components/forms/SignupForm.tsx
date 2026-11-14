import { UseTogleEye } from '@/hooks/usetogle';
import { Input } from '@ui-kitten/components';
import { Formik } from 'formik';
import { useState } from 'react';
import { Alert, View } from "react-native";
import CheckBoxExample from '../__ui__/Checkbox';
import { useSignUpMutation } from '../Redux/auth/api.slice';
import { CreateUserInput } from '../Redux/types/integration.type';
import FormButton from './FormButton';
import PhoneNumberInput from './PhoneNumber';



export default function SignUpForm(){
     const [acceptedTerms, setAcceptedTerms] = useState(false);
      const [signUp, { isLoading }] = useSignUpMutation();

      const {renderIcon,secureTextEntry} = UseTogleEye()

   return(
    <View>
          <Formik<CreateUserInput>
            initialValues={{names:"", email: '',phone:"", password: '' }}
            validate={(values) => {
              const errors: Partial<CreateUserInput> = {};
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
            onSubmit={async (values, { setSubmitting }) => {
          try {
            await signUp(values).unwrap();
            Alert.alert("Success", "Account created successfully!");
          } catch (error: any) {
            Alert.alert("Error", error?.data?.message || "Something went wrong");
          } finally {
            setSubmitting(false);
          }
        }}
          >
            {({ values, handleChange, handleBlur, handleSubmit, isSubmitting,setFieldValue }) => (
              <View className='flex gap-4'>
                <View>
                  <Input 
                     value={values.names}
                     placeholder="Your names"
                     onChangeText={handleChange('names')}
                     label='Your names'
                  />
                </View>
                <View>
                  <Input
                     value={values.email}
                     placeholder="tgedeon@gmail.com"
                     onChangeText={handleChange('email')}
                     onBlur={handleBlur('email')}
                     label='Email Address'
                  />
                </View>

                <View>
                    <PhoneNumberInput onChangeFormatted={(val) => setFieldValue('phone', val)}/>
                </View>
    
                 <View>
                   <Input 
                     value={values.password}
                     placeholder='***********'
                     label='Password'
                     onChangeText={handleChange('password')}
                     onBlur={handleBlur('password')}
                     accessoryRight={renderIcon}
                     secureTextEntry={secureTextEntry}
                   />
                
                </View>
                    <CheckBoxExample
                      label="I agree to Taskboard’s terms of use and privacy policy"
                      value={acceptedTerms}
                       onChange={setAcceptedTerms}
                    />
                <View>
                 <FormButton onPress={() => {
                   if (!acceptedTerms) {
                     Alert.alert("Agreement required", "Please accept the terms to create an account.");
                     return;
                   }
                   void handleSubmit();
                 }} name={isLoading ? "Creating account..." : "Create account"}
                  disabled={isSubmitting || isLoading}/>
                </View>
              </View>
            )}
          </Formik>
        </View>
   )
}
