export const getToken = () => {
  const user = localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser');
  if (user) {
    try {
      const parsedUser = JSON.parse(user);
      return parsedUser.token || null;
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

// Fonction utilitaire pour rediriger vers le bon dashboard selon le type d'utilisateur
export const redirectToDashboard = (userData = null) => {
  let dashboardUrl = '/dashboard'; // URL par défaut
  
  // Si userData est fourni, utiliser son dashboard_url
  if (userData?.dashboard_url) {
    dashboardUrl = userData.dashboard_url.replace('/api', '');
  } else {
    // Sinon, essayer de récupérer depuis localStorage
    const storedUser = localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        if (parsedUser.dashboard_url) {
          dashboardUrl = parsedUser.dashboard_url.replace('/api', '');
        }
      } catch (error) {
        console.error('Erreur lors du parsing de currentUser pour redirection:', error);
      }
    }
  }
  
  console.log('🔗 Redirection vers le dashboard:', dashboardUrl);
  window.location.href = dashboardUrl;
};

// Fonction utilitaire pour obtenir l'URL du dashboard approprié (pour React Router)
export const getDashboardUrl = (userData = null) => {
  let dashboardUrl = '/dashboard'; // URL par défaut
  
  // Si userData est fourni, utiliser son dashboard_url
  if (userData?.dashboard_url) {
    dashboardUrl = userData.dashboard_url.replace('/api', '');
  } else {
    // Sinon, essayer de récupérer depuis localStorage
    const storedUser = localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        if (parsedUser.dashboard_url) {
          dashboardUrl = parsedUser.dashboard_url.replace('/api', '');
        }
      } catch (error) {
        console.error('Erreur lors du parsing de currentUser pour URL dashboard:', error);
      }
    }
  }
  
  return dashboardUrl;
};