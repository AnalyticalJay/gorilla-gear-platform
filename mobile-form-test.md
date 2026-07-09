# Mobile Form Interaction Testing Guide

## Test Environment
- Viewport: 375x812 (iPhone 12/13 size)
- Browser: Chromium
- Focus: Input fields, keyboard appearance, form usability

## Test Cases

### 1. Registration Form - Personal Details Step
**Location:** `/register`

**Test Steps:**
1. Navigate to registration page on mobile
2. Click on "First Name" input field
3. Observe: Input focus state, cursor appearance, keyboard type
4. Type: "John"
5. Observe: Text input, character display, field highlighting
6. Tab/swipe to next field
7. Verify: Focus transitions smoothly, keyboard changes appropriately

**Expected Results:**
- Input field shows focus ring/border
- Text cursor is visible
- Keyboard appears (text input type)
- Field is scrolled into view if needed
- Focus state is clearly visible

### 2. Email Input Field
**Location:** `/register`

**Test Steps:**
1. Click on "Email" input field
2. Observe: Keyboard type (should be email keyboard)
3. Type: "test@example.com"
4. Verify: Email-specific keyboard appears (@ symbol, .com suggestions)

**Expected Results:**
- Email keyboard with @ and . symbols visible
- Input accepts email format
- Field shows validation feedback

### 3. Phone Number Input
**Location:** `/register`

**Test Steps:**
1. Click on "Phone" input field
2. Observe: Keyboard type (should be numeric)
3. Type: "27123456789"
4. Verify: Numeric keyboard appears

**Expected Results:**
- Numeric keyboard with dial pad
- Phone input accepts numbers
- Proper formatting (if applicable)

### 4. Quote Builder Form
**Location:** `/quote-builder`

**Test Steps:**
1. Navigate to quote builder
2. Interact with quantity input fields
3. Test number input focus and keyboard
4. Test select dropdowns on mobile
5. Verify: Touch targets are adequate (44x44px minimum)

**Expected Results:**
- Number keyboard appears for quantity fields
- Dropdowns open in mobile-friendly manner
- Touch targets are easily tappable
- No horizontal scrolling needed

### 5. Payment Form
**Location:** `/payment`

**Test Steps:**
1. Navigate to payment details page
2. Test reference number input
3. Test amount input field
4. Test file upload button
5. Verify: All inputs are accessible and properly focused

**Expected Results:**
- Input fields show clear focus states
- Numeric keyboard for amount field
- File upload picker opens on mobile
- Form is scrollable without overflow

### 6. Form Validation on Mobile
**Test Steps:**
1. Try to submit form with empty required fields
2. Observe: Error message display and positioning
3. Verify: Error messages don't overlap inputs
4. Test: Error message visibility and readability

**Expected Results:**
- Error messages appear inline or above inputs
- Messages are readable and not cut off
- User can easily identify which field has error
- Error state is clearly visible

### 7. Keyboard Dismissal
**Test Steps:**
1. Fill out form field
2. Tap outside input to dismiss keyboard
3. Verify: Keyboard closes properly
4. Check: Form remains in proper position
5. Verify: No content is hidden behind keyboard

**Expected Results:**
- Keyboard dismisses when tapping outside
- Page doesn't jump or shift unexpectedly
- All form content remains visible
- Can scroll to see all fields

### 8. Multi-Step Form Navigation
**Location:** `/register` (3-step form)

**Test Steps:**
1. Complete step 1 on mobile
2. Tap "Next" button
3. Verify: Smooth transition to step 2
4. Test: Back button works properly
5. Verify: Form data persists between steps

**Expected Results:**
- Navigation buttons are touch-friendly
- Steps transition smoothly
- No layout shift or jumping
- Form data is preserved
- Progress indicator is visible

### 9. Textarea Input (if applicable)
**Test Steps:**
1. Find textarea field (e.g., address, notes)
2. Click to focus
3. Observe: Keyboard type and behavior
4. Type multi-line text
5. Verify: Text wraps properly

**Expected Results:**
- Textarea shows focus state
- Keyboard allows multi-line input
- Text wraps within field
- Field expands if needed
- No horizontal scrolling

### 10. Checkbox and Radio Buttons
**Test Steps:**
1. Find checkbox/radio elements
2. Tap to toggle
3. Verify: Touch target is adequate
4. Observe: Visual feedback on tap
5. Check: State changes are clear

**Expected Results:**
- Touch targets are at least 44x44px
- Visual feedback on tap (ripple, color change)
- State change is immediate and clear
- No accidental double-taps needed

## Accessibility Checks

- [ ] All form inputs have visible labels
- [ ] Focus indicators are clearly visible
- [ ] Touch targets are at least 44x44px
- [ ] Color is not the only indicator of state
- [ ] Error messages are associated with inputs
- [ ] Form can be completed without zooming
- [ ] Keyboard navigation works (Tab key)
- [ ] No content hidden behind keyboard

## Performance Checks

- [ ] Form loads quickly on mobile
- [ ] No lag when typing in inputs
- [ ] Smooth transitions between steps
- [ ] No layout shift (CLS - Cumulative Layout Shift)
- [ ] Keyboard appears/disappears smoothly

## Notes

Document any issues found:
- Input field issues
- Keyboard type problems
- Focus state visibility
- Touch target sizing
- Form validation issues
- Accessibility concerns
- Performance problems
