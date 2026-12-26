'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function LegacyServiceRedirectPage() {
  const params = useParams();
  const router = useRouter();

  useEffect(() => {
    const serviceName = Array.isArray(params.serviceName)
      ? params.serviceName[0]
      : params.serviceName;
    router.replace(serviceName ? `/explore/${serviceName}` : '/services');
  }, [params.serviceName, router]);

  return (
    <main className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
      <p>Loading service details...</p>
    </main>
  );
}
