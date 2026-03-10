import React, { useState } from "react";
import GraphicSells from "../components/GraphicSells";
import GraphicCustomers from "../components/GraphicCustomers";
import GraphicProducts from "../components/GraphicProducts";
import GraphicGeneral from "../components/GraphicGeneral";

export function Reports() {
  const [category, setCategory] = useState("General");

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory);
  };

  return (
    <>
      <main className="main">
        <section className="section">
          <div className="reports__container grid-container container">
            <div className="reports_contMenu">
              <div className="reports__titlButtons">
                <label>REPORTES</label>
              </div>
              <div className="reports__contButtons">
                <button
                  className={`reports__button ${category === "General" && "selected"}`}
                  onClick={() => handleCategoryChange("General")}
                >
                  <img
                    className="reports__icon"
                    src="https://cdn-icons-png.flaticon.com/512/1718/1718474.png"
                    width="25px"
                    height="25px"
                  />
                  REPORTE GENERAL
                </button>
              </div>
              <div className="reports__contButtons">
                <button
                  className={`reports__button ${category === "Ventas" && "selected"}`}
                  onClick={() => handleCategoryChange("Ventas")}
                >
                  <img
                    className="reports__icon"
                    src="https://cdn-icons-png.flaticon.com/512/994/994649.png"
                    width="25px"
                    height="25px"
                  />
                  REPORTE VENTAS
                </button>
              </div>
              <div className="reports__contButtons">
                <button
                  className={`reports__button ${category === "Clientes" && "selected"}`}
                  onClick={() => handleCategoryChange("Clientes")}
                >
                  <img
                    className="reports__icon"
                    src="https://cdn-icons-png.flaticon.com/512/3201/3201521.png"
                    width="25px"
                    height="25px"
                  />
                  REPORTE CLIENTES
                </button>
              </div>
              <div className="reports__contButtons">
                <button
                  className={`reports__button ${category === "Productos" && "selected"}`}
                  onClick={() => handleCategoryChange("Productos")}
                >
                  <img
                    className="reports__icon"
                    src="https://cdn-icons-png.flaticon.com/512/2203/2203183.png"
                    width="25px"
                    height="25px"
                  />
                  REPORTE PRODUCTOS
                </button>
              </div>
            </div>
            <div className="reports__contGraphics">
              {category === "General" && (
                <div>
                  <label className="reports__title">REPORTE GENERAL</label>
                  <GraphicGeneral />
                </div>
              )}
              {category === "Ventas" && (
                <div>
                  <label className="reports__title">REPORTE DE VENTAS</label>
                  <GraphicSells />
                </div>
              )}
              {category === "Clientes" && (
                <div>
                  <label className="reports__title">REPORTE DE CLIENTES</label>
                  <GraphicCustomers />
                </div>
              )}
              {category === "Productos" && (
                <div>
                  <label className="reports__title">REPORTE DE PRODUCTOS</label>
                  <GraphicProducts />
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
