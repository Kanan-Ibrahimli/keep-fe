import type { LoginFormValues } from '../schemas/authSchema';

export type LoginResponse = { token: string };

export const loginRequest = (data: LoginFormValues): Promise<LoginResponse> => {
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
