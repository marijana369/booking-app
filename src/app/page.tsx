import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import type { Database } from '@/lib/database.types';

type Service = Database['public']['Tables']['services']['Row'];

export default async function Home() {
  const { data: services, error } = (await supabase
    .from('services')
    .select('*')
    .eq('is_active', true)
    .order('name')) as { data: Service[] | null; error: any };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-red-600">Error loading sessions: {error.message}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-16 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Digital Studio Sessions</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Book a 1-on-1 session to level up your product, website, or UX strategy.
          </p>
        </div>
      </div>

      {/* Services Section */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Available Sessions</h2>
          <p className="text-gray-600">Choose the session that fits your needs</p>
        </div>

        {services?.length === 0 ? (
          <div className="text-center text-gray-500 py-12 bg-white rounded-xl border border-gray-200">
            No sessions available at the moment.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {services?.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-xl border border-gray-200 p-8 flex flex-col transition-all duration-200 hover:shadow-xl hover:-translate-y-1 hover:border-purple-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-2xl font-bold text-gray-900">
                    {service.name}
                  </h3>
                  {service.price_text && (
                    <span className="text-2xl font-bold text-purple-600 ml-4">
                      {service.price_text}
                    </span>
                  )}
                </div>

                <p className="text-gray-600 mb-6 flex-grow leading-relaxed">
                  {service.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full">
                    {service.duration_minutes} minutes
                  </span>

                  <Link
                    href={`/book/${service.id}`}
                    className="px-6 py-2.5 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    Book Session
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
