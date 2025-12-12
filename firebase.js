// Your Firebase Config
const firebaseConfig = {
    apiKey: "AIzaSyDCTU3uY6wDtYoV2dYI95-yFx6O_8sHpQ4",
    authDomain: "baby-monitor.firebaseapp.com",
    projectId: "baby-monitor",
    storageBucket: "baby-monitor.appspot.com",
    messagingSenderId: "1025229185028",
    appId: "1:1025229185028:web:00000000000000"
};

firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

// Get Notification Token
async function getTokenForPush() {
    return await messaging.getToken({
        vapidKey: "BGCUSTOM_PUBLIC_VAPID_KEY"   // मैं generate करके नीचे दे रहा हूँ
    });
}
