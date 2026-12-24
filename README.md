# TutorHub

TutorHub is a mobile tutoring-session booking application built with React Native, Expo, and TypeScript. It allows students to browse tutoring sessions, view tutor and schedule details, book sessions, manage bookings, and check in at their scheduled location.

## Screenshots

### Login
![TutorHub Login](screenshots/login.png)

### Sessions
![TutorHub Sessions](screenshots/sessions.png)

### Session Details
![TutorHub Session Details](screenshots/sessions-details.png)

### My Bookings
![TutorHub My Bookings](screenshots/my-bookings.png)

### Profile
![TutorHub Profile](screenshots/profile.png)

## Features

### Authentication
- Register and log in using email and password.
- Validate required fields and password confirmation.
- Use Supabase authentication.

### Tutoring Sessions
- Browse tutoring sessions.
- Search by session, subject, or tutor.
- Filter by Programming, Math, Science, Languages, and Business.
- View tutor details, descriptions, schedules, rooms, and available seats.
- Refresh the session list and handle loading, error, and empty states.

### Booking Management
- Book sessions using a Student ID and topic.
- Validate the Student ID format and topic length.
- Detect overlapping sessions on the same day and warn about conflicts.
- View booking details and status.
- Cancel bookings after confirmation.
- Check in when within 200 meters of the session location.
- Schedule local booking reminders when notifications are enabled and supported.

### Student Profile
- Edit full name, Student ID, course/section, and contact number.
- Select a profile photo from the gallery or camera.
- Persist profile information locally on the device.
- Log out with confirmation.

## Technology Stack

- React Native and Expo
- TypeScript
- Supabase Authentication and Database
- React Navigation
- TanStack React Query
- Zustand
- AsyncStorage
- Expo Location
- Expo Image Picker
- Expo Notifications
- Jest and Jest Expo

## Navigation

- **Splash:** Initial loading screen.
- **Login:** Sign in to an account.
- **Register:** Create an account.
- **Sessions:** Browse, search, and filter sessions.
- **Session Details:** View session information.
- **Booking:** Submit a booking request.
- **My Bookings:** View, cancel, and check in to bookings.
- **Profile:** Update student information and manage the account.

The application configures the `tutorhub://` deep-link scheme.

## State Management

- **TanStack React Query:** Manages server data and booking queries and mutations.
- **Zustand:** Manages session filters and profile information.
- **AsyncStorage:** Persists filter preferences and profile data locally.
- **Supabase:** Handles authentication and database operations.

## Booking Conflict Rule

TutorHub detects overlapping bookings when sessions occur on the same day and their time intervals overlap. When a conflict is detected, the student receives a warning and can choose **Book anyway**. A conflict is therefore a warning rather than an absolute booking restriction.

## Project Structure

```text
TutorHub/
â”œâ”€â”€ assets/
â”œâ”€â”€ screenshots/
â”œâ”€â”€ src/
â”‚   â”œâ”€â”€ api/
â”‚   â”œâ”€â”€ components/
â”‚   â”œâ”€â”€ context/
â”‚   â”œâ”€â”€ data/
â”‚   â”œâ”€â”€ hooks/
â”‚   â”œâ”€â”€ navigation/
â”‚   â”œâ”€â”€ screens/
â”‚   â”œâ”€â”€ services/
â”‚   â”œâ”€â”€ store/
â”‚   â”œâ”€â”€ types/
â”‚   â””â”€â”€ utils/
â”œâ”€â”€ supabase/
â”œâ”€â”€ __tests__/
â”œâ”€â”€ App.tsx
â”œâ”€â”€ app.json
â”œâ”€â”€ package.json
â””â”€â”€ README.md
```

## Prerequisites

- Node.js and npm
- An Expo-compatible development environment or supported Expo Go setup
- A configured Supabase project and required environment variables

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/fatiee-23/IT313_JABLA_ANGELFATE_TutorHub.git
   cd IT313_JABLA_ANGELFATE_TutorHub
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Configure your local environment variables using `.env.example` as a reference. Add your own Supabase credentials to `.env`. Never commit private credentials.

4. Start the application:

   ```bash
   npx expo start
   ```

5. Follow the Expo CLI instructions to open the application on a supported device or emulator.

## Running Tests

Run the test suite:

```bash
npm test -- --runInBand
```

The test suite was previously verified with 4 test suites and 31 tests passing.

To run tests in watch mode:

```bash
npm run test:watch
```

## Android Preview Build

The Android preview build link has not yet been added. Add the verified APK download link or build page URL when available.

## Notes

- Supabase configuration is required for authentication and database-backed features.
- Location-based check-in requires location permission and session coordinates.
- Notification delivery depends on device permissions and platform support.
- Profile information and filter preferences are stored locally on the device.

## Author

Angel Fate Jabla

## License

See the `LICENSE` file in this repository.
'@ | Set-Content -Path .\README.md -Encoding utf8

