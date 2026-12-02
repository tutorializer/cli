/* Copyright 2026 Tutorializer LLC */

// How the page the browser lands on after `tutorializer login` names this
// product. `colorPrimary` is `@tutorializer/shared/colorPrimary`, copied
// because a published CLI cannot depend on that private package;
// shell/__tests__/cliCallbackBrandFleet.test.js keeps the two in step.
export default { productName: 'Tutorializer', colorPrimary: '#5530A6' }
