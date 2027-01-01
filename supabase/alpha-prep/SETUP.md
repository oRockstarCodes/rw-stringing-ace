# Alpha Prep: connecting the dashboard

Until these steps are done, the live site shows no intake form and no "Tutor sign in" link.
On your own computer, `npm run dev` without keys opens a demo with made-up data at
`/alpha-prep/dashboard`.

## Once

1. At supabase.com, create a **new** free project (not the stringing one). Choose a Canadian region.
2. SQL Editor: paste all of `001_schema.sql` and run it once, then do the same with
   `002_calendar.sql` and `003_goals_and_payout_check.sql`, in that order. The dashboard needs all
   three, even before you set up invites.
3. Authentication settings: turn **off** "Allow new users to sign up".
4. Authentication > Users > Add user: create your own login (email and password).
5. SQL Editor, with your email and name:

       update public.profiles set role = 'admin', active = true, full_name = 'Your Name'
       where email = 'you@example.com';

6. Project settings > API: copy the Project URL and the **anon / publishable** key.
   Never use the `service_role` or secret key on the website.
7. Put them in `.env.local` on your computer and in Cloudflare Pages
   (Settings > Variables and Secrets), then redeploy:

       VITE_AP_SUPABASE_URL=https://xxxx.supabase.co
       VITE_AP_SUPABASE_ANON_KEY=...

8. Send yourself a test inquiry from the live site and check it appears under Inquiries.

## Automatic calendar and Meet invites

Booking a lesson emails a Google Calendar invite with a Meet link to the tutor, the parent and
the student (if you have added their email), within about 5 minutes. Changing the time updates
it; cancelling or deleting removes it.

1. Check that `002_calendar.sql` has been run (step 2 above).
2. Make up a long random password for the script (a password manager can generate one). Run this
   with your password in place of the capitals, then clear it from the editor:

       insert into public.calendar_secret (secret_sha256) values (sha256(convert_to('YOUR-LONG-PASSWORD', 'UTF8')))
       on conflict (id) do update set secret_sha256 = excluded.secret_sha256;

3. Sign in to Google as **tutoringalphaprep@gmail.com**, open script.google.com, make a new
   project and replace its code with `calendar-sync.gs`.
4. In the editor, next to **Services** click +, choose **Google Calendar API** and add it.
5. Project Settings > Script Properties, add:
   - `SUPABASE_URL`: the Project URL
   - `SUPABASE_KEY`: the anon / publishable key
   - `SYNC_SECRET`: the password from step 2
6. Back in the editor, choose the function `install` and press Run. Google asks you to allow
   the script; it may warn that the app is unverified, because it is your own private script.
7. Book a test lesson for a student whose emails are yours, and check the invite arrives.

If an invite fails, the lesson shows why. The script's Executions page has the details.

Worth knowing:

- Students should join Meet from the address that was invited. Anyone else has to be let in by
  the Alpha Prep account, which the tutor is not.
- With a free Google account, calls of three or more people stop at 60 minutes (for example
  when a parent sits in).
- Each lesson is its own invite, so booking 20 weeks sends 20 emails to each guest.

## Each new tutor

Create their login under Authentication > Users, then switch them on in the dashboard under
Tutors. Ask them to change their password under Account. To remove a tutor, switch them off
there: they lose access at once and their history stays.

## Day to day

- Intake form > Inquiries > "Enrol as student".
- Students: add a course (tutor, hourly rate, tutor's share, Meet link, Drive folder link).
- Lessons: book, then mark completed. Completing a lesson is what charges it.
- Money: record payments; "Mark these dates as paid" after you have paid a tutor.
- Reports: progress, invoice, pay statement, business summary. Print or save as PDF.

Sharing Drive folders and inviting people to Meet or Calendar is still done in Google.

## Worth knowing

- One student per lesson. No tax is calculated.
- Invites go one way: moving an event inside Google Calendar does not change the dashboard.
- This holds children's information. Check Supabase's current free-plan limits (backups, and
  pausing of idle projects), and export the tables now and then.
- The form has only a simple bot trap. If spam arrives, add a captcha.

## Checking the rules

    node scripts/test-alpha-db.mjs
    node scripts/test-alpha-calendar.mjs
