/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { MainLayout } from './layouts/MainLayout';
import { AboutPage } from './pages/AboutPage';
import { BookVisitPage } from './pages/BookVisitPage';
import { ConciergePage } from './pages/ConciergePage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { MarquesPage } from './pages/MarquesPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PackagesPage } from './pages/PackagesPage';
import { ServicesPage } from './pages/ServicesPage';
import { ShowroomPage } from './pages/ShowroomPage';
import { VehicleDetailPage } from './pages/VehicleDetailPage';

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <LanguageProvider>
          <AccessibilityProvider>
            <BrowserRouter>
              <Routes>
                <Route element={<MainLayout />}>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/showroom" element={<ShowroomPage />} />
                  <Route path="/showroom/:id" element={<VehicleDetailPage />} />
                  <Route path="/concierge" element={<ConciergePage />} />
                  <Route path="/marques" element={<MarquesPage />} />
                  <Route path="/packages" element={<PackagesPage />} />
                  <Route path="/services" element={<ServicesPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/book" element={<BookVisitPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </AccessibilityProvider>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
