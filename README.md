# 🚀 DIGITALPRO - FULL STACK WEBSITE

## Complete Personal Brand Website dengan Backend Lengkap

---

## 📦 STRUKTUR PROJECT

```
D:\abymanyunwr\
│
├── 🌐 FRONTEND (Static Website)
│   ├── index.html                    # Halaman utama
│   ├── css/
│   │   ├── style.css                 # Complete styling (2114 lines)
│   │   └── variables.css             # CSS variables
│   ├── js/
│   │   ├── main.js                   # App logic + Three.js (911 lines)
│   │   ├── api-integration.js        # Laravel API connection
│   │   ├── page-tracker.js           # Page visit/click tracking
│   │   └── debug-utils.js            # Debug utilities
│   ├── locales/
│   │   ├── en.json                   # English translations
│   │   └── id.json                   # Indonesian translations
│   └── README.md                     # This file
│
└── ⚙️ LARAVEL BACKEND (Full Stack)
    ├── app/
    │   ├── Http/
    │   │   ├── Controllers/
    │   │   │   ├── Api/              # API Controllers
    │   │   │   │   └── ApiController.php
    │   │   │   └── Backend/          # Admin Controllers
    │   │   │       ├── LeadController.php
    │   │   │       ├── BookingController.php
    │   │   │       ├── SubscriberController.php
    │   │   │       ├── AnalyticsController.php
    │   │   │       └── AuthController.php
    │   │   └── Middleware/
    │   │       ├── AdminAccess.php
    │   │       ├── SanitizeInput.php
    │   │       └── SecurityHeaders.php
    │   ├── Models/                   # Eloquent Models
    │   │   ├── Lead.php
    │   │   ├── Booking.php
    │   │   ├── Subscriber.php
    │   │   ├── Analytics.php
    │   │   └── User.php
    │   └── Providers/
    ├── database/migrations/          # Database tables
    │   ├── create_leads_table.php
    │   ├── create_bookings_table.php
    │   ├── create_subscribers_table.php
    │   ├── create_analytics_table.php
    │   └── create_users_table.php
    ├── routes/
    │   ├── web.php                   # Admin routes
    │   ├── api.php                    # Public API
    │   └── console.php
    ├── config/
    │   ├── app.php
    │   └── database.php
    ├── resources/views/
    │   └── backend/
    │       ├── layouts/main.blade.php
    │       └── dashboard/
    │           ├── index.blade.php
    │           └── leads/index.blade.php
    ├── composer.json
    ├── .env.example
    ├── deploy.sh
    └── .github/workflows/deploy.yml
```

---

## ✨ FITUR LENGKAP

### 🌐 Frontend Features
- ✅ 3D AI Robot Animation (Three.js)
- ✅ Dark theme dengan cyan accents
- ✅ Multi-language (English/Indonesia)
- ✅ Lead Magnet Popup System
- ✅ Service Package Selector
- ✅ Animated Statistics Counter
- ✅ FAQ Search & Accordion
- ✅ Booking Calendar System
- ✅ Testimonial Carousel
- ✅ Back to Top Button
- ✅ Cookie Consent Banner
- ✅ WhatsApp Integration (6285171690141)
- ✅ Floating WhatsApp Button
- ✅ Responsive Design (Mobile/Tablet/Desktop)
- ✅ Scroll Animations
- ✅ Product Detail Modal

### ⚙️ Backend Features (Laravel)
- ✅ Lead Management System
- ✅ Booking Management System
- ✅ Newsletter/Subscriber System
- ✅ Website Analytics
- ✅ Page Tracking (visits, clicks, scrolls, time, WhatsApp)
- ✅ Admin Dashboard dengan Charts
- ✅ DataTables Integration
- ✅ RESTful API (v1)
- ✅ Authentication System
- ✅ Security (CSRF, XSS, Headers)
- ✅ Rate Limiting

---

## 🚀 CARA MENJALANKAN

### Option 1: Frontend Saja (Cepat - 5 menit)

**Menjalankan secara lokal:**
1. Install VS Code
2. Install extension "Live Server"
3. Buka folder `D:\abymanyunwr`
4. Right-click `index.html` → "Open with Live Server"
5. Buka http://localhost:5500

**Deploy ke Internet (Gratis):**
1. Buka https://app.netlify.com
2. Drag & drop folder `D:\abymanyunwr` (bukan laravel-backend)
3. Selesai! Website langsung online

---

### Option 2: Full Stack (Laravel Backend)

**Langkah 1: Setup Local Development**

```bash
# Install PHP 8.1+ dan Composer

# Clone/salin folder laravel-backend ke komputer Anda
cd laravel-backend

# Install dependencies
composer install

# Copy environment file
copy .env.example .env

# Edit .env dengan database credentials Anda
# DB_CONNECTION=mysql
# DB_HOST=127.0.0.1
# DB_PORT=3306
# DB_DATABASE=digitalpro
# DB_USERNAME=root
# DB_PASSWORD=your_password

# Generate key
php artisan key:generate

# Run migrations
php artisan migrate

# Create admin user
php artisan tinker
# Then run: App\Models\User::create(['name'=>'Admin','email'=>'admin@digitalpro.site','password'=>'password123','role'=>'admin'])

# Start server
php artisan serve
```

**Langkah 2: Deploy ke Render.com (Gratis)**

1. Buat akun di https://render.com
2. Push kode ke GitHub:
```bash
cd laravel-backend
git init
git add .
git commit -m "DigitalPro v1"
git remote add origin https://github.com/yourusername/digitalpro.git
git push -u origin main
```

3. Di Render.com:
   - New → Web Service
   - Connect GitHub repo
   - Settings:
     - Build Command: `composer install --optimize-autoloader --no-dev`
     - Start Command: `php artisan serve --host=0.0.0.0 --port=$PORT`
   - Add Environment Variables
   - Create MySQL database di Render
   - Update DB credentials di .env

4. Run migrations di Render Shell:
```bash
php artisan migrate
```

5. Buka https://your-app.onrender.com/admin/login

---

## 🔌 FRONTEND → BACKEND CONNECTION

**API Endpoint Configuration:**

Dalam `index.html`, ubah:
```javascript
window.API_BASE_URL = 'https://your-laravel-app.onrender.com/api/v1';
```

**Contoh Penggunaan API:**

```javascript
// Submit Lead
ApiService.submitLead({
  name: 'John Doe',
  email: 'john@example.com',
  phone: '62812345678',
  service_interest: 'AI Marketing System'
}).then(response => {
  console.log('Success:', response.message);
});

// Subscribe Newsletter
ApiService.subscribe('email@example.com', 'John');

// Create Booking
ApiService.createBooking({
  customer_name: 'Jane Doe',
  customer_email: 'jane@example.com',
  customer_phone: '62812345678',
  booking_date: '2026-06-01',
  service_type: 'consultation'
});
```

---

## 🔧 TROUBLESHOOTING

### Error: "Three.js not defined"
- ✅ Fixed: Code sudah check `typeof THREE !== 'undefined'`

### Error: Translations not loading
- ✅ Fixed: Menggunakan try-catch error handling
- ✅ Menggunakan localStorage untuk persistence

### Error: WhatsApp button not working
- ✅ Fixed: Semua button menggunakan class `whatsapp-btn`
- ✅ Auto generate pre-filled message

### Error: Forms not submitting
- ✅ Fixed: Ada fallback ke WhatsApp jika API tidak tersedia

---

## 📋 FITUR DEBUGGING

Buka browser console dan ketik:

```javascript
// Lihat diagnostic report
Debug.report()

// Test semua fitur
Debug.test()

// Lihat errors
Debug.report()
```

---

## 📱 FITUR RESPONSIVE

| Device | Breakpoint |
|--------|------------|
| Desktop | > 1200px |
| Tablet | 768px - 1200px |
| Mobile | < 768px |

---

## 🔒 KEAMANAN

- ✅ CSRF Protection
- ✅ XSS Sanitization
- ✅ Security Headers (HSTS, X-Frame-Options)
- ✅ Rate Limiting (60 req/minute on API)
- ✅ SQL Injection Prevention (Eloquent)
- ✅ Password Hashing (bcrypt)
- ✅ Admin Authentication

---

## 📄 LICENSE

MIT License - Created for DigitalPro Project

---

## 📞 SUPPORT

Jika ada pertanyaan atau butuh bantuan, hubungi via WhatsApp: 6285171690141

---

**Created: 9 May 2026**
**Version: 1.0.0**
**Status: ✅ Ready to Deploy**