// import { useState } from "react";
// import CitySelector from "./components/citySelector";
// import CityCard from "./components/cityCard";
// import styles from "./App.module.css";

// function App() {
//   const [selectedCity, setSelectedCity] = useState(null);

//   return (
//     <div className={styles.app}>
//       <h1 className={styles.title}>City Cards</h1>

//       <CitySelector onSelectCity={setSelectedCity} />

//       {selectedCity && <CityCard city={selectedCity} />}
//     </div>
//   );
// }

// export default App;

import MathQuiz from "./components/mathQuiz";

function App() {
  return <MathQuiz />;
}

export default App;




