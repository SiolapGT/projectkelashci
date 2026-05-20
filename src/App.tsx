/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';

// Screens
import { LoginScreen } from './screens/LoginScreen';
import { RegisterScreen } from './screens/RegisterScreen';
import { ForgotPasswordScreen } from './screens/ForgotPasswordScreen';
import { DashboardScreen } from './screens/DashboardScreen';
import { AnalysisScreen } from './screens/AnalysisScreen';
import { SimulationImpactScreen } from './screens/SimulationImpactScreen';
import { RecommendationScreen } from './screens/RecommendationScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { PrivacySecurityScreen } from './screens/PrivacySecurityScreen';
import { WishlistScreen } from './screens/WishlistScreen';
import { LearningScreen } from './screens/LearningScreen';
import { LearningDetailScreen } from './screens/LearningDetailScreen';
import { NotificationScreen } from './screens/NotificationScreen';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        <Route element={<Layout />}>
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/register" element={<RegisterScreen />} />
          <Route path="/forgot-password" element={<ForgotPasswordScreen />} />
          
          <Route path="/dashboard" element={<DashboardScreen />} />
          <Route path="/analysis" element={<AnalysisScreen />} />
          <Route path="/simulation" element={<SimulationImpactScreen />} />
          <Route path="/recommendation" element={<RecommendationScreen />} />
          <Route path="/wishlist" element={<WishlistScreen />} />
          <Route path="/learning" element={<LearningScreen />} />
          <Route path="/learning/:id" element={<LearningDetailScreen />} />
          
          <Route path="/profile" element={<ProfileScreen />} />
          <Route path="/privacy" element={<PrivacySecurityScreen />} />
          
          <Route path="/notifications" element={<NotificationScreen />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
