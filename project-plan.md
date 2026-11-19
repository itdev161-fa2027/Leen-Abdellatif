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

## AI Usage

**Tools:** ChatGPT

**What I used them for:**

- Understanding the final project requirements and comparing enhancement options.
- Choosing two medium enhancements and organizing the project plan.
- Drafting the implementation tasks and testing checklist.

**How I checked the result:**

I compared the plan with the Final Project instructions and enhancement descriptions to make sure both selected enhancements meet Path B requirements. I will test each feature in the browser and review the code before submitting the completed project.
