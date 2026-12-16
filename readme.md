# React Challenges

## 01 - Product Quantity Selector

- Status: COMPLETED
- Concepts: useState, Events, Conditional Logic
- Requirements:
  - Increase quantity
  - Decrease quantity
  - Minimum quantity: 1
  - Calculate total price

###

## 02 - Password Visibility Toggle

- Status: COMPLETED

### Concepts Practiced

- useState
- Boolean State
- Click Events
- Conditional Rendering
- Input Type

### Requirements

- Password input field
- Show password on button click
- Hide password on next click
- Toggle button text between Show and Hide

###

## 03 - Form Input Validation

- Status: COMPLETED

### Concepts Practiced

- useState
- Controlled Inputs
- onChange
- onSubmit
- Conditional Rendering
- String Methods

### Requirements

- Name input field
- Submit button
- Show error if input is empty
- Show error if name has fewer than 3 characters
- Show success message for valid input
- Update validation when input changes

###

## 04 - Live Character Counter

- Status: COMPLETED
- Difficulty: Beginner

### Concepts Practiced

- useState
- Controlled Textarea
- onChange
- String.length
- Derived Values
- Conditional Rendering

### Requirements

- Textarea for user input
- Maximum character limit: 100
- Live character count (e.g. 25 / 100)
- Display remaining characters
- Show warning after 90 characters
- Prevent typing beyond 100 characters

###

## 05 - Password Strength Checker

- Status: COMPLETED
- Difficulty: Beginner to Intermediate

### Concepts Practiced

- useState
- Controlled Inputs
- Conditional Rendering
- String Methods
- if / else
- Derived Values
- Dynamic CSS Classes

### Requirements

- Password input field
- Update password state on typing
- Weak: Password has fewer than 8 characters
- Medium: At least 8 characters
- Strong: At least 8 characters + uppercase + lowercase + number
- Change strength indicator color:
  - Weak: Red
  - Medium: Orange
  - Strong: Green
- Hide strength message when input is empty

###

# 06 - Live Search & Filter

- **Status:** COMPLETED

## Concepts Practiced

- useState
- Controlled Inputs
- Arrays of Objects
- filter()
- includes()
- toLowerCase()
- map()
- Keys
- Conditional Rendering
- Derived Values

## Requirements

- Create an array of 6 contacts.
- Each contact should have an id, name, and email.
- Display all 6 contacts when the search input is empty.
- Create a search input.
- Filter contacts live while typing.
- Search contacts by name.
- Make search case-insensitive.
- Show all contacts when search is empty.
- Display "No contacts found" when there are no matches.

##

# 07 - Simple Task Manager

- **Status:** COMPLETED

## Concepts Practiced

- useState
- Controlled Inputs
- Arrays of Objects
- map()
- filter()
- Object IDs
- State Updates
- Event Handlers
- Conditional Rendering

## Requirements

- Create a task input field.
- Add tasks using an Add button.
- Display all tasks in a list.
- Give every task a Delete button.
- Delete only the selected task.
- Prevent empty tasks.
- Clear the input after adding a task.
- Display "No tasks yet" when the list is empty.

##

# 08 - Simple Expense Tracker

- **Status:** COMPLETED

## Description

A simple app to track daily expenses.

## Concepts Practiced

- useState
- Controlled Inputs
- Arrays of Objects
- map()
- filter()
- Event Handlers
- Derived Values
- Conditional Rendering
- Form Validation

## Requirements

- Add an expense name.
- Add an expense amount.
- Display all expenses.
- Delete individual expenses.
- Calculate and display total expenses.
- Prevent empty expense names.
- Prevent invalid or negative amounts.
- Clear inputs after adding an expense.
- Display "No expenses yet" when the list is empty.

##

# 09 - Shopping Cart

- **Status:** COMPLETED

## Description

A simple shopping cart where users can add products, manage quantities, and view the total price.

## Concepts Practiced

- useState
- Arrays of Objects
- map()
- filter()
- Event Handlers
- Functional State Updates
- Derived Values
- Conditional Rendering
- Component Thinking

## Requirements

- Display a list of products.
- Each product should have a name and price.
- Add products to the cart.
- Display cart items.
- Increase item quantity.
- Decrease item quantity.
- Remove items from the cart.
- Calculate the total price.
- Display an empty cart message when no items exist.

##

# 10 - Product Inventory Manager

- **Status:** COMPLETED 🟢

## Description

A product inventory management app where users
can manage products and track available stock.

## Concepts Practiced

- useState
- Arrays of Objects
- map()
- filter()
- some()
- reduce()
- Event Handlers
- Functional State Updates
- Controlled Inputs
- Conditional Rendering
- Derived Values

## Requirements

- Display all products.🟢
- Add a new product.🟢
- Each product should have an ID, name, price and stock.🟢
- Prevent empty product names.🟢
- Delete a product.🟢
- Increase product stock.🟢
- Decrease product stock.🟢
- Prevent stock from going below zero.🟢
- Search products by name.🟢
- Display total number of products.🟢
- Display total available stock.🟢

##

# Challenge 11 — Notes Manager

## Goal

- **Status:** COMPLETED 🟢

## Features

- Add new notes
- Display all notes
- Delete notes
- Edit existing notes
- Search notes by title
- Show an empty state when no notes exist

## Concepts Practiced

- Components and JSX
- Props
- useState
- Controlled inputs
- Event handlers
- Arrays and objects
- map() and filter()
- Conditional rendering
- Derived values
- Functional state updates

##

# Challenge 12 — Employee Management Dashboard

## Goal

Build an Employee Management Dashboard

- **Status:** COMPLETED 🟢

## Features

- Display all employees
- Add new employees
- Edit employee details
- Delete employees
- Search employees by name
- Filter employees by department
- Show active/inactive employee status
- Calculate total employees
- Calculate active employees

## Employee Data

Each employee should have:

- id
- name
- role
- department
- salary
- isActive

## Concepts Practiced

- Components and JSX
- Props
- useState
- Controlled inputs
- Event handlers
- Arrays and objects
- map() and filter()
- Conditional rendering
- Derived values
- Functional state updates

## Restrictions

- No useEffect
- No localStorage
- No additional React hooks

##

# Challenge 13 — Course Enrollment Manager

## Goal

Build a Course Enrollment Manager

**Status:** Incomplete

## Features

- Display available courses
- Enroll in a course
- Unenroll from a course
- Search courses by name
- Filter courses by category
- Display total courses
- Display enrolled courses count
- Display enrolled courses separately
- Show empty states

## Course Data

Each course should have:

- id
- title
- instructor
- category
- price
- isEnrolled

## Components

- App
- CourseCard
- CourseList
- EnrollmentSummary

## Concepts Practiced

- Components
- Props
- Import and Export
- useState
- Event handlers
- Parent-child communication
- Lifting state up
- Arrays and objects
- map() and filter()
- Conditional rendering
- Derived values
- Functional state updates

## Restrictions

- No useEffect
- No localStorage
- No additional React hooks

## 
