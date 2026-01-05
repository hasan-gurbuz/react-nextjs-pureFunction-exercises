import react from 'react';
import { AlgorithmLab } from './components/alghoritmLabs';

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24 bg-teknik-dark text-white">
      <h1 className="text-4xl font-bold mb-8">Welcome to the Teknik Themed Page</h1>
      <div className="w-full max-w-4xl bg-teknik-blue p-6 rounded-lg shadow-lg backdrop-blur-xs">
        <p className="text-lg">
          This is a sample page using the custom teknik color scheme defined in Tailwind CSS configuration.
        </p>
        <AlgorithmLab></AlgorithmLab>
                <button className="mt-4 px-4 py-2 bg-teknik-accent text-teknik-dark font-semibold rounded hover:bg-yellow-500 transition">
          Click Me
        </button>
      </div>
    </main>
  );
}

  