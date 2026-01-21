import type {
  LoginFormValues,
  RegisterFormValues,
} from '../schemas/authSchema';

export type Response = { token: string };

export const loginRequest = async (
  data: LoginFormValues
): Promise<Response> => {
  console.log('request to API', data);

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (data.email === 'error@test.com') {
        reject(new Error('Api call error'));
        return;
      }

      resolve({ token: '123' });
    }, 2000);
  });
};

export const registerRequest = async (
  data: RegisterFormValues
): Promise<Response> => {
  console.log('register request to API', data);

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (data.email === 'error@test.com') {
        reject(new Error('Api call error'));
        return;
      }

      resolve({ token: '123' });
    }, 2000);
  });
};
