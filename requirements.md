We are evaluating:

• Your ability to design and ship a full-stack feature end-to-end
• Code quality, clarity, and structure
• Product and engineering judgment
• Practical deployment and operational awareness
• Communication of tradeoffs and decisions
Note: Use of coding agents like Cursor and Claude Code is encouraged. We explicitly want to understand how you use these tools effectively, without completely outsourcing the thought processes.

Core Requirements (Baseline Scope)
Tech Stack - You must use:

• Frontend: React + TypeScript
• Backend: TypeScript (NestJS is recommended, but alternatives are acceptable)
• Database: PostgreSQL (ORM is recommended, but optional)
• Styling: Tailwind CSS (component libraries like shadcn/ui, Chakra UI, etc. are optional)
• Cloud: Google Cloud Platform or Amazon Web Services
You may choose any supporting libraries or tools unless explicitly restricted.

User Journeys
1. Authentication

• Users can sign up, sign in, and sign out
• Basic validation and error handling
• You may choose your own authentication approach (or use a managed authentication framework like KeyCloak)
2. Home Screen

• Displays a list of items belonging to the signed-in user
• Shows: loading state, empty state, error state
• Supports pagination (simple page-based pagination is sufficient)
3. Item Management

• Users can: Create an item, Update an item, Delete an item
• Each item can have various relevant properties. You can be creative with what the items can contain and how they're represented.
Backend Expectations
• Data must be persisted in PostgreSQL
• Server-side input validation is required
• Errors should be handled consistently
• Include database schema and/or migrations
• Permissions should be implemented.
Frontend Expectations
• Clean component structure
• TypeScript types used meaningfully
• Reasonable user experience (forms, feedback, navigation)
• Pagination implemented on the list view
Deployment
• Deploy the application to Google Cloud Platform or Amazon Web Services
• Provide at least one working URL
• Secrets must not be committed to the repository
• A simple setup is fine (no need for production-grade infrastructure)
Bonus Features (Optional)
You may implement any subset of these if time allows.

Bonus Tier 1: Product Polish

• Search or filtering
• Sorting
• Optimistic updates
• Improved accessibility
Bonus Tier 2: Attachments

• Upload a file and store it using cloud object storage
• Attachments may be text, audio, video, or general files.
Bonus Tier 3: Engineering Depth

• Tests (API or front end)
• Request logging
• Rate limiting
• Health endpoint
• Observability or monitoring setup
Deliverables
1. GitHub Repository

Include:

• Clear README with: how to run locally, environment variables, database setup/migrations, deployment details
• Source code for front end and back end
2. Deployed Application

• Link(s) to the deployed app
• Test credentials or sign-up instructions
3. Demo Video (3–6 minutes)

Walk through:

• authentication
• creating, editing, deleting items
• pagination
Briefly explain:

• what technical decisions did you make and why
• what you prioritized
• what you would improve with more time
4. Tradeoffs Document (Short)

A short document explaining:

• Key technical decisions
• Tradeoffs you made
• What you intentionally did not build
• Biggest risks or limitations
• What you would do next