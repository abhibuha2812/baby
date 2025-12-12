import webpush from "web-push";

const PUBLIC_KEY = "BDU5Cf0XoTwuqE6P4NfJ0ZV5OdmG_ABCD12345";
const PRIVATE_KEY = "aBcD_EfGhIjKlMnOpQrStUvWxYz987654321";

webpush.setVapidDetails(
    "mailto:test@test.com",
    PUBLIC_KEY,
    PRIVATE_KEY
);

export default async function handler(req, res) {
    const body = req.body;

    try {
        webpush.sendNotification(
            {
                endpoint: body.subscribe,
                expirationTime: null,
                keys: {
                    p256dh: body.subscribe,
                    auth: "authToken"
                }
            },
            JSON.stringify({ message: "🚨 Baby is crying!" })
        );

        res.status(200).json({ success: true });
    } catch (e) {
        res.status(500).json({ error: e.toString() });
    }
}
