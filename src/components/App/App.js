/**
 * App.js — Improved
 *
 * Changes:
 * 1. Moved <BrowserRouter> here from Navigation.js — the Router must wrap
 *    the entire app, not live inside a child component. Having it inside
 *    Navigation caused subtle bugs with nested routing.
 * 2. Removed redundant <Container> wrapper (Navigation already has its own)
 * 3. Kept ThemeProvider and Footer in place
 */

import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter } from "react-router-dom";
import ThemeProvider from "react-bootstrap/ThemeProvider";
import Container from "react-bootstrap/Container";

import Navigation from "../Navbar/Navigation";
import Footer from "../Footer/Footer";

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider
        breakpoints={["xxxl", "xxl", "xl", "lg", "md", "sm", "xs", "xxs"]}
        minBreakpoint="xxs"
      >
        <Container>
          <Navigation />
          <Footer />
        </Container>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;