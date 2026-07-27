# QuickSeatz - Travel Booking Website

> **A modern, fully-responsive travel booking platform for flights and trains**

![Travel Booking Platform](https://img.shields.io/badge/Travel%20Booking-Flight%20%26%20Train-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34C26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## 🚀 About QuickSeatz

**QuickSeatz** is a feature-rich demo travel booking website that allows users to search, browse, and book flights and train tickets seamlessly. With a modern glass-morphism UI design and dynamic background switching, it provides an elegant and intuitive booking experience.

## ✨ Key Features

### 🔐 Authentication
- Clean login interface with email and password fields
- Secure form validation
- Smooth transition to the home dashboard

### 🔍 Smart Search
- Search flights and trains by origin and destination
- Date selection for trip planning
- Toggle between **Flight** and **Train** modes
- Dynamic background switching based on transport type
- Real-time tagline updates

### 🎫 Ticket Browsing
- Display available tickets with detailed information
- Filter and view multiple options
- Rich ticket cards with pricing and details

### 📋 Booking Management
- Comprehensive booking form with passenger details
- Seat preferences (Window, Aisle, No Preference)
- Cabin class selection (Economy, Business)
- Real-time fare calculation
- Breakdown of base fare, taxes, and total cost

### ✅ Confirmation
- Order confirmation page
- Ticket summary display
- Booking receipt generation
- Local storage integration for data persistence

### 🎨 Premium UI/UX
- Glass-morphism design aesthetic
- Dark theme with cyan accents (#00d2ff)
- Fully responsive layout
- Beautiful background imagery for flights and trains
- Smooth transitions and animations

## 📁 Project Structure

```
QuickSeatz/
├── index.html           # Login page
├── home.html            # Search & booking dashboard
├── tickets.html         # Available tickets listing
├── booking.html         # Booking confirmation page
├── success.html         # Order confirmation page
├── style.css            # Global styles (glass-morphism design)
├── script.js            # Background switching logic
├── yourphoto.jpeg       # Profile image
├── logincover.jpg       # Login page background
├── flight.jpg           # Flight search background
├── train.jpg            # Train search background
└── README.md            # This file
```

## 🛠 Technology Stack

- **Frontend Framework:** HTML5, CSS3, Vanilla JavaScript
- **Styling Approach:** Glass-morphism design with CSS gradients
- **Data Storage:** LocalStorage API for session persistence
- **Deployment:** GitHub Pages (static hosting)
- **Images:** Background imagery and UI assets

## 🎯 User Flow

```
1. Login (index.html)
   ↓
2. Search Dashboard (home.html)
   ├─ Select transport (Flight/Train)
   ├─ Enter origin and destination
   └─ Choose travel date
   ↓
3. Browse Tickets (tickets.html)
   └─ View available options with pricing
   ↓
4. Confirm Booking (booking.html)
   ├─ Enter passenger details
   ├─ Select seat preference
   ├─ Choose cabin class
   └─ Review total fare
   ↓
5. Success Page (success.html)
   └─ Confirmation & ticket summary
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No backend required (static files only)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/joelbinoy2021-sketch/QuickSeatz.git
cd QuickSeatz
```

2. Open the website:
```bash
# Simply open in your browser
open index.html

# Or use a local server (recommended)
python -m http.server 8000
# Visit http://localhost:8000
```

3. **Login Credentials:**
   - Email: (any valid email format)
   - Password: (any password)
   - ✅ No authentication validation required in this demo

## 💻 Core Features Explained

### Dynamic Background Switching
The home page features intelligent background switching based on transport selection:
- **Flight Mode**: Shows scenic flight background with "Where are you flying to today?" tagline
- **Train Mode**: Shows train track background with "Where is the track taking you today?" tagline

```javascript
// Background switching logic in home.html
transportSelect.addEventListener('change', function() {
    if (this.value === "Train") {
        bgContainer.classList.add('train-bg');
        tagline.innerText = "Where is the track taking you today?";
    } else {
        bgContainer.classList.add('home-bg');
        tagline.innerText = "Where are you flying to today?";
    }
});
```

### Dynamic Pricing
Fares adjust based on:
- **Transport Type**: Flight (₹4,500 base) vs Train (₹1,850 base)
- **Cabin Class**: Business class multiplier (1.8x base fare)
- **Fixed Taxes & Fees**: ₹150 per ticket

### Local Storage Integration
Passenger data is saved to browser storage:
```javascript
localStorage.setItem('passengerName', inputName);
localStorage.setItem('passengerSeat', inputSeat);
localStorage.setItem('passengerClass', inputClass);
```

## 🎨 Design Highlights

- **Glass-morphism aesthetic** with semi-transparent cards
- **Gradient overlays** for depth and contrast
- **Cyan accent color** (#00d2ff) for CTAs and highlights
- **Typography**: Modern sans-serif fonts for readability
- **Responsive grid layout** adapts to all screen sizes

## 📋 Pricing Structure

### Flight Booking
- Base Fare: ₹4,500
- Taxes & Fees: ₹150
- **Total: ₹4,650** (Economy)
- **Total: ₹8,270** (Business - with 1.8x multiplier)

### Train Booking
- Base Fare: ₹1,850
- Taxes & Fees: ₹150
- **Total: ₹2,000** (Economy)
- **Total: ₹3,480** (Business - with 1.8x multiplier)

## 🔧 Customization Guide

### Update Company Branding
Edit the title and logo in `home.html`:
```html
<h1 style="font-size: 2.2rem;">Quick<span style="color: #00d2ff;">Seatz</span></h1>
```

### Replace Images
- Update `yourphoto.jpeg` with your profile image
- Replace `logincover.jpg` with custom login background
- Swap `flight.jpg` and `train.jpg` with your images

### Modify Routes
In `booking.html`, update the route displays:
```javascript
routeEl.innerText = "Delhi → Mumbai (IndiGo)";
```

### Adjust Pricing
Modify base prices in `booking.html`:
```javascript
let basePrice = isTrainTrace ? 1850 : 4500;
```

### Change Color Scheme
Edit the main accent color throughout:
- Find: `#00d2ff` (cyan) 
- Find: `#ffb703` (orange for trains)
- Replace with your brand colors in `style.css`

## 📱 Responsive Design

QuickSeatz is fully responsive across:
- ✅ Desktop (1920px+)
- ✅ Tablet (768px - 1024px)
- ✅ Mobile (320px - 767px)

## 🌐 Demo Routes

The application uses hardcoded demo routes:
- **Flight**: Delhi → Mumbai (IndiGo)
- **Train**: Delhi → Mumbai (Rajdhani)

*Note: This is a frontend demo. For production, integrate a real backend API.*

## 🚀 Deployment

### Deploy to GitHub Pages
1. Push code to your GitHub repository
2. Go to Settings → Pages
3. Select main branch as source
4. Visit your deployed site at: `https://username.github.io/QuickSeatz/`

### Deploy to Other Platforms
- **Netlify**: Drag & drop the folder
- **Vercel**: Connect your GitHub repository
- **Firebase Hosting**: Run `firebase deploy`

## 📚 Learning Resources

This project demonstrates:
- HTML5 semantic markup
- CSS3 advanced styling (gradients, glass-morphism)
- Vanilla JavaScript DOM manipulation
- LocalStorage API for data persistence
- Responsive web design principles
- UI/UX best practices

## 🐛 Known Limitations

- ⚠️ No backend integration (demo purposes only)
- ⚠️ No real payment processing
- ⚠️ Hardcoded ticket information
- ⚠️ LocalStorage-based data (clears when browser cache is cleared)
- ⚠️ No user authentication validation

## 🔮 Future Enhancements

- [ ] Backend integration with Node.js/Express
- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Real payment gateway (Stripe/Razorpay)
- [ ] User authentication (JWT/OAuth)
- [ ] Email confirmation system
- [ ] Booking history
- [ ] Multiple language support
- [ ] Advanced filters & sorting
- [ ] Seat selection map for flights
- [ ] Real-time price updates

## 📄 License

This project is open source. Feel free to use it as a learning resource or template for your own travel booking platform.

## 👨‍💻 Author

**Joel Binoy**  
GitHub: [@joelbinoy2021-sketch](https://github.com/joelbinoy2021-sketch)

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch
3. Make your improvements
4. Submit a pull request

## 📞 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Happy Booking! ✈️🚂**

*Built with ❤️ for travel enthusiasts*
