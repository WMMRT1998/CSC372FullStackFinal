async function Temperature() {
    const high = await getDailyHigh();

    // Missing weather data must not crash the page or imply normal conditions.
    if (high === null) {
        return <div>Weather data unavailable. Check the temperature before determining breaks.</div>;
    }

    let breakMessage;

    if (high > 90) {
        breakMessage = "Temperature is " + high + "°F. 30-minute breaks required";
    } else {
        breakMessage = "Temperature is " + high + "°F. Normal breaks";
    }

    return (
        <div>{breakMessage}</div>
    )
}

async function getDailyHigh() {
    const response = await fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=35.7079&longitude=-79.8136&daily=temperature_2m_max&timezone=America%2FNew_York&temperature_unit=fahrenheit&forecast_days=1",
        { cache: "no-store" }
    );

    const data = await response.json();

    return data.daily.temperature_2m_max[0];
}

export default Temperature;
