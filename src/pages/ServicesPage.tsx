import React from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { ServicesPageView } from '@/components/pages/ServicesPageView';

export function ServicesPage({ lang = 'en' }: { lang?: 'en' | 'ar' }) {
  const isAr = lang === 'ar';
  return (
    <MainLayout
      lang={lang}
      title={isAr ? 'الخدمات والتخصصات الهندسية | ستاك واي' : 'Services & Capabilities | Stackway'}
      description={
        isAr
          ? '11 تخصصاً رئيسياً تشمل تطوير الويب، والتطبيقات، والبرمجيات الخاصة، والنمو الرقمي وبناء الهوية.'
          : 'Eleven core disciplines spanning web development, mobile apps, SaaS engineering, brand identity, and growth.'
      }
    >
      <ServicesPageView lang={lang} />
    </MainLayout>
  );
}

export default ServicesPage;
