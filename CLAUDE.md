# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Next.js 15 application for an authentication landing page. Styled with Tailwind CSS, built with TypeScript, and deployed on Vercel.

## Development Commands

```bash
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Next.js production build → .next/
npm run start    # Start production server
npm run lint     # ESLint check
```

## Tech Stack

- Next.js 15.1 with App Router
- React 18.3
- TypeScript 5.6 (strict mode)
- Tailwind CSS 3.4
- Framer Motion for animations

## Architecture

## AI Assistant Guidelines

### Code Quality
- **No hallucinations**: If uncertain, explicitly state "I don't know" rather than guessing
- **Simplicity first**: This is a small project - prefer simple solutions over complex architectures
- **Avoid over-engineering**: No enterprise patterns, unnecessary abstractions, or premature optimization

### Documentation
- Update CLAUDE.md only when making significant architectural changes
- Keep documentation changes minimal and focused

### Token Management
- Provide warning when approaching token limits
- Prefer concise solutions to minimize token usage

### Communication Style
- Be concise - avoid verbose explanations unless explicitly requested
- Show code first, explain only when necessary
- Skip confirmations like "Sure, I'll help you..." - just do the task
- Avoid repeating what the user already said

### File Operations
- Read files only when necessary for the current task
- Avoid re-reading files you've already seen in the conversation
- Use targeted line ranges (offset/limit) for large files
- Trust existing code - don't read files just to verify they exist

### Tool Usage
- Combine related changes in single Edit call when possible
- Use parallel tool calls for independent operations
- Avoid redundant tool calls (e.g., reading same file twice)

### Response Format
- Use Ukrainian language as requested
- Minimal commentary during task execution
- Report results briefly - user can see the changes in git diff
- Skip phrases like "Ось що я зробив:", "Як бачите:" - just state facts

### Communication Style
- Be concise - avoid verbose explanations unless explicitly requested
- Show code first, explain only when necessary
- Skip confirmations and pleasantries - execute tasks directly
- Avoid repeating information the user already provided
- Use Ukrainian language
