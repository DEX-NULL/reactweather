export function getTime(timezone) {
    return new Date().toLocaleTimeString('ru-Ru', {
        timeZone: timezone,
        timeStyle: 'short',
        }
    )
}