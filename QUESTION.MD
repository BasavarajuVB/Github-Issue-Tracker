Problem Statement: "Issue Tracker" - A GitHub Repository Issue Viewer
Core Objective
You will build a focused, two-page React application that allows users to view the open issues for any public GitHub repository. This project is designed to test your proficiency in core and intermediate React concepts, including component architecture, data fetching, client-side routing, and managing complex state with the useReducer hook.

Note: For this timed assessment, you are not required to use Redux or the Context API.

Setup & API Information
Project Initialization: Create a new React project using Vite.
API Interaction: You will use Axios to fetch data from the public GitHub API.
API Endpoint: To get the issues for a repository, use the following endpoint:
https://api.github.com/repos/OWNER/REPO/issues
Example for React's repository: https://api.github.com/repos/facebook/react/issues
Feature Requirements
Your application will consist of two main pages.

1. Homepage: The Repository Search
(Topics: Routing, useState)

This page will serve as your root route (/).
It should contain a simple form with one input field for the user to type a repository name in the format owner/repo (e.g., facebook/react).
When the user submits the form, the application should navigate them to the "Issues" page for that specific repository.
2. Issues Page: The Main Dashboard
(Topics: Routing, useEffect, useState, Components, Props, useReducer, Performance Optimization)

This page will be displayed at the route /repo/:owner/:repoName.

Data Fetching:
Use the useParams hook from react-router-dom to extract the owner and repoName from the URL.
Use the useEffect hook to fetch the list of issues from the GitHub API endpoint when the component mounts.
Use useState to manage the fetched issues, as well as the loading and error states of your API call. Display appropriate UI feedback for each state (e.g., a "Loading issues..." message).
Component Structure:
Create a reusable IssueCard component that takes an issue's data as props and displays key information like the issue title, number, author's login, and labels.
The main page should map over the issues array and render an IssueCard for each one.
Advanced Filtering with useReducer (Core Task):
Create a FilterControls component that allows the user to filter the displayed issues.
The state for these filters (e.g., { status: 'open', label: '' }) must be managed by the useReducer hook.
Implement two filter controls:
A dropdown to filter by issue state (open, closed, or all). Note: The API fetches open issues by default; you'll need to add ?state=all or ?state=closed to the API call to get others.
A text input to filter the currently displayed issues by a specific label (e.g., typing "bug" should only show issues that have the "bug" label).
Performance Optimization:
The IssueCard component is a good candidate for optimization. Wrap it in React.memo to prevent it from re-rendering unnecessarily when the filter criteria change but the issue data itself has not. Add a brief comment in the component file explaining your reasoning.