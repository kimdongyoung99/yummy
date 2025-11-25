import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { SchoolSearch } from './components/SchoolSearch';
import { MealDisplay } from './components/MealDisplay';
import { SelectedSchool } from './types';

function App() {
  const [selectedSchool, setSelectedSchool] = useState<SelectedSchool | null>(null);

  const handleReset = () => {
    setSelectedSchool(null);
  };

  return (
    <Layout onReset={handleReset}>
      {!selectedSchool ? (
        <SchoolSearch onSelectSchool={setSelectedSchool} />
      ) : (
        <MealDisplay school={selectedSchool} />
      )}
    </Layout>
  );
}

export default App;
