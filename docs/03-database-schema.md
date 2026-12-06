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