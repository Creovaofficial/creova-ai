CREOVA AI — UPGRADE PREVIEW FILES

WHAT IS INCLUDED
- index.html: refreshed public landing page
- style.css and script.js: visual styling and simple navigation
- login.html: customer login page design placeholder
- founder-login.html: private founder login design placeholder
- founder-dashboard-preview.html: owner dashboard visual preview

IMPORTANT SECURITY NOTE
These pages are NOT a complete live platform yet.
The customer login and founder login are deliberately disabled. The founder dashboard preview is not protected by authentication. Do not publish it as a real private dashboard or enter passwords into these pages.

A real secure launch still requires:
1. Create a Supabase project (or another trusted authentication/backend provider).
2. Configure email/password authentication and email verification.
3. Create a server-controlled user profile/role table with Row Level Security.
4. Assign the founder role only to the verified owner account from the trusted backend/admin environment.
5. Protect every founder API and database query server-side. Hiding a page or using a secret URL is not security.
6. Connect AI through a server-side function with API keys stored as environment variables.
7. Connect Paystack using server-side initialization and signed webhook verification. Never expose Paystack secret keys in browser code.
8. Test all flows before live payments.

UPLOAD
Upload the files from this folder into the root of the existing GitHub repository, replacing the existing index.html, style.css and script.js. Add the new HTML files too. Ensure the stylesheet filename is exactly style.css (not styles.css).

FOUNDER PREVIEW
The founder page design is founder-dashboard-preview.html. It is only a visual preview. The actual founder login and access controls will be configured in the next backend stage. Do not create or use a password yet.

NO BANK DETAILS NEEDED NOW
Do not send bank account numbers, BVN, OTPs, passwords, or Paystack secret keys in ChatGPT. Bank settlement can be added later directly inside your approved Paystack account.
