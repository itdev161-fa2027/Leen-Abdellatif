# Final Project Plan

## Milestone 1: Plan

Path: B - Two Medium Enhancements

### Enhancement 1: Markdown Support

**What the user will see:**

Users will be able to write blog posts using Markdown formatting, including headings, bold and italic text, lists, links, and code blocks. They will also see a preview of their formatted post before publishing it. Published posts will display the formatting correctly.

**Back-end changes:**

None. The existing post body field will store Markdown as plain text.

**Front-end changes:**

- Update PostDetail.jsx to display formatted Markdown using react-markdown.
- Update PostForm.jsx to include a Markdown preview.
- Update PostCard.jsx to display readable text without Markdown symbols.
- Update the CSS files to style headings, lists, links, and code blocks.

**New packages:**

- react-markdown
- remark-gfm
- remove-markdown

**What I will test:**

- Headings, bold text, italic text, and links display correctly.
- Ordered and unordered lists display correctly.
- Code blocks appear in a monospace font.
- The Markdown preview matches the published post.
- HTML entered by users does not execute.
- Post cards show readable previews without Markdown symbols.

### Enhancement 2: Post Categories

**What the user will see:**

Users will be able to choose a category when creating or editing a blog post. Categories such as Technology, Lifestyle, and Tutorial will appear on each post. Visitors will be able to filter posts by category on the home page.

**Back-end changes:**

- Add a category field to the Post model using a fixed enum.
- Add category validation to the POST and PUT post routes in server.js.
- Update GET /api/posts to accept a category query parameter.
- Give existing posts a default category of General.

**Front-end changes:**

- Add a category dropdown to PostForm.jsx.
- Display categories in PostCard.jsx and PostDetail.jsx.
- Add a category filter to Home.jsx.
- Update getPosts in api.js to send the selected category.
- Update CSS files for the category labels and filter.

**New packages:**

None.

**What I will test:**

- A category can be selected when creating a post.
- A category can be changed when editing a post.
- Categories display correctly on post cards and post pages.
- Filtering shows only posts from the selected category.
- The All option displays every post.
- Invalid categories are rejected by the server.
- Posts created before the enhancement still display correctly.

### Task List

1. Review the existing blog application and prepare the final-project branch - Week 1.
2. Create the project plan and select enhancements - Week 1.
3. Install Markdown packages and update PostDetail.jsx - Week 2.
4. Add a Markdown preview to PostForm.jsx - Week 2.
5. Update PostCard.jsx and Markdown CSS styling - Week 2.
6. Add the category field to the Post model - Week 2.
7. Update server routes to validate and filter categories - Week 3.
8. Add category selection to PostForm.jsx - Week 3.
9. Display categories and add filtering to Home.jsx - Week 3.
10. Test both enhancements and existing blog features - Week 4.
11. Update README.md and record the demonstration video - Week 4.
12. Push final changes and merge final-project into main - Week 4.

### Questions or Risks

One possible challenge is making sure Markdown formatting displays correctly without allowing unsafe HTML. I will follow the react-markdown documentation and test different formatting examples.

Another challenge is handling older posts that do not have a category. I plan to use General as the default category and test existing posts to make sure they still display.

I will also check that the new features do not break the existing registration, login, and post CRUD operations.

## Milestone 2: Progress

**Task status:**

1. Review the existing blog application and prepare the final-project branch - done.
2. Create the project plan and select enhancements - done.
3. Install Markdown packages and update PostDetail.jsx - done.
4. Add a Markdown preview to PostForm.jsx - not started.
5. Update PostCard.jsx and Markdown CSS styling - not started.
6. Add the category field to the Post model - not started.
7. Update server routes to validate and filter categories - not started.
8. Add category selection to PostForm.jsx - not started.
9. Display categories and add filtering to Home.jsx - not started.
10. Test both enhancements and existing blog features - in progress.
11. Update README.md and record the demonstration video - not started.
12. Push final changes and merge final-project into main - not started.

**What works now:**

- The initial plan is on the `final-project` branch in the commit `Add final project plan` (`5acbac0`).
- The post detail page displays Markdown headings, bold text, italic text, and bulleted lists. I tested a published post in Safari while signed in and in a private window. The Edit Post and Delete Post buttons were hidden as a visitor. This change was pushed in the commit `Add Markdown rendering to post details` (`0d3be52`).

**Changes to the plan:**

I moved the Markdown form preview, post card updates, and category work to the final project week. I focused first on getting Markdown to render on the post detail page and verifying it in the browser.

**Problems:**

The client build failed because Vite could not resolve `jwt-decode`. I installed the dependency in the client and reran `npm run build` successfully. The server also initially failed to connect to MongoDB Atlas. After restarting the server, I confirmed that the terminal displayed `Connected to MongoDB`.

**Remaining work:**

Add the Markdown preview, clean up the post card excerpts, and style the formatted content. Add the category field, server validation and filtering, and category controls and labels in the client. Verify that older posts appear under General. Finish testing both enhancements and the existing blog features, document the results, update the README, record the demo, and merge the finished branch.

## Final: Test Results

### Markdown Support

- Pass: Headings, bold text, italic text, and links display correctly.
- Pass: Ordered and unordered lists display correctly.
- Pass: Code blocks appear in a monospace font.
- Pass: The live preview matches the formatting on the saved post.
- Pass: The HTML entered in the test post appears as text and does not execute.
- Pass: Post cards show readable excerpts without Markdown symbols.

### Post Categories

- Pass: I selected Technology when creating a post and confirmed that it was saved.
- Pass: I edited the post, changed its category to Tutorial, and reopened the form to confirm the change.
- Pass: The category appears on the post card and the post detail page.
- Pass: The home page filter shows only posts from the selected category.
- Pass: Selecting All shows every post again.
- Pass: The server rejected a create request with an invalid category and returned HTTP 400.
- Pass: Older posts still display and appear under General.

### Existing Features and Build

- Pass: Registration, login, and logout work.
- Pass: A signed-in user can create, edit, and delete their own posts.
- Pass: A visitor can read a post without signing in. The Edit Post and Delete Post buttons are hidden.
- Pass: The client production build completed successfully.

**Known issues:** No functional issues were found during these tests. Vite reported a bundle-size warning, and the production build completed successfully.

## AI Usage

**Tools:** ChatGPT and Codex.

**What I used them for:** Planning the enhancements, drafting code for Markdown and post categories, tracing why the category was missing from the create request, and preparing test examples and documentation.

**How I checked the result:** I tested the Markdown preview, saved posts, category changes, home filters, and visitor access in Safari. I also tested registration, login, logout, and deletion. I sent a create request with an invalid category to verify server validation and ran the client production build.