# Follow along from the beginning

NFunction is a collection of UI examples using React, TypeScript, Tailwind CSS v4, and Radix. It includes 40 basic components, 45 guided lessons, 108 complete examples, and 11 installable blocks. You do not need to understand every line at the beginning.

## 1. Start with a runnable ZIP

1. Open Input from the basic component directory. Change the name in the preview and check that the displayed value updates.
2. Click Download this step's runnable ZIP. The archive contains the original example, not the values entered in the preview.
3. Extract the entire ZIP into a new folder, then open the folder containing package.json in VS Code.
4. If Node.js is not installed, get it from https://nodejs.org/en/download. Node.js 22.13 or later is required; these instructions use 24.x.
5. Open Terminal → New Terminal in VS Code and run the following commands one line at a time.

    node --version
    npm.cmd install
    npm.cmd run dev

On macOS/Linux, use npm instead of npm.cmd. The ZIP has no lockfile, so use npm install for the first installation, not npm ci. Installation requires internet access. Open the Local URL shown in the terminal and leave the server running. If the default port is in use, the terminal shows another URL.

Success: the selected example's title and input appear. Stop the server with Ctrl+C in the terminal. Next time, run npm run dev without reinstalling packages.

## 2. Make your first edit: one title

Find const pageTitle = in src/App.tsx. Change only the quoted text to My project and save. When the browser title updates, editing is connected to the running screen. This page imports the example's entry component.

Next, read Make a change in README.md or Change this part on the site. The selected example is in src/components/examples/selected-example/. Find the specified file and text, make a small edit, and check the expected result. The site runs examples, explains them, and provides downloads; its code display is not an editor.

## 3. Basic components → small combinations → complete screens

1. Input: type some text and see how value and onChange connect the input to state.
2. Button: click to increase the counter.
3. Name and button: confirm the entered name with a button.
4. Registration form: test an empty name and missing consent, then retry a failed save without losing your input.
5. Team management: reuse the registration form to add, search, and delete team members.

Look up Radio, Checkbox, and Select in the basic component directory when needed. Each lesson is independent. Moving to another ZIP does not transfer code edits or entered values automatically. When building your own project, reuse the same basic UI and RegistrationForm.

## 4. What to change and where

| What to change | File to edit |
| --- | --- |
| Entry-page title | src/App.tsx |
| Text, form fields, and click behavior | Selected example TSX |
| Shared colors, fonts, spacing, corners, shadows, and control height | src/theme.css |
| Shared controls such as buttons and inputs | src/components/ui/ |
| Example data | Included JSON or initial values in TSX |

Design exercise: in src/theme.css, set --theme-primary-light to #1d4ed8 to turn default buttons blue. Set --theme-radius to 12px for rounder corners. See DESIGN-THEME.md in the source repository for details.

The selected TSX imports shared logic, frame, CSS, and JSON internally. Do not move only the entry TSX or rename files first. For an existing project, follow the installation, folder placement, theme import, and page integration steps in Add to an existing project. @/ is an alias for src/.

## 5. Troubleshooting checklist

- package.json not found: make sure the terminal is in the folder containing package.json.
- npm.ps1 blocked: use npm.cmd on Windows. You do not need to change security settings.
- node not found: install Node.js, then close and reopen the terminal.
- Cannot find module: extract the entire ZIP and make sure npm install completed.
- Blank screen: open the Local URL shown in the terminal. Do not open the HTML file directly.
- Changes not appearing: save the file and make sure the running project and the folder you are editing are the same.
- Unexpected colors or corners: select Default and Theme default in the gallery, then check for overrides in other CSS or individual props.

When reporting a problem, include the example name, command, error text, and edited file. Do not send passwords or tokens.

## 6. Use, modification, and distribution

The project's own code is MIT-licensed. Commercial use, modification, and redistribution are allowed while preserving the copyright and license notice in LICENSE. Also retain the third-party notices in SHADCN-LICENSE.md and THIRD-PARTY-NOTICES.md. External libraries retain their own license terms. This does not separately grant rights to product names or logos.

Runnable ZIP examples are learning samples. Some complete examples demonstrate browser storage but do not replace real APIs, authentication, authorization, payments, or server databases. Check each guide for reload persistence. Do not enter real accounts or personal data in the public gallery.

Supported stack: React, TypeScript, Tailwind v4, and Radix. When moving to Next.js or another framework, adapt paths, client boundaries, and global CSS configuration. Verification covers automated development/browser checks and independent-install exercises; it does not claim Safari, physical-device, assistive-technology, or actual novice-user research.

Provided as is. Suitability for a specific service and free maintenance are not guaranteed; see LICENSE for details. Report issues or request improvements from the project maintainer with the example name and reproduction steps.
