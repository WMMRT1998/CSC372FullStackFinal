async function Temperature() {
    const high = await getDailyHigh();

    let breakMessage;

    if (high > 90) {
        breakMessage = "30-minute breaks required";
    } else {
        breakMessage = "Normal breaks";
    }

    return (
        <div>{breakMessage}</div>
    )
}

async function getDailyHigh() {
    const response = await fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=35.71&longitude=-79.81&daily=temperature_2m_max&temperature_unit=fahrenheit&timezone=America%2FNew_York&forecast_days=1"
    );

    const data = await response.json();

    return data.daily.temperature_2m_max[0];
}

export default Temperature;