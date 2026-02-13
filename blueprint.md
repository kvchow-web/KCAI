# Project Blueprint

## Overview

This document outlines the development plan for creating a "RM Co-pilot" application. The goal of this application is to support Relationship Managers (RMs) in client engagement by matching the right product to the right customer at the right time, using external and internal data to develop an engagement plan, and producing post-client engagement reports automatically.

## Executive Summary

Relationship Managers (RMs) in banks operate under intense pressure to convert cold or semi-warm leads into product sales, while simultaneously staying updated on market trends, internal product pushes, and customer needs. Today, this process is largely manual, fragmented, and reactive.

This project proposes an AI-driven Sales Enablement Platform that recommends Next Best Products (NBP), identifies customers most likely to buy, and generates AI-assisted conversation starters by analysing customer behaviour, transaction history, engagement patterns, and real-time market trends.

The initial focus is on corporate banking clients, with a roadmap to expand into retail and mass affluent segments.

### RM Challenges

*   RMs are given static lead lists with minimal prioritisation.
*   Sales success depends heavily on individual RM experience rather than data-driven insights.
*   Trend reports and product updates are:
    *   Lengthy
    *   Generic
    *   Disconnected from individual customer context
*   Limited guidance on how to start the conversation, not just what to sell.

### Bank-level challenges

*   Low conversion rates from outbound RM calls.
*   Inconsistent customer experience across RMs.
*   Missed cross-sell and upsell opportunities.
*   High training and onboarding costs for new RMs.
*   Compliance risk from ad-hoc sales narratives.

### Target Audience

Corporate customers who bank with any corporate bank.

## Features

*   **Prioritized Client List:** Display a list of high-value clients, prioritized by potential growth, engagement score, and last contact date.
*   **Recommended Products:** For each client, display a list of recommended products.
*   **Next Best Conversation:** For each client, provide an AI-generated conversation starter to help the RM initiate the conversation.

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

*   **Create Mock Data:** Create a `clients.json` file with sample client data, including `potentialGrowth`, `recommendedProducts`, and `conversationStarters`.
*   **Create Component:** Build a `RMCallList.tsx` component to display the prioritized list.
*   **Implement Filtering Logic:** Add logic to filter clients with a `potentialValue` of over $100,000.
*   **Implement Sorting Logic:** Add logic to sort clients based on factors like potential customer growth, engagement score, and last contact date.
*   **Display Recommended Products:** Add a new column to display product recommendations for each client.
*   **Implement "Next Best Conversation":** Add a section to display an AI-generated conversation starter for each client.
*   **Integrate into App:** Add the new component to the main `App.tsx` file.
