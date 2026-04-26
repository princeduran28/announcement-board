function postAnnouncement() {
    // Get input value
    let message = document.getElementById("messageInput").value;

    // Display it in outputBox
    document.getElementById("outputBox").innerText = message;
}