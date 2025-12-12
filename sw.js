self.addEventListener("push", event => {
    const data = event.data.json();

    self.registration.showNotification("Baby Monitor Alert", {
        body: data.message,
        icon: "https://cdn-icons-png.flaticon.com/512/3076/3076048.png"
    });
});
