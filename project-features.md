# Project Management: Build Sequence

Work from top to bottom. Each phase depends on the ones before it.

## Phase 0: Before you start
- [ ] Add the missing database fields: `features`, and a thumbnail column or marker
- [ ] Set up admin login and logout (Laravel Sanctum)
- [ ] Protect all `/api/admin/*` routes

## Phase 1: Backend basics
- [ ] Migrations and models: `projects`, `project_images`, `skills`, `project_skill`
- [ ] Validation rules, including unique slugs and optional HTTPS URLs
- [ ] API endpoints: list, view, create, update, delete

## Phase 2: Core screens
- [ ] Connect the project list to the API
- [ ] Loading, empty and error states
- [ ] Add/Edit form: title, slug, short description, overview, problem statement, role and contribution, features, repository URL, demo URL, status
- [ ] Show validation errors without losing typed input
- [ ] Delete with confirmation
- [ ] Publish and unpublish
- [ ] Success and error messages

**Milestone: first working version**

## Phase 3: Tags and images
- [ ] Technology tags (needs at least basic skill records, added by seeder or the Skills module)
- [ ] Thumbnail upload
- [ ] Gallery upload and removal, with alt text
- [ ] Server-side file type and size checks

## Phase 4: Organization
- [ ] Search and status filter connected to real data
- [ ] Feature and unfeature
- [ ] Reorder (sort order)
- [ ] Preview before publishing
- [ ] Pagination, if the list gets long

## Phase 5: Testing
- [ ] Logged-out users cannot use admin endpoints
- [ ] Drafts never appear in the public API
- [ ] Duplicate slugs and unsafe uploads are rejected
- [ ] Deleting a project handles its images and tags safely
- [ ] Layout works on mobile, tablet and desktop