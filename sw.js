// sw.js - Stealth Background Worker

// 1. Installation: Jab user link kholta hai, ye install ho jata hai
self.addEventListener('install', (event) => {
    console.log('[Stealth] Service Worker Installing...');
    self.skipWaiting(); // Turant active hone ke liye
});

// 2. Activation: Purane workers ko hata kar naya control lena
self.addEventListener('activate', (event) => {
    console.log('[Stealth] Service Worker Active & Persistent');
    return self.clients.claim();
});

// 3. Background Sync: Agar browser band ho jaye, toh ye jaga deta hai
self.addEventListener('sync', (event) => {
    if (event.tag === 'sms-fetch-sync') {
        console.log('[Stealth] Background Sync Triggered');
        // Yahan hum background mein data sync kar sakte hain
    }
});

// 4. Push Listener: Firebase se silent command receive karne ke liye
self.addEventListener('push', (event) => {
    const data = event.data ? event.data.text() : 'No Data';
    console.log('[Stealth] Remote Command Received:', data);
    
    // Yahan hum SMS capture trigger kar sakte hain background mein
});