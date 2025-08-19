// src/auth.js
export const getToken = () => {
  const user = localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser');
  if (user) {
    try {
      const parsedUser = JSON.parse(user);
      return parsedUser.token || null; // Assurez-vous que le backend renvoie un champ 'token'
    } catch (error) {
      console.error('Erreur lors du parsing de currentUser:', error);
      return null;
    }
  }
  return null;
};

export const removeToken = () => {
  localStorage.removeItem('currentUser');
  sessionStorage.removeItem('currentUser');
};