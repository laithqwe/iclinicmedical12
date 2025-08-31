importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyAMI3XmDfjsGN2RxZEe3G7Ew8tWTaNaFt0",
  authDomain: "hajez-644f7.firebaseapp.com",
  projectId: "hajez-644f7",
  storageBucket: "hajez-644f7.firebasestorage.app",
  messagingSenderId: "546818170127",
  appId: "1:546818170127:web:a066df24345cb502dc327a",
  measurementId: "G-W1L3LE5DNQ"
});

const messaging = firebase.messaging();
messaging.onBackgroundMessage((payload) => {
  self.registration.showNotification(payload.notification.title, {
    body: payload.notification.body
  });
});
