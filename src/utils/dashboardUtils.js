// Utilitaires pour la gestion des URLs de dashboard
import { getDashboardUrl } from '../auth';

/**
 * Teste la fonction getDashboardUrl avec différents scénarios
 */
export const testDashboardUrlLogic = () => {
  console.log('🧪 Test de la logique des URLs de dashboard...');
  
  // Test 1: Avec dashboard_url dans userData
  const testUser1 = {
    dashboard_url: '/api/freelance/dashboard',
    user_type: 'freelance'
  };
  const result1 = getDashboardUrl(testUser1);
  console.log('Test 1 - Avec dashboard_url:', result1); // Devrait retourner '/freelance/dashboard'
  
  // Test 2: Sans dashboard_url (fallback)
  const testUser2 = {
    user_type: 'client'
  };
  const result2 = getDashboardUrl(testUser2);
  console.log('Test 2 - Sans dashboard_url:', result2); // Devrait retourner '/dashboard'
  
  // Test 3: Avec null
  const result3 = getDashboardUrl(null);
  console.log('Test 3 - Avec null:', result3); // Devrait retourner '/dashboard'
  
  return { result1, result2, result3 };
};

/**
 * Valide que l'URL de dashboard est correcte selon le type d'utilisateur
 */
export const validateDashboardUrl = (userData) => {
  const dashboardUrl = getDashboardUrl(userData);
  
  // Validation basée sur le type d'utilisateur
  if (userData?.user_type === 'freelance' && !dashboardUrl.includes('freelance')) {
    console.warn('⚠️ URL de dashboard potentiellement incorrecte pour un freelance:', dashboardUrl);
    return false;
  }
  
  if (userData?.user_type === 'client' && !dashboardUrl.includes('client')) {
    console.warn('⚠️ URL de dashboard potentiellement incorrecte pour un client:', dashboardUrl);
    return false;
  }
  
  console.log('✅ URL de dashboard validée:', dashboardUrl);
  return true;
};

/**
 * Extrait le type d'utilisateur depuis l'URL de dashboard
 */
export const getUserTypeFromDashboardUrl = (dashboardUrl) => {
  if (dashboardUrl.includes('freelance')) {
    return 'freelance';
  } else if (dashboardUrl.includes('client')) {
    return 'client';
  }
  return 'unknown';
};
