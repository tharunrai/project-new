# Basic Instructions 

## Project Contribution & Style Guide

Welcome to the project! To keep our codebase maintainable, scalable, and readable, please adhere to the following guidelines when contributing to this Next.js project.

---

## Folder Structure

We follow a **feature-based** modular structure. High-level organization is as follows:

```text
public/
├── assets
    ├── Folder wise images
src/
├── app/              # Next.js App Router (Pages, Layouts, APIs)
├── components/       # Shared UI components
│   ├── ui/           # Shadcn Components
│   └── common/       # Project-specific reusable components
├── hooks/            # Custom React hooks
├── lib/              
├── services/         # API fetching logic and business layer
├── store/            # State management (Redux/Zustand/Tanstack)
├── types/            # TypeScript interfaces and types
└── utils/            # Helper functions like formatting , etc to be reused
```

## General Instructions
1. Please follow the folder structure correctly
2. Each piece of code has to be written to maximise its usage in other places - i.e reusable code
3. Please follow the naming conventions for files and folders - Kebab Case(Ex: Team-Profile.tsx). Avoid usage of snake case(team_profile.tsx) or camel case(teamProfile.tsx)
4. Create a fork in to your github account commit changes and create a PR with the changes made with proper explaination about it
5. Also be updated with the current main branch code to avoid merge conflicts. Also pull your code from main branch before pushing or a raising a PR.
6. Also maintain readable code with proper comments and also proper variable names like team_memebers unlike x,y or z as variable names

## Tech Stack Used

1. React 19.0 With TypeScript
2. Tailwind CSS and Shadcn Components
3. App-Router and Src Directory is also used
4. All the Shadcn components can be added using command
5. ThreeJS, HeroIcons ,or material UI, Spline , Framer Motion can be used for components or 3D Behaviour
```
    npx shadcn@latest add component-name
```
5. It will be added to the components/ui folder and also it can be customised - variants, props etc

6. Finally the figma link to the project is attached below. You can refer to it for design and also modify it as per needed. 
7. Keep the mobile-first approach in mind 
8. For any doubts or help you can reach out to me anytime

```
https://www.figma.com/design/6XNKlT18dnnOTvgmAjU3T2/Untitled?node-id=0-1&t=hY2bJrpn3kNhFzpT-1
```
9. Never push .env to production
10. Project Deadline is 15-02-2026 to 20-02-2026
11. All Images and logos will be provided by the media team
12. You can view the current website here
```
https://challengers.sahyadri.edu.in
```


## Contribution Guidelines
1. This is the beta branch - Please PR to this branch only
2. Fork the repository to your account
3. Go to the folder 
```
cd Challengers-Revamped-Website
```
4. Install All Dependencies
```
npm install
```
5. Run the local development server
```
npm run dev
```
6. Open the website in the browser via
```
http://localhost:3000
```
7. Add changes to the project,check for existing changes in main branch keep your code updated with main branch
8. Create a PR with the proper feature name and changes to the beta branch
9. Your PR will be checked and merged to main within 24-36 hours

### Thank You

