import { useState } from "react";

export default function App() {
  const PRICE = 399;

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    contact: "",
    color: "",
    size: "",
    quantity: 1,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (
      !formData.name ||
      !formData.address ||
      !formData.contact ||
      !formData.color ||
      !formData.size
    ) {
      alert("Please complete all fields.");
      return;
    }

    setSubmitted(true);
  };

  const total = formData.quantity * PRICE;

  return (
    <div
      style={{
        backgroundColor: "#f4f0ea",
        minHeight: "100vh",
        fontFamily: "Arial",
        color: "black",
      }}
    >
      {/* HERO */}
      <div
        style={{
          textAlign: "center",
          padding: "80px 20px",
        }}
      >
        <div
          style={{
            width: "150px",
            height: "150px",
            backgroundColor: "black",
            color: "white",
            borderRadius: "50%",
            margin: "auto",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontSize: "60px",
            fontWeight: "bold",
          }}
        >
          PW
        </div>

        <h1
          style={{
            fontSize: "60px",
            letterSpacing: "8px",
            marginTop: "30px",
          }}
        >
          PURPOSE WEAR
        </h1>

        <p
          style={{
            color: "gray",
            fontSize: "20px",
          }}
        >
          Faith • Vision • Purpose
        </p>
      </div>

      {/* PRODUCTS */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "30px",
          padding: "20px",
        }}
      >
        {/* BLACK */}
        <div
          style={{
            backgroundColor: "black",
            color: "white",
            padding: "25px",
            borderRadius: "25px",
          }}
        >
          <div
            style={{
              height: "300px",
              backgroundColor: "white",
              color: "black",
              borderRadius: "20px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "35px",
              fontWeight: "bold",
            }}
          >
            BLACK TEE
          </div>

          <h2 style={{ marginTop: "20px" }}>PURPOSE TEE — BLACK</h2>

          <p style={{ color: "#ccc" }}>
            Premium boxy crop shirt built with purpose.
          </p>

          <h1>₱399</h1>
        </div>

        {/* WHITE */}
        <div
          style={{
            backgroundColor: "white",
            color: "black",
            padding: "25px",
            borderRadius: "25px",
            boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{
              height: "300px",
              backgroundColor: "black",
              color: "white",
              borderRadius: "20px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "35px",
              fontWeight: "bold",
            }}
          >
            WHITE TEE
          </div>

          <h2 style={{ marginTop: "20px" }}>PURPOSE TEE — WHITE</h2>

          <p>Minimalist clean design with powerful meaning.</p>

          <h1>₱399</h1>
        </div>
      </div>

      {/* HOW TO ORDER */}
      <div style={cardContainer}>
        <h2 style={{ fontSize: "35px" }}>HOW TO ORDER</h2>

        <p>1. Fill up the order form.</p>
        <p>2. Submit your order.</p>
        <p>3. Screenshot your order summary.</p>
        <p>4. Send the screenshot via PM.</p>
        <p>5. GCash payment only.</p>

        <div
          style={{
            backgroundColor: "black",
            color: "white",
            padding: "20px",
            borderRadius: "15px",
            marginTop: "20px",
          }}
        >
          <h3>GCash: 0905-177-6165</h3>

          <p>Evelyn Cabatian</p>
        </div>
      </div>

      {/* ORDER FORM */}
      <div style={cardContainer}>
        <h2
          style={{
            textAlign: "center",
            fontSize: "40px",
          }}
        >
          ORDER FORM
        </h2>

        <input
          placeholder="Full Name"
          style={inputStyle}
          value={formData.name}
          onChange={(e) =>
            setFormData({
              ...formData,
              name: e.target.value,
            })
          }
        />

        <input
          placeholder="Complete Address"
          style={inputStyle}
          value={formData.address}
          onChange={(e) =>
            setFormData({
              ...formData,
              address: e.target.value,
            })
          }
        />

        <input
          placeholder="Contact Number"
          style={inputStyle}
          value={formData.contact}
          onChange={(e) =>
            setFormData({
              ...formData,
              contact: e.target.value,
            })
          }
        />

        {/* COLOR */}
        <select
          style={inputStyle}
          value={formData.color}
          onChange={(e) =>
            setFormData({
              ...formData,
              color: e.target.value,
            })
          }
        >
          <option value="">Select Color</option>

          <option value="Black">Black</option>

          <option value="White">White</option>
        </select>

        {/* SIZE */}
        <select
          style={inputStyle}
          value={formData.size}
          onChange={(e) =>
            setFormData({
              ...formData,
              size: e.target.value,
            })
          }
        >
          <option value="">Select Size</option>

          <option value="M">M</option>

          <option value="L">L</option>

          <option value="XL">XL</option>
        </select>

        {/* QUANTITY */}
        <input
          type="number"
          min="1"
          style={inputStyle}
          value={formData.quantity}
          onChange={(e) =>
            setFormData({
              ...formData,
              quantity: Number(e.target.value),
            })
          }
        />

        {/* TOTAL */}
        <div
          style={{
            backgroundColor: "black",
            color: "white",
            padding: "20px",
            borderRadius: "15px",
            marginTop: "20px",
            textAlign: "center",
            fontSize: "25px",
            fontWeight: "bold",
          }}
        >
          Total: ₱{total}
        </div>

        {/* BUTTON */}
        <button
          onClick={handleSubmit}
          style={{
            width: "100%",
            padding: "18px",
            marginTop: "20px",
            backgroundColor: "black",
            color: "white",
            border: "none",
            borderRadius: "15px",
            fontSize: "18px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          SUBMIT ORDER
        </button>

        {/* ORDER SUMMARY */}
        {submitted && (
          <div
            style={{
              marginTop: "30px",
              backgroundColor: "#e8ffe8",
              padding: "25px",
              borderRadius: "20px",
              border: "2px solid #8fd18f",
            }}
          >
            <h2>ORDER SUMMARY</h2>

            <p>
              <b>Name:</b> {formData.name}
            </p>

            <p>
              <b>Address:</b> {formData.address}
            </p>

            <p>
              <b>Contact:</b> {formData.contact}
            </p>

            <p>
              <b>Color:</b> {formData.color}
            </p>

            <p>
              <b>Size:</b> {formData.size}
            </p>

            <p>
              <b>Quantity:</b> {formData.quantity}
            </p>

            <h2>Total: ₱{total}</h2>
          </div>
        )}
      </div>

      {/* FOOTER */}
      <footer
        style={{
          backgroundColor: "black",
          color: "white",
          textAlign: "center",
          padding: "50px",
          marginTop: "80px",
        }}
      >
        <h2>PURPOSE WEAR</h2>

        <p style={{ color: "#999" }}>Built with faith, vision, and purpose.</p>

        <p>@purposewear</p>
      </footer>
    </div>
  );
}

const cardContainer = {
  maxWidth: "1000px",
  margin: "40px auto",
  backgroundColor: "white",
  padding: "35px",
  borderRadius: "25px",
  boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
};

const inputStyle = {
  width: "100%",
  padding: "15px",
  marginTop: "15px",
  borderRadius: "10px",
  border: "1px solid #ccc",
  fontSize: "16px",
  boxSizing: "border-box",
};
