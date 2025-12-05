export default function WidgetDemoPage() {
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Widget Demo</h1>
          <p className="text-gray-600 mb-6">
            This page demonstrates how the booking widget looks when embedded in an iframe.
            Use this to test the widget before embedding it in your actual website.
          </p>

          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="text-sm font-semibold text-gray-700 mb-2">Embed Code:</p>
            <pre className="text-xs bg-gray-900 text-green-400 p-4 rounded overflow-x-auto">
{`<iframe 
  src="https://your-app.vercel.app/widget"
  style="width: 100%; min-height: 800px; border: 0; border-radius: 12px;"
  title="Book a Session"
></iframe>`}
            </pre>
          </div>

          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Widget Preview:</h2>
              <p className="text-sm text-gray-600 mb-4">
                This is how the widget will appear on your website
              </p>
            </div>
          </div>
        </div>

        {/* Widget Preview */}
        <div className="bg-white rounded-xl shadow-lg p-4">
          <iframe
            src="/widget"
            style={{
              width: '100%',
              minHeight: '800px',
              border: '0',
              borderRadius: '8px',
            }}
            title="Booking Widget Preview"
          />
        </div>

        {/* Different Width Previews */}
        <div className="mt-8 space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">Responsive Previews</h2>

          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-3">Mobile (400px)</h3>
            <div className="bg-white rounded-xl shadow-lg p-4 inline-block">
              <iframe
                src="/widget"
                style={{
                  width: '400px',
                  minHeight: '800px',
                  border: '0',
                  borderRadius: '8px',
                }}
                title="Mobile Preview"
              />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-3">Tablet (600px)</h3>
            <div className="bg-white rounded-xl shadow-lg p-4 inline-block">
              <iframe
                src="/widget"
                style={{
                  width: '600px',
                  minHeight: '800px',
                  border: '0',
                  borderRadius: '8px',
                }}
                title="Tablet Preview"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
