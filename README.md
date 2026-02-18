# iTechnology Website

Modern, professional website for iTechnology - a leading graphics design company in Rwanda specializing in Branding, Digital Design, Print & Promotional, and Event & Custom Designs.

## 🚀 Features

- **Modern Design**: Premium aesthetics with gradients, glassmorphism, and smooth animations
- **Responsive Layout**: Fully responsive design that works on all devices
- **Service Pages**: Dedicated pages for all four service categories
- **Portfolio Gallery**: Filterable project showcase
- **Contact Form**: Integrated contact form with validation
- **Admin Panel**: Full content management system for portfolio and contact messages

## 📁 Project Structure

```
iTechnology/
├── index.html           # Main landing page
├── services.html        # Services detail page
├── admin.html           # Admin panel
├── css/
│   ├── style.css        # Main stylesheet
│   └── admin.css        # Admin panel styles
├── js/
│   ├── main.js          # Main JavaScript
│   └── admin.js         # Admin panel JavaScript
└── README.md            # This file
```

## 🎨 Design Features

- **Color Scheme**: Professional purple/blue gradient theme
- **Typography**: Inter for body text, Outfit for headings
- **Animations**: Smooth micro-animations and transitions
- **Modern UI**: Glassmorphism, shadows, and gradient effects

## 📄 Pages

### Landing Page (index.html)
- Hero section with company tagline
- Services overview (4 main services)
- Portfolio gallery with filtering
- About section
- Contact form
- Footer with contact information

### Services Page (services.html)
- Detailed information about each service:
  - Branding & Identity
  - Digital Design
  - Print & Promotional
  - Event & Custom Designs

### Admin Panel (admin.html)
- Dashboard with statistics
- Portfolio management (Add, Edit, Delete projects)
- Contact messages viewer
- Simple authentication system

## 🔐 Admin Access

**URL**: `admin.html`  
**Username**: `admin`  
**Password**: `admin123`

## 🛠️ How to Use

### For Viewing the Website:
1. Open `index.html` in your web browser
2. Navigate through the sections using the navigation menu
3. Use the portfolio filter to view projects by category
4. Fill out the contact form to send inquiries

### For Managing Content:
1. Open `admin.html` in your web browser
2. Login with the credentials above
3. Dashboard: View statistics and quick actions
4. Portfolio: Add, edit, or delete portfolio items
5. Contacts: View messages submitted through the contact form

## 💾 Data Storage

The website uses **localStorage** for data persistence:
- Portfolio items are stored in `portfolioItems`
- Contact submissions are stored in `contactSubmissions`
- Admin login state is stored in `adminLoggedIn`

> **Note**: Data persists in your browser but is not synced across devices or browsers

## 📱 Contact Information

- **Phone**: +250 782 490 437 / +250 788 521 248
- **Email**: ispicturedigital@gmail.com
- **Location**: Kigali, Rwanda

## 🌐 Browser Compatibility

The website works best on modern browsers:
- Chrome (recommended)
- Firefox
- Safari
- Edge

## 📝 Customization

### To Change Colors:
Edit the CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    /* ... other colors */
}
```

### To Add Portfolio Items:
1. Go to admin panel (`admin.html`)
2. Login with admin credentials
3. Click "Portfolio" in sidebar
4. Click "Add New Project"
5. Fill in the details and save

### To Update Contact Information:
Edit the contact section in `index.html` and `services.html`

## 🚀 Future Enhancements

Consider adding:
- Backend API with database (Node.js/PHP + MySQL/PostgreSQL)
- Image upload functionality for portfolio
- Email notifications for contact form
- Blog/News section
- Client testimonials management
- SEO optimization
- Analytics integration

## 📄 License

© 2026 iTechnology. All rights reserved.

---

**Designed with ❤️ in Rwanda**
