export const setAuth = (token: string, admin: any) => {
  localStorage.setItem('token', token);
  localStorage.setItem('admin', JSON.stringify(admin));
};

export const getToken = () => {
  return localStorage.getItem('token');
};

export const getAdmin = () => {
  const admin = localStorage.getItem('admin');
  return admin ? JSON.parse(admin) : null;
};

export const removeAuth = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('admin');
};

export const isAuthenticated = () => {
  return !!getToken();
};

