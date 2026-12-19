# Umoja Community — Core Design Document

## 1. User Stories
1. **As a visitor**, I want to browse a list of available communities so I can discover groups that match my interests.
2. **As a visitor**, I want to search communities by name so I can quickly find a specific group.
3. **As a visitor**, I want to view the details of a single community so I can learn about its purpose and type before joining.
4. **As a user**, I want to create a new community with a name, description, and type so I can organize people around a shared goal.
5. **As a community member**, I want to view announcements, events, and discussions inside my community so I can stay engaged.
6. **As a community admin**, I want to manage community details and moderate members so the group stays safe and organized.

## 2. Roles
* **Admin:** Full control over a community—can update community details, post official announcements, schedule events, and manage or remove members.
* **Member:** Standard participant—can view community content, participate in discussions, RSVP to events, and leave the community.

## 3. Entities

### 1. `Community`
* `id` (`string`): Unique identifier
* `name` (`string`): Display name of the community
* `description` (`string`): Summary of the community's purpose
* `type` (`string`): Category or visibility type (e.g., `"public"`, `"private"`, `"tech"`, `"neighborhood"`)
* `createdAt` (`Date`): Timestamp when the community was created

### 2. `User`
* `id` (`string`): Unique identifier
* `name` (`string`): Full name of the user
* `email` (`string`): Unique email address
* `passwordHash` (`string`): Hashed password credential
* `createdAt` (`Date`): Account registration timestamp

### 3. `Membership`
* `id` (`string`): Unique identifier
* `userId` (`string`): Reference to `User.id`
* `communityId` (`string`): Reference to `Community.id`
* `role` (`'Admin' | 'Member'`): Role assigned to the user within that community
* `joinedAt` (`Date`): Timestamp when the user joined

### 4. `Post`
* `id` (`string`): Unique identifier
* `communityId` (`string`): Reference to `Community.id`
* `authorId` (`string`): Reference to `User.id`
* `title` (`string`): Post headline
* `content` (`string`): Body text of the post
* `createdAt` (`Date`): Timestamp when the post was published

### 5. `Event`
* `id` (`string`): Unique identifier
* `communityId` (`string`): Reference to `Community.id`
* `organizerId` (`string`): Reference to `User.id`
* `title` (`string`): Event name
* `location` (`string`): Physical venue or online link
* `startsAt` (`Date`): Scheduled date and time

## 4. API

| Method | Endpoint | Query / Body | Success Status | Description |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/communities` | Optional `?search=<term>` | `200 OK` | Returns all communities, optionally filtered by `name` (case-insensitive) |
| `GET` | `/api/communities/:id` | Route param `id` | `200 OK` | Returns a single community by `id`, or `404 Not Found` if missing |
| `POST` | `/api/communities` | JSON `{ name, description, type }` | `201 Created` | Creates a new community and returns the created object |
