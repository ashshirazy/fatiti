const btn = document.getElementById('celebrateBtn');
const greeting = document.getElementById('greeting');

btn.addEventListener('click', () => {
    // Change the text
    greeting.innerText = "Enjoy Your Special Day! 🎂";
    
    // Simple alert or you could trigger a more complex confetti library
    alert("Sending virtual hugs and cake! 🎈🎉");
    
    // Add a little extra sparkle
    document.body.style.background = "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)";
    
    btn.style.display = 'none';
});

// Logic for falling emojis (Basic Confetti)
function createEmoji() {
    const emoji = document.createElement('div');
    const list = ['✨', '🎈', '🎉', '🍰', '💖'];
    emoji.innerText = list[Math.floor(Math.random() * list.length)];
    emoji.style.position = 'fixed';
    emoji.style.left = Math.random() * 100 + 'vw';
    emoji.style.top = '-50px';
    emoji.style.fontSize = Math.random() * 20 + 20 + 'px';
    emoji.style.transition = 'transform 3s linear';
    
    document.body.appendChild(emoji);

    setTimeout(() => {
        emoji.style.transform = `translateY(110vh) rotate(${Math.random() * 360}deg)`;
    }, 100);

    setTimeout(() => {
        emoji.remove();
    }, 4000);
}

// Start raining emojis every 500ms
setInterval(createEmoji, 500);