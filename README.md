# CareWell Hospital Web Portal

A high-fidelity, fully responsive, and interactive multi-page healthcare portal built with **React**, **Tailwind CSS**, and **Lucide Icons**.

## 🚀 Technology Stack
- **Core Framework**: React (Vite-powered)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Design Style**: Sleek, clean clinical layout with vibrant accent colors, smooth scroll transitions, and interactive modals.

## 🛠️ Getting Started & Setup

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed.

### Installation
1. Navigate to the project directory:
   ```bash
   cd "Hospital Management"
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```

### Running Development Server
Launch the local development server:
```bash
npm run dev
```
Open [http://localhost:5175/](http://localhost:5175/) in your browser.

### Production Build
Generate optimized production bundles:
```bash
npm run build
```

---

## 🌟 Key Features & Pages

### 1. Header & Navigation Routing
- **Top Bar Info Header**: Direct phone/email click actions, social media shortcuts, and quick links to Location, FAQs, and Careers.
- **Sticky Navbar**: Floating glassmorphic header featuring the brand logo, navigation links, and a prominent **Book Appointment** call-to-action button.
- **Responsive Drawer Menu**: Tailored navigation menu for tablet and mobile viewports.

### 2. Multi-Page System (`src/pages/`)
- **Home (`HomePage.jsx`)**: Main landing page with Hero visual, features cards, mini department showcase, key statistics counter banner, and the main booking section.
- **About Us (`AboutPage.jsx`)**: Comprehensive overview of the hospital history, mission statement, vision, and accreditation details.
- **Departments (`DepartmentsPage.jsx`)**: Extensive list of specialized department cards (Cardiology, Neurology, Orthopedics, Pediatrics, Gynecology, Gastroenterology, Pulmonology, Urology) with custom icons.
- **Doctors (`DoctorsPage.jsx`)**: Searchable and filterable medical directory enabling patients to search by name or filter by department with quick booking triggers.
- **Services (`ServicesPage.jsx`)**: Comprehensive clinical and auxiliary services (Robotic Surgery, Diagnostic Labs, OPD/IPD, 24/7 Pharmacy, ICU Ambulances) with a quick hotline dialer.
- **Gallery (`GalleryPage.jsx`)**: Category-filtered media gallery (Facilities, Technology, ICU, Events) equipped with an interactive **Lightbox preview modal**.
- **Contact Us (`ContactPage.jsx`)**: Direct contact form, working hours, and physical extension directory for quick hospital department reach.
- **FAQs (`FaqsPage.jsx`)**: Interactive accordion answers for booking, insurance, emergency triage, and visiting guidelines.
- **Careers (`CareersPage.jsx`)**: Open healthcare and administrative openings with an interactive **Job Application & Resume upload modal**.
- **Location (`LocationPage.jsx`)**: Driving, parking, and transit directions with link maps.

### 3. Shared Interactions
- **Book Appointment Modal**: Access booking form instantaneously from any button across the platform.
- **Success Feedback Screen**: Interactive form submissions trigger user-friendly success notifications with toast timeouts.
