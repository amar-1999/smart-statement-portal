export const greetings = () => {
    const currentTime = new Date().getHours();
    let greeting = "";
    if (currentTime < 12) {
        greeting = "Good Morning";
    } else if (currentTime < 17) {
        greeting = "Good Afternoon";
    } else {
        greeting = "Good Evening";
    }
    return greeting
}