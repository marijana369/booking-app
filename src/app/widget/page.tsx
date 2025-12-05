import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import type { Database } from '@/lib/database.types';

type Service = Database['public']['Tables']['services']['Row'];

export default async function WidgetPage() {
  const { data: services, error } = (await supabase
    .from('services')
    .select('*')
    .eq('is_active', true)
    .order('name')) as { data: Service[] | null; error: any };

  if (error) {
    return (
      <div className="p-6 text-center">
        <div className="text-red-600 text-sm">Error loading sessions: {error.message}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Book a Session</h1>
          <p className="text-gray-600">Choose the session that fits your needs</p>
        </div>

        {services?.length === 0 ? (
          <div className="text-center text-gray-500 py-12">
            No sessions available at the moment.
          </div>
        ) : (
          <div className="space-y-4">
            {services?.map((service) => (
              <Link
                key={service.id}
                href={`/widget/book/${service.id}`}
                className="block bg-white border-2 border-gray-200 rounded-xl p-6 transition-all duration-200 hover:border-purple-400 hover:shadow-lg"
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-900">
                    {service.name}
                  </h3>
                  {service.price_text && (
                    <span className="text-xl font-bold text-purple-600 ml-4">
                      {service.price_text}
                    </span>
                  )}
                </div>

                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {service.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full">
                    {service.duration_minutes} min
                  </span>
                  <span className="text-sm font-semibold text-purple-600">
                    Book now →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
