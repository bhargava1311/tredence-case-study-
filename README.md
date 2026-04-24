# 🚀 FlowForge – HR Workflow Designer

A full-stack prototype of a visual HR workflow builder that allows users to design, configure, and simulate workflows such as onboarding, approvals, and automation steps.

This project was built as part of the Tredence Full Stack Engineering Intern Case Study.

---

## 🧠 Overview

FlowForge is a lightweight workflow design tool where users can:
- Create workflows using a visual node-based interface
- Connect steps to define execution flow
- Configure nodes dynamically
- Simulate workflow execution using a backend API

The goal of this project is to demonstrate frontend architecture, state management, and API integration.

---

## ✨ Features

### 🔹 Workflow Canvas
- Built using **React Flow**
- Drag-and-drop style node creation
- Connect nodes with edges

### 🔹 Node Types
- Start Node
- Task Node
- Approval Node
- Automation Node
- End Node

### 🔹 Node Editing Panel
- Click any node to edit it
- Update node labels dynamically
- Demonstrates controlled form handling

### 🔹 Workflow Simulation
- Sends workflow data to backend
- Backend returns step-by-step execution
- Displays result as execution log

### 🔹 Validation
- Prevents running empty workflows
- Ensures basic structure correctness

---

## 🛠️ Tech Stack

### Frontend
- React (Vite)
- React Flow
- Axios

### Backend
- Node.js
- Express
- CORS

### Architecture
- Component-based design
- State managed using React hooks
- Separation of UI and API logic


