import { redirect } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import type { Database } from '@/lib/database.types';

type Service = Database['public']['Tables']['services']['Row'];

export default async function BookServicePage({
  params,
}: {
  params: Promise<{ serviceId: string }>;
}) {
  const { serviceId } = await params;

  const { data: service, error } = (await supabase
    .from('services')
    .select('*')
    .eq('id', serviceId)
    .single()) as { data: Service | null; error: any };

  if (error || !service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 max-w-2xl">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Session Not Found</h1>
          <p className="text-gray-600 mb-4">
            The session you're looking for doesn't exist or couldn't be loaded.
          </p>
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <p className="text-sm font-semibold mb-2">Troubleshooting:</p>
            <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
              <li>Make sure you've run the SQL schema in Supabase</li>
              <li>Check that the session ID in the URL is correct</li>
              <li>Verify your Supabase credentials in .env.local</li>
            </ul>
          </div>
          {error && (
            <details className="text-xs text-gray-500">
              <summary className="cursor-pointer">Error details</summary>
              <pre className="mt-2 bg-gray-100 p-2 rounded overflow-auto">
                {JSON.stringify({ serviceId, error }, null, 2)}
              </pre>
            </details>
          )}
          <a
            href="/"
            className="inline-block mt-4 px-5 py-2.5 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-colors"
          >
            Back to Home
          </a>
        </div>
      </div>
    );
  }

  async function createBooking(formData: FormData) {
    'use server';

    if (!service) return;

    const date = formData.get('date') as string;
    const time = formData.get('time') as string;
    const client_name = formData.get('client_name') as string;
    const client_email = formData.get('client_email') as string;
    const message = formData.get('message') as string;

    const start_time = new Date(`${date}T${time}`);
    const end_time = new Date(start_time.getTime() + service.duration_minutes * 60000);

    const { error } = await (supabase as any).from('bookings').insert({
      service_id: serviceId,
      date: date,
      start_time: start_time.toISOString(),
      end_time: end_time.toISOString(),
      client_name,
      client_email,
      message: message || null,
      status: 'booked',
    });

    if (error) {
      console.error('Booking error:', error);
      throw new Error('Failed to create booking');
    }

    redirect('/book/success');
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <a href="/" className="text-purple-600 hover:text-purple-700 text-sm font-medium">
            ← Back to sessions
          </a>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          {/* Service Info */}
          <div className="mb-8 pb-8 border-b border-gray-200">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{service.name}</h1>
            <p className="text-gray-600 mb-4">{service.description}</p>

            <div className="flex items-center gap-6">
              <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full">
                {service.duration_minutes} minutes
              </span>
              {service.price_text && (
                <span className="text-2xl font-bold text-purple-600">{service.price_text}</span>
              )}
            </div>
          </div>

          {/* Booking Form */}
          <form action={createBooking} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="date" className="block text-sm font-semibold text-gray-700 mb-2">
                  Date *
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  required
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="time" className="block text-sm font-semibold text-gray-700 mb-2">
                  Time *
                </label>
                <input
                  type="time"
                  id="time"
                  name="time"
                  required
                  className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="client_name" className="block text-sm font-semibold text-gray-700 mb-2">
                Your Name *
              </label>
              <input
                type="text"
                id="client_name"
                name="client_name"
                required
                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="client_email" className="block text-sm font-semibold text-gray-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                id="client_email"
                name="client_email"
                required
                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                Message (optional)
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors resize-none"
                placeholder="Any questions or special requests..."
              />
            </div>

            {/* Summary */}
            <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-4">
              <p className="text-sm text-purple-900">
                You're booking <span className="font-bold">{service.name}</span> for{' '}
                <span className="font-bold">{service.duration_minutes} minutes</span>.
              </p>
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3.5 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700 transition-colors shadow-sm"
            >
              Confirm Booking
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
