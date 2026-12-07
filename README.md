# Timeline-App
An app for saving little things we care about. Create timelines to remember events and milestones.

**Live Demo:** *to be added*

**Screenshot:** *to be added*

# Features
- Responsive layout
- Collapsible sidebar
- Filter timelines by name

## Roadmap
- General app layout
- Database
- Server actions
- CRUD functionality
- Schema validation
- Authentication
- Authorization

# Tech Stack
- **Language:** TypeScript
- **Framework:** Next.js
- **Styling:** Tailwind CSS
- **Database:** Neon (Postgres)
- **Database client:** postgres.js (raw SQL)
- **Validation:** Zod (server actions, form inputs)
- **Package manager:** pnpm
- **Deployment:** Vercel

## Project Structure
*to be added*

## What I Learned
### Next.js
- Understanding server and client component architecture, particularly boundaries and composition. While designing the header component, I needed to give a sidebar group a state to filter a list of user content through an input field with its own separate component. The need for a 'use client' directive for certain components containing hooks but not others was ambiguous at first. I eventually learned that components behave differently depending on whether they are just a child component or imported into the parent client component, which helped me better understand how the client component tree is composed.
- Sharing states without using context. I've primarily only used context to share states between components since lessons have often discouraged excessive prop drilling. However, I found it less confusing to extract states from a component into a custom hook and pass it through a reasonable amount of prop drilling. I decided to go with this for the filtered list since there was only one dependant component.
- Deciding whether to fetch and filter data on the server or client. While designing the timelines list in the header sidebar, I realized that filtering data could be client- or server-sided. I learned that I could do both on the client, both on the server, or fetch on the server and then filter on the client. I ended up doing the latter since the database could be significant but the subset being filtered by the user was relatively small.
- Learning best practices for project structure. I started off designing the look of the app and was under the impression that all layout components should be organized under a root-level components directory, similar to how shadcn organizes its components in the components/ui/ directory. As the app grew, I found myself needing to add wrapper files and explored various project structures. I learned that a root-level components directory is better suited for reusable components across the entire app, while components specific to particular routes should generally be as close as possible to those routes as possble. This was easy to adopt since it's consistent with how test files are often colocated with the components and functions they test.
### CSS
- Deeper understanding of how parent properties affect child sizing and layout. I encountered an issue while configuring the header component's scrollable area that contains a list of user content. It turns out that nested flex items all needed min-h-0 to allow shrinking below a particular component's content height to enable scrolling since flex ietms have a min-height of auto.
- Styling with HTML data attributes using Tailwind's conditional selectors. I needed a way to hide the content of the sidebar since I wanted the edge to remain visible when collapsed. By observing how shadcn built its sidebar component and digging a little deeper into the Tailwind documentation, I learned how to similarly style its collapsed state to get the effect I was after.
### UX/UI
- Designing with user experience in mind. Having focused on learning development technologies, I didn't have much knowledge on user experience. I just began with a general idea and took inspiration from popular services at least start with a familiar interface. As I built the layout, I began encountering hydration issues and needed to keep refactoring components to adjust boundaries. In hindsight, wireframing the project beforehand would have helped clarify what I was building, where different features belonged, and how to structure the project for their implementation.
### Git
- Interactive rebasing and commit history management. I had learned to develop on feature branches off main and merge in changes later, but I was curious about how teams do this since normal merging would be messy to review. Between squash-merge and rebase-merge, I decided on rebase-merge since I wanted to see all my changes on main. I also learned interactive rebasing in the process, along with options like squashing, fixup, and reordering, to tidy up closely related commits for things like minor style adjustments and refactors.