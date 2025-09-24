const express = require ("express")
const app = express();

const assumptions = {
    awakeHours: 16,
    blinksPerMin: 15,
    heartRate: 70,
    breathsPerMin: 12,
    stepsPerDay: 7000,
    sleepHours: 8,
    dreamsPerNight: 4,
};

function calculateFacts(birthDate) {
    const currentDate = new Date();

    const diffMilliseconds = currentDate.getTime() - birthDate.getTime();
    const totalSeconds = Math.floor(diffMilliseconds / 1000);
    const totalMinutes = totalSeconds / 60;
    const totalHours = totalMinutes / 60;
    const totalDays = totalHours / 24;
    const totalYears = (totalDays / 365.2425).toFixed(1);

    const {
        awakeHours,
        blinksPerMin,
        heartRate,
        breathsPerMin,
        stepsPerDay,
        sleepHours,
        dreamsPerNight
    } = assumptions;

    const awakeMinutes = totalMinutes * (awakeHours / 24);

    const blinkCount = Math.floor(awakeMinutes * blinksPerMin);
    const heartbeatCount = Math.floor(totalMinutes * heartRate);
    const breathCount = Math.floor(totalMinutes * breathsPerMin);
    const stepCount = Math.floor(totalDays * stepsPerDay);
    const sleepHourCount = Math.floor(totalDays * sleepHours);
    const dreamCount = Math.floor(totalDays * dreamsPerNight);

    return {
        years: totalYears,
        seconds: totalSeconds,
        blinks: blinkCount,
        heartBeats: heartbeatCount,
        breaths: breathCount,
        steps: stepCount,
        sleepHours: sleepHourCount,
        dreams: dreamCount,
        now: currentDate.toISOString()
    };
}


app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

app.get("/facts", (req, res) => {
    const {dateOfBirth} = req.query;

    const birthDate = new Date(dateOfBirth);
    const timeNow = new Date();

    if(birthDate > timeNow) {
        return res.status(400).send({ error: "datoen skal ligge i fortiden"});
    }

    const facts = calculateFacts(birthDate);
    res.send({ data: dateOfBirth, ...facts})
    
});







const PORT = 8080;
app.listen(PORT, () => {
    console.log("Server is running on port:", PORT);
});
