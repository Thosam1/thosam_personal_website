const LATITUDE = 47.37;
const LONGITUDE = 8.54;

const rad = (degrees: number) => (degrees * Math.PI) / 180;

/** True while the sun is up in Zurich. Low-precision formula of the Astronomical Almanac, right to about a minute. */
export function isDayInZurich(date: Date): boolean {
    const days = date.getTime() / 86_400_000 - 10957.5; // since 1 January 2000, 12:00 UTC
    const anomaly = rad(357.528 + 0.9856003 * days);
    const longitude = rad(280.46 + 0.9856474 * days + 1.915 * Math.sin(anomaly) + 0.02 * Math.sin(2 * anomaly));
    const tilt = rad(23.439);
    const rightAscension = Math.atan2(Math.cos(tilt) * Math.sin(longitude), Math.cos(longitude));
    const declination = Math.asin(Math.sin(tilt) * Math.sin(longitude));
    const hourAngle = rad((18.697374558 + 24.06570982441908 * days) * 15 + LONGITUDE) - rightAscension;
    const sinHeight =
        Math.sin(rad(LATITUDE)) * Math.sin(declination) +
        Math.cos(rad(LATITUDE)) * Math.cos(declination) * Math.cos(hourAngle);
    return sinHeight > Math.sin(rad(-0.833)); // the top edge of the sun touches the horizon
}
