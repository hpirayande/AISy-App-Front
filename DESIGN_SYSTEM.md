# AIPsy Design System

## Design principles

Calm, professional, low-clutter interface for long therapist work sessions. Persian-first, RTL by default, clear hierarchy, accessible contrast, generous spacing and restrained decoration.

## Color tokens

| Token | Value | Use |
|---|---|---|
| Primary | `#8DBDEB` | Soft highlights and focus |
| Primary dark | `#356A9A` | Primary actions and links |
| Primary light | `#EAF4FF` | Soft surfaces |
| Secondary | `#388568` | Positive and supporting emphasis |
| Background | `#F7FAFE` | Application canvas |
| Surface | `#FFFFFF` | Cards and dialogs |
| Text primary | `#25364A` | Main content |
| Text secondary | `#6B7C90` | Supporting content |
| Border | `#DCE6F0` | Dividers and outlines |

Sidebar uses a dark teal gradient from `#214F5C` through `#183D4B` to `#153542`.

## Typography

- Font: Vazirmatn
- Default body: 14–16px
- Page title: 24–28px, weight 700–800
- Section title: 16–18px, weight 700
- Labels and helper text: 12–13px
- Persian content is RTL. Phone numbers and other LTR values should explicitly set direction.

## Layout

- Desktop reference width: 1440px
- Main sidebar: right side, 248px expanded
- Header: approximately 76px
- Main content max width: 1440px
- Cards: 16–20px radius, subtle shadow, light-blue border
- Mobile: sidebar collapses to icon rail; auth split panel hides its visual side.

## Component policy

Feature pages must import AIPsy wrappers from `src/components/ui`, not raw shadcn/Radix components directly, except where a specialized primitive is required. Extend wrappers with named variants rather than one-off styling. Shared tokens live in `src/app/globals.css`.

Current wrappers: Button, Input, Textarea, Card, Badge, Label.

## Product safety

AI-generated clinical text must be visibly marked as a draft and require therapist review before saving as a finalized clinical record. Never invent missing clinical facts.
