# DECO7250 BFRB Companion App Prototype

This project is a static HTML/CSS/JavaScript prototype for a BFRB companion app concept. It is intended for demonstration and assessment purposes, so the main goal is to allow the marker to view and interact with the designed screens easily.

## How to Run

No installation is required.

1. Download or open this project folder.
2. Open `index.html` directly in a web browser, such as Chrome, Safari, or Edge.
3. The prototype will load as a mobile app mockup.

Recommended browser: Chrome.

## Files

- `index.html`  
  Contains the structure for all prototype screens. Each screen is built as a section inside the same mobile app frame.

- `styles.css`  
  Contains all visual styling, including layout, colours, cards, charts, buttons, navigation, and screen-specific styling.

- `app.js`  
  Contains the simple interaction logic, including switching between screens, opening and closing the detection modal, and returning from the Settings page.

- `icon/`  
  Contains the navigation icons used in the bottom navigation bar.

- `image/`  
  Contains visual assets used in the prototype, such as the substitute action illustration and yoga/meditation illustration.

## Prototype Interaction Guide

- On the Home screen, click `Today’s Episodes` to open the behaviour detection popup.
- In the popup, click `View Details` to view the behaviour detection detail screen.
- On the detail screen, click `Try Substitute Action` to view the substitute action screen.
- On the Home screen, click `Read more` beside `Today’s Episodes` to view Today’s Summary.
- Click `Reports` in the bottom navigation to view the Weekly Report.
- On the Weekly Report screen, click the chart card to view the trigger analysis screen.
- Click `Settings` in the bottom navigation to view the Settings screen.
- On the Settings screen, click `Save Settings` to view the Settings Saved confirmation screen.

## Notes

This is a front-end prototype only. It does not store real data, connect to a backend, or use real sensor detection. The values shown in the interface are sample data used to demonstrate the intended user experience.
