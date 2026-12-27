
function generateCaption() {
    const topic = document.getElementById("topic").value.trim();
    const result = document.getElementById("result");

    if (topic === "") {
        result.innerHTML = "Please enter a brand or topic first!";
        return;
    }

    const captions = [
        `Make every moment special with ${topic}! ✨ Discover something amazing today.`,
        `Your style, your story, your ${topic}! 🚀 Be different. Be creative.`,
        `Looking for something fresh? ${topic} is here to inspire you! 💡`,
        `Create more. Dream bigger. Experience ${topic}! 🌟`
    ];

    const randomCaption = captions[
        Math.floor(Math.random() * captions.length)
    ];

    result.innerHTML = `
        <h3>Your Generated Caption</h3>
        <p id="captionText">${randomCaption}</p>
        <br>
        <button onclick="copyCaption()">Copy Caption</button>
    `;
}

function copyCaption() {
    const caption = document.getElementById("captionText").innerText;

    navigator.clipboard.writeText(caption)
        .then(() => {
            alert("Caption copied successfully!");
        })
        .catch(() => {
            alert("Unable to copy. Please copy manually.");
        });
}
