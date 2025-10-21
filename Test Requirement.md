# Developer Testing Requirements

This document outlines test requirements for evaluating candidates across different developer roles. Each role has specific focus areas and test scenarios.

## Overview

This is a **CRUD (Create, Read, Update, Delete) Employee Management System** built with:
- **Frontend**: React 16.4, Bootstrap 4, React Router
- **Backend**: Node.js, Express.js, Bookshelf.js ORM, SQLite3
- **Validation**: Joi (client & server-side)
- **Database**: SQLite3

The application allows users to:
- View a list of employees in a table
- Create new employees
- Edit existing employees (inline cell editing)
- Delete employees
- Search and filter employees
- Export data to CSV
- Sort columns

---

## Testing Roles

### 1. **Full Stack Developer**

**Duration**: 4-6 hours  
**Focus**: End-to-end understanding, integration issues, architecture decisions

#### Test Scenarios:

1. **Bug Fixes (Required)**
   - Fix the database table name issue in `server/models/employee.js` (there's a trailing space)
   - Fix the array mutation issue in `src/components/Employees.jsx` (filter function)
   - Fix error handling in PUT and DELETE endpoints (should return 404, not 500)
   - Add error handling to the employee form submission (currently no error feedback)

2. **Feature Implementation (Choose 2-3)**
   - Add loading states/spinners during API calls
   - Implement optimistic UI updates
   - Add confirmation dialogs before delete operations
   - Implement pagination on the backend (currently only frontend pagination)
   - Add API rate limiting
   - Implement proper error boundaries in React
   - Add request retry logic with exponential backoff

3. **Architecture Improvements (Choose 1-2)**
   - Refactor API calls into a service layer
   - Add environment variable configuration (currently hardcoded URLs)
   - Implement proper logging system
   - Add API documentation (Swagger/OpenAPI)
   - Set up proper error handling middleware

4. **Code Quality**
   - Add missing error handling
   - Refactor duplicate code
   - Improve code documentation
   - Add input sanitization for XSS prevention
   - Improve validation consistency between frontend and backend

#### Evaluation Criteria:
- ✅ Identifies and fixes all bugs
- ✅ Implements features correctly
- ✅ Code quality and best practices
- ✅ Testing approach (unit/integration tests)
- ✅ Documentation quality
- ✅ Architecture decisions

---

### 2. **Frontend Developer**

**Duration**: 3-4 hours  
**Focus**: React skills, UI/UX improvements, state management, performance

#### Test Scenarios:

1. **Bug Fixes (Required)**
   - Fix the array mutation issue in `Employees.jsx`
   - Fix the form submission error handling (no user feedback on errors)
   - Fix the table not updating after inline cell edit without refresh
   - Add loading states for better UX

2. **React Improvements (Choose 2-3)**
   - Convert class components to functional components with hooks
   - Implement proper state management (consider Context API or Redux)
   - Add React error boundaries
   - Optimize re-renders (use React.memo, useMemo, useCallback)
   - Implement virtual scrolling for large datasets
   - Add form validation feedback improvements

3. **UI/UX Enhancements (Choose 2-3)**
   - Improve responsive design (mobile-first approach)
   - Add accessibility features (ARIA labels, keyboard navigation)
   - Enhance table sorting UI (better visual indicators)
   - Add empty states with helpful messages
   - Improve form layout and styling
   - Add toast notifications for success/error messages
   - Implement dark mode toggle

4. **Performance Optimization**
   - Implement code splitting
   - Add lazy loading for routes
   - Optimize bundle size
   - Add image optimization if applicable
   - Implement service worker for offline support

5. **Testing**
   - Write unit tests for components (Jest/React Testing Library)
   - Write integration tests for user flows
   - Add E2E tests (Cypress/Playwright)

#### Evaluation Criteria:
- ✅ React best practices and hooks usage
- ✅ Component architecture and reusability
- ✅ UI/UX improvements
- ✅ Performance optimizations
- ✅ Code quality and readability
- ✅ Test coverage

---

### 3. **Backend Developer**

**Duration**: 3-4 hours  
**Focus**: API design, database, security, error handling, validation

#### Test Scenarios:

1. **Bug Fixes (Required)**
   - Fix the database table name bug (`employees ` with trailing space)
   - Fix HTTP status codes (404 vs 500 for not found resources)
   - Add missing error handling in routes
   - Fix validation inconsistencies

2. **API Improvements (Choose 2-3)**
   - Add pagination to GET `/api/employees` endpoint
   - Add filtering and sorting at API level
   - Implement proper error handling middleware
   - Add request validation middleware
   - Add response formatting middleware
   - Implement API versioning
   - Add request/response logging

3. **Database & ORM (Choose 1-2)**
   - Add database migrations system
   - Add database indexes for performance
   - Implement soft deletes
   - Add database transactions for complex operations
   - Add database connection pooling

4. **Security (Choose 2-3)**
   - Add input sanitization
   - Implement rate limiting
   - Add CORS configuration review
   - Add request size limits
   - Implement authentication/authorization (JWT)
   - Add SQL injection prevention verification
   - Add helmet.js for security headers

5. **Testing & Documentation**
   - Write unit tests for routes (Jest/Supertest)
   - Write integration tests for API endpoints
   - Add API documentation (Swagger/Postman)
   - Add error code documentation

#### Evaluation Criteria:
- ✅ RESTful API design principles
- ✅ Error handling and status codes
- ✅ Database design and queries
- ✅ Security best practices
- ✅ Code organization and middleware usage
- ✅ Testing approach
- ✅ Documentation quality

---

### 4. **QA Engineer / QA Developer**

**Duration**: 3-4 hours  
**Focus**: Test strategy, bug detection, test automation, edge cases

#### Test Scenarios:

1. **Test Planning**
   - Create comprehensive test plan document
   - Identify test scenarios for all CRUD operations
   - Document edge cases and boundary conditions
   - Create test data requirements

2. **Manual Testing (Required)**
   - Execute test cases and document results
   - Report all bugs found (use bug template)
   - Test cross-browser compatibility
   - Test responsive design on different devices
   - Test accessibility compliance

3. **Test Automation (Choose 2-3)**
   - Write E2E tests (Cypress/Playwright/Selenium)
   - Write API integration tests (Postman/Newman/REST Assured)
   - Write unit tests for critical functions
   - Create test data fixtures
   - Implement CI/CD test pipeline

4. **Test Coverage Areas**
   - Functional testing (all CRUD operations)
   - Validation testing (form inputs, API validation)
   - Error handling testing
   - UI/UX testing
   - Performance testing
   - Security testing (XSS, SQL injection, etc.)
   - Compatibility testing

5. **Bug Reporting**
   - Document at least 5 bugs with proper format
   - Include steps to reproduce
   - Include expected vs actual behavior
   - Include severity and priority
   - Include screenshots/videos if applicable

#### Evaluation Criteria:
- ✅ Test coverage completeness
- ✅ Bug detection skills
- ✅ Test automation implementation
- ✅ Documentation quality
- ✅ Testing methodologies
- ✅ Attention to edge cases

---

### 5. **Blockchain Engineer** (Alternative Focus)

**Duration**: 4-5 hours  
**Focus**: Data integrity, immutability concepts, smart contracts thinking

#### Test Scenarios:

1. **Data Integrity Implementation**
   - Implement data hashing/checksums for employee records
   - Add blockchain-inspired audit trail (immutable log)
   - Create data verification mechanism
   - Implement Merkle tree for data verification

2. **Smart Contract Concepts (Choose 1-2)**
   - Design employee data structure with validation rules (smart contract-like)
   - Implement decentralized validation logic
   - Add multi-signature approval for critical operations
   - Design token-based access control

3. **Decentralized Features**
   - Design API for distributed data storage concept
   - Implement consensus mechanism simulation
   - Add data synchronization logic
   - Design event sourcing pattern

4. **Blockchain Integration (Optional)**
   - Integrate with a test blockchain (e.g., Ethereum testnet)
   - Store employee hashes on blockchain
   - Implement web3 integration
   - Add wallet connection functionality

#### Evaluation Criteria:
- ✅ Understanding of blockchain concepts
- ✅ Data integrity solutions
- ✅ Smart contract design thinking
- ✅ Security and immutability focus
- ✅ Innovation in approach

---

### 6. **UX/UI Designer** (Development Focus)

**Duration**: 3-4 hours  
**Focus**: User experience, accessibility, responsive design, design systems

#### Test Scenarios:

1. **UX Audit & Improvements**
   - Conduct UX audit and document findings
   - Improve user flows and navigation
   - Add user onboarding/tooltips
   - Improve error messages and user feedback
   - Design empty states and loading states

2. **UI Improvements (Choose 2-3)**
   - Redesign table for better UX
   - Improve form layout and input UX
   - Add micro-interactions and animations
   - Implement design system/component library
   - Create mobile-optimized interface

3. **Accessibility (Required)**
   - Add ARIA labels and roles
   - Implement keyboard navigation
   - Ensure color contrast compliance (WCAG)
   - Add screen reader support
   - Test with accessibility tools

4. **Responsive Design (Required)**
   - Implement mobile-first design
   - Test on multiple screen sizes
   - Optimize touch targets
   - Improve mobile table experience

5. **Visual Design (Choose 1-2)**
   - Create modern, clean design
   - Implement consistent spacing system
   - Add proper typography hierarchy
   - Create icon system
   - Design dark mode

6. **Implementation**
   - Write CSS/SCSS for improvements
   - Implement responsive layout
   - Add animations (CSS/React)
   - Create reusable UI components

#### Evaluation Criteria:
- ✅ UX research and user-centered thinking
- ✅ Visual design quality
- ✅ Accessibility compliance
- ✅ Responsive design implementation
- ✅ Code quality of CSS/UI components
- ✅ Design system thinking

---

## Common Requirements for All Roles

### Setup Instructions
1. Clone the repository
2. Run `npm install`
3. Run `node server/seed.js` to seed the database
4. Run `npm start` to start both frontend and backend servers
5. Frontend runs on `http://localhost:3000`
6. Backend API runs on `http://localhost:8080`

### Deliverables

All candidates must provide:
1. **Updated README.md** explaining:
   - What you did
   - Where you focused your effort
   - Design decisions and rationale
   - How to run/test your changes

2. **Code Changes**:
   - Well-commented code
   - Follow existing code style
   - Proper error handling
   - No console.logs in production code

3. **Documentation**:
   - Code comments where necessary
   - API documentation if applicable
   - Test documentation if applicable

### Evaluation Timeline

- **Junior Level**: 3-4 hours expected
- **Mid Level**: 4-5 hours expected  
- **Senior Level**: 5-6 hours expected

*Note: Quality over speed - take your time to do it right*

---

## Known Issues (Intentional for Testing)

The following issues are intentionally present in the codebase to test debugging skills:

1. **Database Table Name**: `server/models/employee.js` - table name has trailing space
2. **Array Mutation**: `src/components/Employees.jsx` - filter function mutates but doesn't return
3. **Error Handling**: API routes return wrong status codes (500 instead of 404)
4. **Form Error Handling**: Employee form doesn't show API error messages
5. **Missing Validation**: Some edge cases not handled

*Good developers should identify and fix these issues as part of their test*

---

## Contact & Submission

Submit your completed test via:
- GitHub repository (preferred)
- GitLab repository
- Zip file with git history

Include:
- Your name and role you're applying for
- Time spent on the test
- Any additional notes or explanations

**Good luck! Show us your best work! 🚀**

