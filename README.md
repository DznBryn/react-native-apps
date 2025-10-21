# React Native Learning Project

A comprehensive React Native learning project featuring multiple apps demonstrating various concepts, patterns, and best practices in mobile development.

## 🚀 Quick Start

### Prerequisites
- Node.js (v20.14.0 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd rn-learning
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Run on device/simulator:**
   ```bash
   # iOS Simulator
   npm run ios
   
   # Android Emulator
   npm run android
   
   # Web Browser
   npm run web
   ```

## 📱 Apps Overview

This project contains multiple React Native apps, each demonstrating different concepts and patterns:

### 1. **Authentication System** (`screens/Auth/`)
- **Login.jsx** - User login interface
- **Register.jsx** - User registration interface
- **Features**: Form validation, secure storage, context management
- **Learning**: Authentication patterns, secure storage, form handling

### 2. **Expense Tracker** (`screens/expenseApp/`)
- **App.jsx** - Main expense app with navigation
- **Expenses.jsx** - List of all expenses
- **Manage.jsx** - Add/edit expense form
- **Recent.jsx** - Recent expenses view
- **Features**: CRUD operations, data persistence, form validation
- **Learning**: State management, navigation, data handling

### 3. **Favorite Places** (`screens/favPlaceApp/`)
- **App.jsx** - Main places app
- **Places.jsx** - List of saved places
- **AddPlace.jsx** - Add new place form
- **Map.jsx** - Interactive map for location selection
- **Details.jsx** - Place details view
- **Features**: Maps integration, location services, image handling
- **Learning**: Maps, location services, camera integration

### 4. **Number Guessing Game** (`screens/guessGame/`)
- **GuessApp.jsx** - Main game component
- **StartGameScreen.jsx** - Game setup and rules
- **GameScreen.jsx** - Main gameplay interface
- **GameOverScreen.jsx** - Game completion screen
- **Features**: Game logic, state management, animations
- **Learning**: Game development, complex state management

### 5. **Meals App** (`screens/mealsApp/`)
- **App.jsx** - Main meals app with navigation
- **Categories.jsx** - Food categories list
- **Meals.jsx** - Meals in a category
- **MealDetails.jsx** - Individual meal details
- **Favorites.jsx** - User's favorite meals
- **Features**: Navigation, data filtering, favorites system
- **Learning**: Navigation patterns, data management, filtering

### 6. **Drawer Navigation** (`screens/Drawer/`)
- **App.jsx** - Drawer navigation setup
- **Tabs/Home.jsx** - Home tab content
- **Tabs/Settings.jsx** - Settings tab content
- **User.jsx** - User profile screen
- **Welcome.jsx** - Welcome screen
- **Features**: Drawer navigation, tab navigation, nested navigation
- **Learning**: Complex navigation patterns, nested navigators

### 7. **Playground** (`screens/Playground.jsx`)
- **Features**: Experimental components and concepts
- **Learning**: Testing new ideas, component experimentation

## 🛠️ Technical Stack

### Core Technologies
- **React Native** (0.81.4) - Mobile app framework
- **Expo** (~54.0.10) - Development platform
- **React** (19.1.0) - UI library

### Navigation
- **@react-navigation/native** - Core navigation library
- **@react-navigation/native-stack** - Stack navigation
- **@react-navigation/drawer** - Drawer navigation
- **@react-navigation/bottom-tabs** - Tab navigation

### UI & Styling
- **expo-linear-gradient** - Gradient backgrounds
- **expo-font** - Custom fonts
- **react-native-safe-area-context** - Safe area handling

### Device Features
- **expo-camera** - Camera access
- **expo-image-picker** - Image selection
- **expo-location** - Location services
- **react-native-maps** - Map integration

### Data & Storage
- **expo-secure-store** - Secure data storage
- **react-native-keychain** - Keychain access
- **axios** - HTTP client

### Animations & Gestures
- **react-native-reanimated** - Advanced animations
- **react-native-gesture-handler** - Gesture handling
- **react-native-worklets** - Worklet support

## 📁 Project Structure

```
rn-learning/
├── App.js                 # Main app component
├── index.js              # Entry point
├── package.json          # Dependencies and scripts
├── app.json              # Expo configuration
├── assets/               # Images, fonts, and static files
│   ├── fonts/           # Custom fonts
│   └── images/          # App images
├── components/           # Reusable components
│   ├── game-guess/      # Game-specific components
│   ├── meals/           # Meals app components
│   ├── places/          # Places app components
│   └── ui/              # Shared UI components
├── screens/             # App screens
│   ├── Auth/            # Authentication screens
│   ├── Drawer/          # Drawer navigation
│   ├── expenseApp/      # Expense tracker
│   ├── favPlaceApp/     # Favorite places
│   ├── guessGame/       # Number guessing game
│   ├── mealsApp/        # Meals application
│   └── Main.jsx         # Main app selector
├── utils/               # Utility functions and contexts
│   ├── context/         # React contexts
│   ├── consts/          # Constants and colors
│   └── http/            # HTTP utilities
├── models/              # Data models
├── data/                # Static data
└── navigations/         # Navigation configurations
```

## 🎯 Learning Objectives

This project demonstrates:

### **Core React Native Concepts**
- Component lifecycle and state management
- Props and state handling
- Event handling and user interactions
- Styling and layout systems
- Navigation patterns

### **Advanced Features**
- Authentication and secure storage
- Camera and image handling
- Maps and location services
- Animations and gestures
- Data persistence and API integration

### **Best Practices**
- Code organization and structure
- Component reusability
- Performance optimization
- Error handling
- User experience design

## 🔧 Development Setup

### **Environment Setup**
1. Install Node.js (v20.14.0+)
2. Install Expo CLI: `npm install -g @expo/cli`
3. Install iOS Simulator (macOS only)
4. Install Android Studio for Android development

### **Running the Project**
```bash
# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on web
npm run web
```

### **Debugging**
- Use React Native Debugger
- Enable remote debugging in Expo
- Use console.log for debugging
- Utilize React DevTools

## 📚 Key Learning Areas

### **Navigation Patterns**
- Stack Navigation
- Drawer Navigation
- Tab Navigation
- Nested Navigation
- Modal Presentations

### **State Management**
- useState and useEffect hooks
- Context API for global state
- Custom hooks for reusable logic
- State persistence and recovery

### **Device Integration**
- Camera and photo library access
- Location services and maps
- Secure storage and keychain
- Push notifications (future)

### **UI/UX Design**
- Responsive design principles
- Safe area handling
- Custom fonts and styling
- Animations and transitions
- Accessibility considerations

## 🚀 Future Enhancements

- Push notifications
- Offline data synchronization
- Advanced animations
- Testing implementation
- Performance optimization
- Accessibility improvements

## 📖 Resources

- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [React Native Elements](https://reactnativeelements.com/)

## 🤝 Contributing

This is a learning project, but contributions are welcome:
- Bug fixes
- Feature improvements
- Documentation updates
- Code optimization

## 📄 License

This project is for educational purposes. Please respect the learning objectives and use responsibly.

---

**Happy Learning! 🎉**
