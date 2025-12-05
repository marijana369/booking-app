import { redirect } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import type { Database } from '@/lib/database.types';

type Service = Database['public']['Tables']['services']['Row'];

export default async function WidgetBookingPage({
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
      <div className="min-h-screen flex items-center justify-center bg-white p-6">
        <div className="text-center max-w-md">
          <h1 className="text-xl font-bold text-red-600 mb-2">Session Not Found</h1>
          <p className="text-gray-600 text-sm mb-4">
            The session you're looking for doesn't exist or couldn't be loaded.
          </p>
          <a
            href="/widget"
            className="inline-block px-5 py-2.5 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-colors text-sm"
          >
            Back to Sessions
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

    redirect('/widget/success');
  }

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-2xl mx-auto">
        {/* Back Link */}
        <div className="mb-6">
          <a href="/widget" className="text-purple-600 hover:text-purple-700 text-sm font-medium">
            ← Back to sessions
          </a>
        </div>

        {/* Service Info */}
        <div className="mb-8 pb-6 border-b border-gray-200">
          <div className="flex items-start justify-between mb-3">
            <h1 className="text-3xl font-bold text-gray-900">{service.name}</h1>
            {service.price_text && (
              <span className="text-2xl font-bold text-purple-600">{service.price_text}</span>
            )}
          </div>
          <p className="text-gray-600 mb-3">{service.description}</p>
          <span className="inline-block text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full">
            {service.duration_minutes} minutes
          </span>
        </div>

        {/* Booking Form */}
        <form action={createBooking} className="space-y-5">
          <div className="grid md:grid-cols-2 gap-5">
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
              rows={3}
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
            className="w-full px-6 py-3.5 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700 transition-colors shadow-sm text-lg"
          >
            Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );
}
