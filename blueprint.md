# Project Blueprint

## Overview

This document outlines the development plan for creating a modern, visually appealing React application with Firebase integration.

## Current State

The project is a basic Vite + React + TS setup. It has the default scaffolding with minimal styling.

## Plan

### 1. Firebase Integration

*   **Initialize Firebase:** Set up Firebase in the project, including Hosting.
*   **Create Firebase Config:** Create a `firebase.ts` file to store the Firebase configuration.
*   **Integrate with App:** Initialize Firebase in the main application entry point.

### 2. Styling and Component Library

*   **Install Dependencies:** Add a component library (e.g., Material-UI) and a styling solution (e.g., Emotion).
*   **Theming:** Create a custom theme to define the application's color palette and typography.
*   **Component Implementation:** Replace the default HTML elements with components from the chosen library to create a more polished user interface.

### 3. RM Call List Feature

*   **Create Mock Data:** Create a `clients.json` file with sample client data, including `potentialGrowth` and `recommendedProducts`.
*   **Create Component:** Build a `RMCallList.tsx` component to display the prioritized list.
*   **Implement Filtering Logic:** Add logic to filter clients with a `potentialValue` of over $100,000.
*   **Implement Sorting Logic:** Add logic to sort clients based on factors like potential customer growth, engagement score, and last contact date.
*   **Display Recommended Products:** Add a new column to display product recommendations for each client.
*   **Integrate into App:** Add the new component to the main `App.tsx` file.
