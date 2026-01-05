# Dev Metrics - Technical Analysis Lab

This project is a modern Next.js application developed to visualize, test, and analyze the performance of various interview algorithms.

## 🚀 Features

The following algorithms can be tested interactively within the application:

1.  **Valid Serial Number Check:**
    *   Checks if the entered serial number complies with specific rules (sum, increment amount, etc.).
    *   *Complexity:* O(1)

2.  **Pascal Triangle Row Sum:**
    *   Calculates the sum of numbers in a given row of Pascal's triangle (using the `2^n` formula).
    *   *Complexity:* O(1)

3.  **Closest Enemy Radar:**
    *   Finds the distance between "You" (1) and the nearest "Enemy" (2) in an array.
    *   *Complexity:* O(n)

## 🛠 Technologies

*   **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
*   **State Management:** [Zustand](https://github.com/pmndrs/zustand)
*   **Testing:** [Vitest](https://vitest.dev/) & [React Testing Library](https://testing-library.com/)

## 📦 Installation

To run the project locally:

1.  Clone the repository:
    ```bash
    git clone https://github.com/username/dev-metrics.git
    cd dev-metrics
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Start the development server:
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🧪 Tests

**Vitest** is used to verify the correctness of algorithms and components in the project.

To run all tests:

```bash
npx vitest run
```

To run a specific test file:

```bash
npx vitest run src/tests/algorithmLab.test.tsx
```

## 📂 Project Structure

```
src/
├── app/
│   ├── components/    # UI Components (AlgorithmLab etc.)
│   ├── page.tsx       # Home Page
│   └── layout.tsx     # Main Layout
├── store/             # Zustand State Store
├── tests/             # Vitest Test Files
└── utils/
    └── algorithms/    # Pure Algorithm Functions (logic.ts)
```
