import https from 'https'
import readline from 'readline';
const apiKey = '{apikey}';
const rl = readline.createInterface({
    input : process.stdin,
    output : process.stdout
})
const showWeather = () => {
   rl.question("Enter city to get weather information: ", (city) => {
    if (city) {
        fetchWeather(city);
    } else {
        console.log(" Please enter a valid city.");
        rl.close();
    }
});

}
const fetchWeather = (city) => {
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

    https.get(url, (response) => {
        let data = "";

        response.on("data", (chunk) => {
            data += chunk;
        });

        response.on("end", () => {
            try {
                const weatherData = JSON.parse(data);

                if (weatherData.error) {
                    console.log(" Error:", weatherData.error.message);
                } else {
                    const location = weatherData.location.name;
                    const temp = weatherData.current.temp_c;
                    const condition = weatherData.current.condition.text;
                    console.log(`Weather in ${location}: ${temp}°C, ${condition}`);
                }
            } catch (err) {
                console.error(" Failed to fetch api");
            }
            rl.close();
        });
    })
};

showWeather();
