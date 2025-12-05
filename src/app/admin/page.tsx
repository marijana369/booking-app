import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase-server';
import type { Database } from '@/lib/database.types';
import LogoutButton from '@/app/admin/logout-button';

type Booking = Database['public']['Tables']['bookings']['Row'];
type Service = Database['public']['Tables']['services']['Row'];

type BookingWithService = Booking & {
  services: Service | null;
};

export default async function AdminPage() {
  const supabase = await createClient();

  // Check if user is authenticated
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/admin/login');
  }

  // Fetch bookings with related service data
  const { data: bookings, error } = (await supabase
    .from('bookings')
    .select(`
      *,
      services (*)
    `)
    .order('start_time', { ascending: false })) as {
    data: BookingWithService[] | null;
    error: any;
  };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-red-600">Error loading bookings: {error.message}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="border-b border-gray-200 bg-white px-8 py-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-sm text-gray-500 mt-1">Logged in as: {user.email}</p>
              </div>
              <LogoutButton />
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            {!bookings || bookings.length === 0 ? (
              <div className="text-center text-gray-500 py-16">
                <svg
                  className="w-16 h-16 mx-auto mb-4 text-gray-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <p className="text-lg font-medium">No bookings yet</p>
                <p className="text-sm mt-1">Bookings will appear here once customers make reservations</p>
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-4 px-4 font-semibold text-sm text-gray-700">
                          Date
                        </th>
                        <th className="text-left py-4 px-4 font-semibold text-sm text-gray-700">
                          Time Range
                        </th>
                        <th className="text-left py-4 px-4 font-semibold text-sm text-gray-700">
                          Service
                        </th>
                        <th className="text-left py-4 px-4 font-semibold text-sm text-gray-700">
                          Client Name
                        </th>
                        <th className="text-left py-4 px-4 font-semibold text-sm text-gray-700">
                          Client Email
                        </th>
                        <th className="text-left py-4 px-4 font-semibold text-sm text-gray-700">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map((booking, index) => {
                        const startTime = new Date(booking.start_time);
                        const endTime = new Date(booking.end_time);

                        return (
                          <tr
                            key={booking.id}
                            className={`border-b border-gray-100 ${
                              index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                            }`}
                          >
                            <td className="py-4 px-4 text-sm">
                              {startTime.toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                              })}
                            </td>
                            <td className="py-4 px-4 text-sm text-gray-600">
                              {startTime.toLocaleTimeString('en-US', {
                                hour: 'numeric',
                                minute: '2-digit',
                                hour12: true,
                              })}{' '}
                              →{' '}
                              {endTime.toLocaleTimeString('en-US', {
                                hour: 'numeric',
                                minute: '2-digit',
                                hour12: true,
                              })}
                            </td>
                            <td className="py-4 px-4 text-sm font-medium text-gray-900">
                              {booking.services?.name || 'N/A'}
                            </td>
                            <td className="py-4 px-4 text-sm text-gray-900">
                              {booking.client_name}
                            </td>
                            <td className="py-4 px-4 text-sm text-gray-600">
                              {booking.client_email}
                            </td>
                            <td className="py-4 px-4">
                              <span
                                className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                                  booking.status === 'booked'
                                    ? 'bg-green-100 text-green-800'
                                    : booking.status === 'cancelled'
                                    ? 'bg-red-100 text-red-800'
                                    : 'bg-gray-100 text-gray-800'
                                }`}
                              >
                                {booking.status}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <p className="text-sm text-gray-500">
                    Total bookings: <span className="font-semibold text-gray-900">{bookings.length}</span>
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
