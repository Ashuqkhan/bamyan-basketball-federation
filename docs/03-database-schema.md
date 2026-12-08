# Database Schema

Database: Supabase (PostgreSQL)

## Tables
| Table | Purpose |
|---|---|
| teams | Teams with names in English, Dari, Pashto and a category |
| players | Players linked to a team |
| matches | Fixtures and results (home, away, date, venue, score, status) |
| news | Posts with title and body in three languages |
| registrations | Player, coach, referee and club sign-ups |
| inquiries | Contact and sponsorship messages |

## Security
- Row Level Security (RLS) is enabled on every table
- Public visitors can read teams, active players, matches and published news
- Public visitors can only insert into registrations and inquiries; they can never read them
- Only the publishable key is used in the website. The secret key is never used in site code.

## Design note
Multilingual content uses `_en`, `_fa` (Dari) and `_ps` (Pashto) columns.

## Admin access (added in Step 8)

### `admins` table
| Column | Type | Purpose |
|---|---|---|
| user_id | uuid (primary key) | Links to a user in Supabase Auth (`auth.users`) |

Only users listed in this table count as admins. Having a login is not enough: a person must also be added here.

### `is_admin()` function
A small database function that returns `true` if the logged-in user's id is in the `admins` table. It runs with `security definer` so it can read `admins` even though that table has no public access. All admin policies use it.

### Policies
| Table | Public visitors | Admins |
|---|---|---|
| news | Read published posts only | Full access (read, add, edit, delete, including drafts) |
| teams | Read | Full access |
| players | Read active players | Full access |
| matches | Read | Full access |
| registrations | Insert only (cannot read) | Full access |
| inquiries | Insert only (cannot read) | Full access |
| admins | No access | No direct access (checked through `is_admin()`) |

### Security notes
- Public sign-ups are turned off in Supabase Auth, so only accounts created by the project owner exist.
- Every admin server action re-checks `is_admin()` on the server before writing anything.
- The secret (service role) key is never used in the website code. Only the publishable key is.
- To add another admin: create the user in Supabase Auth, then insert their id into `admins`.