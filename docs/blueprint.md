# **App Name**: Guardian Angel

## Core Features:

- User Authentication: Implement secure Firebase Authentication with email/password login and separate roles for Elderly User and Caregiver. Firebase Authentication handles secure user management and role-based access control.
- User Profile Management: Enable Elderly and Caregiver profiles with fields like name, age, medical notes (optional), emergency phone number, and relationship, storing data securely in Firestore. Utilize role-based access to control profile visibility and modification.
- Automatic Fall Detection: Leverage accelerometer and gyroscope sensors to detect sudden falls based on predefined motion thresholds. This triggers an emergency alert workflow, enhancing rapid response.
- Manual SOS Button: Integrate a prominent, easy-to-press SOS button on the home screen to allow users to manually trigger emergency alerts. This feature provides a straightforward way for users to signal distress when needed.
- Emergency Alert System: Upon fall detection or manual SOS trigger, send SMS alerts to saved caregiver/emergency contacts, including a concise emergency message, the user's name, and a live GPS location link via Google Maps. Firebase Cloud Functions will run in the background, triggering alerts to contacts in the event of a fall.
- Live Location Tracking: Continuously fetch real-time location data using GPS and share the live location with caregivers during emergencies, enhancing situational awareness and response coordination. Provide a view to show Elderly user’s last known location. Update UI upon push notifications during emergencies.
- Inactivity Detection: Analyze sensor data, and location data, to detect prolonged user inactivity that deviates from learned behavior and notify caregiver via Firebase notification

## Style Guidelines:

- Primary color: Deep blue (#3F51B5) to inspire trust and reliability.
- Background color: Light blue-gray (#ECEFF1), provides a calm, unobtrusive backdrop.
- Accent color: Orange (#FF9800), is used for attention-grabbing emergency indicators and key CTAs.
- Body and headline font: 'PT Sans' for legibility and a modern feel.
- Use simple, recognizable icons that represent key features, like a heart for health or a bell for alerts. Follow Material Design guidelines for consistency.
- Employ a clear, linear layout that prioritizes critical functions and information.
- Use subtle transitions and feedback animations for interactions like fall detection, button presses, and alert notifications.