import Cookies from 'js-cookie';

export const setUserToken = (token: string) => {
    Cookies.set('access_token', token, { expires: 7 });
}

export const getUserToken = () => {
    return Cookies.get('access_token');
}

export const removeUserToken = () => {
    Cookies.remove('access_token');
}