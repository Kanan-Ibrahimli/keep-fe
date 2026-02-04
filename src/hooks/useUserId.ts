
import { jwtDecode } from 'jwt-decode';
import { getUserToken, removeUserToken } from '../lib/cookieService';

export const useUserId = () => {
  const accessToken = getUserToken();
  if (accessToken) {
    try {
      const decodedToken = jwtDecode<any>(accessToken);
      console.log('decoded', decodedToken);

      return decodedToken?.userId;
    } catch {
      removeUserToken();
    }
  }
  return null;
};
