import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, ButtonGroup, Button } from "react-bootstrap";

const ButtonGroup = () => {
  const [theme, setTheme] = useState("light");

  // Define theme styles
  const themes = {
    light: {
      backgroundColor: "#ffffff",
      color: "#000000",
    },
    dark: {
      backgroundColor: "#1e1e1e",
      color: "#ffffff",
    },
    colorful: {
      background: "linear-gradient(135deg, #ff6a00, #ee0979)",
      color: "#ffffff",
    },
  };

  return (
    <Container
      fluid
      className="vh-100 d-flex flex-column justify-content-center align-items-center"
      style={themes[theme]}
    >
      <h1 className="mb-4">🎨 Theme Switcher</h1>

      {/* Button Group */}
      <ButtonGroup aria-label="Theme Selector">
        <Button
          variant="outline-dark"
          onClick={() => setTheme("light")}
          active={theme === "light"}
        >
          Light
        </Button>
        <Button
          variant="outline-light"
          onClick={() => setTheme("dark")}
          active={theme === "dark"}
        >
          Dark
        </Button>
        <Button
          variant="outline-warning"
          onClick={() => setTheme("colorful")}
          active={theme === "colorful"}
        >
          Colorful
        </Button>
      </ButtonGroup>
    </Container>
  );
};

export default ButtonGroup;
