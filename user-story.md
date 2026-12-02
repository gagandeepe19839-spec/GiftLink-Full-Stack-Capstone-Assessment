
# User Story: GiftLink

## Title
Register and Share Household Items

## User Story Template

**As a:** Gift giver or recipient

**I need:** A platform to list, browse, and search household items available for free.

**So that:** I can donate unused household items and help others reuse items instead of purchasing new ones.

## Details and Assumptions

- Users can register and log in to GiftLink.
- Users can list household items they want to give away.
- Users can browse available items.
- Users can search items by category.
- Users can view individual item details.
- Users need an account to access personalized features.
- Items are available free of cost.

## Acceptance Criteria

### Scenario 1: User Registration

**Given** a visitor is on the GiftLink registration page,

**When** the visitor enters valid registration details and submits the form,

**Then** the system creates a new user account successfully.

### Scenario 2: User Login

**Given** a registered user is on the login page,

**When** the user enters valid email and password,

**Then** the system authenticates the user and provides an access token.

### Scenario 3: Browse Available Gifts

**Given** a user opens the GiftLink home page,

**When** the user requests to view available gifts,

**Then** the system displays the list of available household items.

### Scenario 4: Search Gifts by Category

**Given** a user is viewing available gifts,

**When** the user selects or searches for a category,

**Then** the system displays items matching that category.

### Scenario 5: View Item Details

**Given** a user is viewing the list of available gifts,

**When** the user selects an individual item,

**Then** the system displays that item's details.

### Scenario 6: Update User Information

**Given** a registered user is logged in,

**When** the user submits updated profile information,

**Then** the system saves the updated information.

### Scenario 7: List a Household Item

**Given** a registered user is logged in,

**When** the user submits valid household item details,

**Then** the system adds the item to the available gifts collection.

### Scenario 8: Handle Invalid Login

**Given** a user is on the login page,

**When** the user enters incorrect login credentials,

**Then** the system displays an appropriate error message.
