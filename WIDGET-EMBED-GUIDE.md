# Widget Embed Guide

## Quick Start

Copy and paste this code into any website:

```html
<iframe 
  src="https://your-app.vercel.app/widget"
  style="width: 100%; min-height: 800px; border: 0; border-radius: 12px;"
  title="Book a Session"
></iframe>
```

## Platform-Specific Instructions

### Webflow

1. Drag an **Embed** element onto your page
2. Paste the iframe code
3. Publish your site

### Framer

1. Add a **Code** component
2. Paste the iframe code
3. Adjust height if needed

### WordPress

1. Add a **Custom HTML** block
2. Paste the iframe code
3. Preview and publish

### Squarespace

1. Add a **Code Block**
2. Paste the iframe code
3. Save and publish

### Wix

1. Add **HTML iframe** element
2. Paste the URL: `https://your-app.vercel.app/widget`
3. Adjust size as needed

## Styling Options

### Basic (Recommended)
```html
<iframe 
  src="https://your-app.vercel.app/widget"
  style="width: 100%; min-height: 800px; border: 0;"
></iframe>
```

### With Border Radius
```html
<iframe 
  src="https://your-app.vercel.app/widget"
  style="width: 100%; min-height: 800px; border: 0; border-radius: 12px;"
></iframe>
```

### With Shadow
```html
<iframe 
  src="https://your-app.vercel.app/widget"
  style="width: 100%; min-height: 800px; border: 0; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);"
></iframe>
```

### Centered with Max Width
```html
<div style="max-width: 900px; margin: 0 auto; padding: 20px;">
  <iframe 
    src="https://your-app.vercel.app/widget"
    style="width: 100%; min-height: 800px; border: 0; border-radius: 12px;"
  ></iframe>
</div>
```

### Full Width Section
```html
<div style="background: #f9fafb; padding: 60px 20px;">
  <div style="max-width: 1200px; margin: 0 auto;">
    <iframe 
      src="https://your-app.vercel.app/widget"
      style="width: 100%; min-height: 800px; border: 0; border-radius: 12px; background: white;"
    ></iframe>
  </div>
</div>
```

## Responsive Behavior

The widget automatically adapts to different screen sizes:

- **Mobile (< 640px)**: Single column layout
- **Tablet (640px - 1024px)**: Optimized spacing
- **Desktop (> 1024px)**: Full layout

### Recommended Container Widths

- **Minimum**: 400px
- **Optimal**: 600px - 900px
- **Maximum**: 1200px

## Height Adjustment

Default height is `800px`. Adjust based on your needs:

```html
<!-- Compact -->
<iframe style="min-height: 600px;"></iframe>

<!-- Standard -->
<iframe style="min-height: 800px;"></iframe>

<!-- Tall -->
<iframe style="min-height: 1000px;"></iframe>
```

## Testing

Before going live:

1. Visit `/widget-demo` to preview different sizes
2. Test on mobile, tablet, and desktop
3. Verify booking flow works in iframe
4. Check that success page displays correctly

## Troubleshooting

### Widget not loading
- Check the URL is correct
- Verify your app is deployed
- Check browser console for errors

### Height issues
- Increase `min-height` value
- Test on different devices
- Use browser dev tools to inspect

### Styling conflicts
- Widget uses isolated styles
- Should not conflict with parent site
- If issues occur, wrap in a container div

### Cross-origin issues
- Widget is designed to work in iframes
- No special CORS configuration needed
- Works on all modern browsers

## Advanced: Custom Styling

The widget uses these colors by default:
- Primary: Purple (#7c3aed)
- Background: White (#ffffff)
- Text: Gray (#111827)

To match your brand, you can:
1. Fork the project
2. Update colors in Tailwind config
3. Redeploy with your branding

## Support

For issues or questions:
- Check `/widget-demo` for live preview
- Test locally first
- Verify Supabase connection
- Check browser console for errors

## Examples

### Landing Page Section
```html
<section style="padding: 80px 20px; background: #f9fafb;">
  <div style="max-width: 900px; margin: 0 auto; text-align: center;">
    <h2 style="font-size: 36px; font-weight: bold; margin-bottom: 16px;">
      Book a Session
    </h2>
    <p style="font-size: 18px; color: #6b7280; margin-bottom: 40px;">
      Choose a time that works for you
    </p>
    <iframe 
      src="https://your-app.vercel.app/widget"
      style="width: 100%; min-height: 800px; border: 0; border-radius: 12px; box-shadow: 0 10px 25px rgba(0,0,0,0.1);"
    ></iframe>
  </div>
</section>
```

### Sidebar Widget (Compact)
```html
<div style="width: 400px; padding: 20px;">
  <iframe 
    src="https://your-app.vercel.app/widget"
    style="width: 100%; min-height: 700px; border: 0; border-radius: 8px;"
  ></iframe>
</div>
```

### Modal/Popup (Advanced)
```html
<button onclick="openBookingModal()">Book Now</button>

<div id="bookingModal" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 1000;">
  <div style="position: relative; max-width: 900px; margin: 40px auto; background: white; border-radius: 12px; overflow: hidden;">
    <button onclick="closeBookingModal()" style="position: absolute; top: 20px; right: 20px; z-index: 10;">✕</button>
    <iframe 
      src="https://your-app.vercel.app/widget"
      style="width: 100%; height: 90vh; border: 0;"
    ></iframe>
  </div>
</div>

<script>
function openBookingModal() {
  document.getElementById('bookingModal').style.display = 'block';
}
function closeBookingModal() {
  document.getElementById('bookingModal').style.display = 'none';
}
</script>
```

---

**Pro Tip**: Test the widget at `/widget-demo` before embedding to ensure it looks perfect on your site!
