async function Temperature() {
    const high = await getDailyHigh();

    // Missing weather data must not crash the page or imply normal conditions.
    if (high === null) {
        return <div>Weather data unavailable. Check the temperature before determining breaks.</div>;
    }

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
    try {
        const response = await fetch(
            "https://api.open-meteo.com/v1/forecast?latitude=35.7079&longitude=-79.8136&daily=temperature_2m_max&timezone=America%2FNew_York&temperature_unit=fahrenheit",
            { signal: AbortSignal.timeout(10000) }
        );

        if (!response.ok) {
            throw new Error(`Weather API returned HTTP ${response.status}`);
        }
        const data = await response.json();
        const high = data?.daily?.temperature_2m_max?.[0];

        
        return high;
    } catch (error) {
        console.error('Unable to load daily high:', error.message);
        return null;
    }
}

export default Temperature;
