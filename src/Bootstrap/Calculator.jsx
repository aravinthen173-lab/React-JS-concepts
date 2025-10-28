import React, { useState } from "react";

function Calculator() {
  const [value, setValue] = useState("");

  const handleClick = (e) => {
    const val = e.target.value;
    if (val === "AC") {
      setValue("");
    } else if (val === "DE") {
      setValue(value.slice(0, -1));
    } else if (val === "=") {
      try {
        setValue(eval(value));
      } catch {
        setValue("Error");
      }
    } else {
      setValue(value + val);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark">
      <div className="container bg-secondary p-4 rounded" style={{ maxWidth: "320px" }}>
        <div className="calculator">
          <form>
            <div className="mb-3">
              <input
                className="form-control text-end fs-4"
                type="text"
                value={value}
                readOnly
                style={{ height: "60px" }}
              />
            </div>

            <div
              className="d-grid gap-2"
              style={{
                display: "grid",
                gridTemplateColumns: "auto auto auto auto",
              }}
            >
              {[
                "AC", "DE", ".", "/",
                "7", "8", "9", "*",
                "4", "5", "6", "+",
                "1", "2", "3", "-",
                "00", "0", "="
              ].map((btn, i) => (
                btn ? (
                  <button
                    key={i}
                    className="btn btn-dark"
                    value={btn}
                    onClick={handleClick}
                    type="button"
                    style={{
                      height: "60px",
                      fontSize: "1.2rem",
                    }}
                  >
                    {btn}
                  </button>
                ) : (
                  <div key={i}></div> // Empty cell for alignment
                )
              ))}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Calculator;
