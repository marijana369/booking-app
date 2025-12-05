export default function WidgetSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-6">
      <div className="text-center max-w-md">
        {/* Success Icon */}
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-10 h-10 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Session Booked!</h1>

        {/* Subtitle */}
        <p className="text-gray-600 mb-8 leading-relaxed">
          Your session has been confirmed. You'll receive a confirmation email with all the details shortly.
        </p>

        {/* Button */}
        <a
          href="/widget"
          className="inline-block px-8 py-3.5 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700 transition-colors"
        >
          Book Another Session
        </a>
      </div>
    </div>
  );
}
