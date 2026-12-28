# Firebase setup

The app uses the Firebase project config in `src/firebase.js` with Firebase Authentication and Cloud Firestore.

## Console steps

1. In Firebase Console, open **Authentication → Sign-in method** and enable **Email/Password**.
2. Under **Authentication → Users**, create the admin email/password account. The sign-in form does not create public accounts.
3. Confirm the account UID is `Lrg7BRr9AjUKLihX7Td43k0TWyP2` (the allowlisted admin UID in `src/firebase.js` and the rules files).
4. In **Firestore → Rules**, publish the current contents of `firestore.rules` from this project.
5. In **Storage → Rules**, publish the current contents of `storage.rules`. The app stores uploaded product photos in Cloud Storage, limited to PNG/JPG/WebP images under 5 MB and the allowlisted admin UID.
6. Sign in at `/admin/sign-in`. On the first admin visit, the app seeds the `products` collection from the existing fragrance data if the collection is empty.

## Collections

- `products/{slug}` stores each catalog product. The storefront reads this collection in real time.
- `siteSettings/checkout` stores the WhatsApp number configured from the admin page.
- `contactMessages/{messageId}` stores contact form messages, which are visible in the admin inbox.

The rules allow public reads for product and checkout display data. Only the signed-in account whose UID matches the configured admin UID can write product and checkout settings.
