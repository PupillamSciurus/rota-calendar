# Rota Calendar Generator

This tool generates a repeating 16-week shift rota and allows users to:

- Preview the first full 16-week cycle
- Download a recurring `.ics` calendar file
- Import the rota into Google Calendar, Outlook, or Apple Calendar

## How it works

1. Select a **Sunday start date** (this anchors the 16-week cycle)
2. Preview the rota weeks 1–16
3. Download the `.ics` file
4. Import it into your calendar application

## Shift Structure

- **Weeks 1–4**: Day shifts (WTF)
- **Weeks 5–8**: Day shifts (SMT)
- **Weeks 9–12**: Night shifts (WTF)
- **Weeks 13–16**: Night shifts (SMT)

- Day shifts: 07:00–19:00
- Night shifts: 19:00–07:00
- Repeats every 16 weeks indefinitely
- Timezone: Europe/London

## Hosting

This site is hosted using **GitHub Pages**.

## Disclaimer

Always verify your rota after importing into a calendar.
