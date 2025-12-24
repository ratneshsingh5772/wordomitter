import { WordOmitter } from "./components/WordOmitter";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-8">
        <WordOmitter />
      </main>
      <Footer />
    </>
  );
}

export default App;

