## Student Information

- Ishtiak Mahmood
- ID: B220102002
- Department of ICT, Session 22-23

# QuickPassGen

The project is a Modern Password Generator built using vanilla frontend technologies.

## User Interface (HTML/CSS)

A clean, modern, centralized "Crimson" card container overlaid on a black background.

A dynamic result display area using a semi-translucent background, featuring a text readout using a `<span>` and an absolute-positioned copy button with a Font Awesome clipboard icon.

A control panel layout called "Settings" using flexbox with `space-between` alignment for input configurations.

Configurations include a numeric password length limiter restricted between 6 and 20 characters through HTML attributes, and 4 default-checked options for character types.

A large prominent "Generate Password" execution button at the bottom.

## Logic & Architecture (JavaScript)

Uses DOM manipulation with `document.getElementById` to read configuration elements and output text.

Character generation relies on `String.fromCharCode` and standard ASCII character ranges:

- Lowercase: `String.fromCharCode(Math.floor(Math.random() * 26) + 97)` 
- Uppercase: `String.fromCharCode(Math.floor(Math.random() * 26) + 65)` 
- Numbers: `String.fromCharCode(Math.floor(Math.random() * 10) + 48)` 
- Symbols: handled manually using a filtered string literal containing standard keyboard symbols `(!@#$%^&*(){}[]=<>/,.)` to keep the generated values easy to type and copy.

An algorithmic object map (`randomGenerators`) indexes these generation techniques.

The password length is rigidly managed by looping over the selected configurations and applying `.slice(0, length)` to fit the required bounds.

## Clipboard Functionality

The project sets up the UI structure for copying the password to the clipboard, with `navigator.clipboard.writeText()` used to complete the copy action.

## Files Used

- `index.html` for the structure and external Font Awesome link.
- `styles.css` for the layout and visual styling.
- `script.js` for the password generation and clipboard behavior.
