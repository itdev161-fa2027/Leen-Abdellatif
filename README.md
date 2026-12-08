# Blog Application

A full-stack blog built with React, Express, and MongoDB. Visitors can browse posts, and registered users can create, edit, and delete their own posts.

## Final Project Enhancement

### Enhancements Implemented

- Markdown Support
- Post Categories

### Video Demonstration

[Watch the final project demo](https://youtu.be/YCb1B5Z9Tg8)

### Features Added

- Write posts in Markdown and see a live preview while creating or editing a post.
- View headings, bold and italic text, links, lists, and code blocks on the post detail page.
- Read plain-text excerpts on the home page.
- Choose General, Technology, Lifestyle, or Tutorial when creating or editing a post.
- See the category on each post card and detail page.
- Filter posts by category or select All. Older posts appear under General.

### Technical Implementation

- `PostForm.jsx` and `PostDetail.jsx` use `react-markdown` and `remark-gfm` to render Markdown. Raw HTML is displayed as text. `PostCard.jsx` removes Markdown formatting before shortening the excerpt to 150 characters.
- `models/Post.js` defines the allowed categories. `server.js` validates the category when saving a post and uses the `category` query parameter to filter posts. The General filter includes older posts that were saved before categories were added.
- `Home.jsx` provides the category filter. `client/src/services/api.js` sends the selected category when fetching, creating, or updating posts.
- During testing, the form showed a category, but the create request still sent only the title and body. Updating `api.js` to include the category fixed the save.

### New Dependencies

- `react-markdown` renders Markdown in React.
- `remark-gfm` adds GitHub-flavored Markdown support, including tables.
- `remove-markdown` creates plain-text excerpts for post cards.

### Setup Instructions

Use Node.js 22.12 or later and a MongoDB database, either local or on MongoDB Atlas.

1. In the project root, run `npm install`.
2. Run `cd client`, then `npm install`.
3. Create a `.env` file in the project root. Set `MONGO_URI` to your MongoDB connection string and `JWT_SECRET` to a long, private secret. For example:

   ```dotenv
   MONGO_URI=mongodb://127.0.0.1:27017/blog
   JWT_SECRET=replace-with-a-long-random-secret
   ```

4. In a terminal at the project root, run `npm run server`.
5. In a second terminal, run `cd client`, then `npm run dev`.
6. Open the local URL shown by Vite, usually `http://localhost:5173`. Register or log in to create and edit posts.