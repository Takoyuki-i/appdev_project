# Database Schema — CSPC Event Management System

Database engine: **MySQL / MariaDB** (`InnoDB`, `utf8mb4`)  
Schema source: `database/event_managementdb.sql`

| Table.column | Type | Purpose | Required | Retention |
| --- | --- | --- | --- | --- |
| `accounts.accountId` | `INT(11)` (PK, AUTO_INCREMENT) | Unique identifier for a user account | Yes | Until account deletion |
| `accounts.firstName` | `VARCHAR(50)` | User's first name | Yes | Until account deletion |
| `accounts.lastName` | `VARCHAR(50)` | User's last name | Yes | Until account deletion |
| `accounts.passwordHash` | `VARCHAR(255)` | bcrypt-hashed account password | Yes | Until account deletion |
| `accounts.email` | `VARCHAR(100)` (UNIQUE) | Login identity and contact email | Yes | Until account deletion |
| `admin.adminID` | `INT(11)` (PK, AUTO_INCREMENT) | Unique identifier for an administrator account | Yes | Until admin removal |
| `admin.adminnumber` | `VARCHAR(50)` (UNIQUE) | Administrator login number/ID | Yes | Until admin removal |
| `admin.adminpasswordHash` | `VARCHAR(255)` | bcrypt-hashed administrator password | Yes | Until admin removal |
| `departments.departmentId` | `INT(11)` (PK, AUTO_INCREMENT) | Unique identifier for a campus department | Yes | Permanent reference |
| `departments.departmentName` | `VARCHAR(100)` | Full name of the college/department | Yes | Permanent reference |
| `departments.departmentCode` | `VARCHAR(20)` (UNIQUE) | Short department code (e.g., `CCS`, `CEA`) | Yes | Permanent reference |
| `eventorganizer.organizerId` | `INT(11)` (PK, AUTO_INCREMENT) | Unique identifier for an event organizer record | Yes | Until organizer removal |
| `eventorganizer.organizerFname` | `VARCHAR(50)` | Organizer's first name | Yes | Until organizer removal |
| `eventorganizer.organizerLname` | `VARCHAR(50)` | Organizer's last name | Yes | Until organizer removal |
| `events.eventId` | `INT(11)` (PK, AUTO_INCREMENT) | Unique identifier for a submitted event | Yes | Academic year + archive |
| `events.eventName` | `VARCHAR(100)` | Title/name of the campus event | Yes | Academic year + archive |
| `events.description` | `TEXT` | Detailed description of the event | Yes | Academic year + archive |
| `events.headId` | `INT(11)` (FK → `accounts.accountId`) | Account ID of the event head | Yes | Academic year + archive |
| `events.coHeadId` | `INT(11)` (FK → `accounts.accountId`) | Account ID of the optional co-head | No | Academic year + archive |
| `events.organizers` | `TEXT` | Additional organizer names/notes | No | Academic year + archive |
| `events.eventDate` | `DATE` | Scheduled start date of the event | Yes | Academic year + archive |
| `events.startTime` | `TIME` | Scheduled start time | Yes | Academic year + archive |
| `events.endTime` | `TIME` | Scheduled end time | Yes | Academic year + archive |
| `events.venueId` | `INT(11)` (FK → `venues.venueId`) | Selected campus venue | Yes | Academic year + archive |
| `events.eventScope` | `VARCHAR(20)` | Event scope (e.g., `Campus-wide`, `Department-specific`) | Yes | Academic year + archive |
| `events.departmentId` | `INT(11)` (FK → `departments.departmentId`) | Associated department (nullable for campus-wide events) | No | Academic year + archive |
| `events.createdAt` | `DATETIME` (default `current_timestamp()`) | Timestamp when the event record was created | Yes | Academic year + archive |
| `events.approvalStatus` | `ENUM('pending','approved','rejected','cancelled')` (default `'pending'`) | Current administrative review status | Yes | Academic year + archive |
| `events.duration` | `INT(11)` (default `1`) | Event duration (in days) | Yes | Academic year + archive |
| `venues.venueId` | `INT(11)` (PK, AUTO_INCREMENT) | Unique identifier for a campus venue | Yes | Permanent reference |
| `venues.venueName` | `VARCHAR(100)` | Name of the venue (e.g., `Gymnasium`, `Auditorium`) | Yes | Permanent reference |
| `venues.venueStatus` | `VARCHAR(20)` (default `'available'`) | Availability status of the venue | Yes | Permanent reference |
| `sessions.session_id` | `VARCHAR(128)` (PK) | Session token identifier (managed by `express-mysql-session`) | Yes | Until expiration / logout |
| `sessions.expires` | `INT UNSIGNED` | Unix expiration timestamp for the session | Yes | Until expiration / logout |
| `sessions.data` | `MEDIUMTEXT` | Serialized Express session payload | No | Until expiration / logout |

## Foreign Key Relationships
- `events.headId` → `accounts.accountId`
- `events.coHeadId` → `accounts.accountId`
- `events.venueId` → `venues.venueId`
- `events.departmentId` → `departments.departmentId`