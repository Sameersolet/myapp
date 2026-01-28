import "./App.css";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Gallery from "./components/Gallery";
import Card from "./components/Card";

function App() {
  return (
    <>
      <Routes>
        <Route
          path="/"
          
          element={
            <Layout>
            </Layout>
          }
        />
        <Route
          path="/services"
          element={
            <Layout>
              <h1>Helo</h1>
            </Layout>
          }
        />
        <Route
          path="/gallery"
          element={
            <Layout>
              <Gallery />
            </Layout>
          }
        />
        <Route
          path="/products"
          element={
            <Layout>
              <Card />
            </Layout>
          }
        />
      </Routes>
    </>
  );
}

export default App;
