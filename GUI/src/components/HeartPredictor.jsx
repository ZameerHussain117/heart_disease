import { useState } from "react";
import model from "../heart_model.json";

export default function HeartPredictor() {
  const [form, setForm] = useState({
    age: 50,
    sex: 1,
    cp: 0,
    trestbps: 120,
    chol: 200,
    fbs: 0,
    restecg: 0,
    thalach: 150,
    exang: 0,
    oldpeak: 1.0,
    slope: 1,
    ca: 0,
    thal: 0,
  });

  const [result, setResult] = useState(null);

  const sigmoid = (z) => 1 / (1 + Math.exp(-z));

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: Number(e.target.value) });
  };

  const predict = () => {
    // 🔒 EXACT SAME ORDER AS TRAINING
    const input = [
      form.age,
      form.sex,
      form.cp,
      form.trestbps,
      form.chol,
      form.fbs,
      form.restecg,
      form.thalach,
      form.exang,
      form.oldpeak,
      form.slope,
      form.ca,
      form.thal,
    ];

    // Scaling
    const scaled = input.map(
      (v, i) => (v - model.scaler.mean[i]) / model.scaler.scale[i]
    );

    // Logistic Regression
    let z = model.model.intercept;
    scaled.forEach((v, i) => {
      z += v * model.model.coefficients[i];
    });

    setResult(sigmoid(z));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-red-100 p-6 flex justify-center">
      <div className="bg-white max-w-3xl w-full p-8 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold text-center text-red-600 mb-6">
          ❤️ Heart Disease Prediction System
        </h1>

        <div className="grid grid-cols-2 gap-4">
          <Input label="Age (years)" name="age" min="25" max="80" value={form.age} onChange={handleChange} />
          <Select label="Sex" name="sex" value={form.sex} onChange={handleChange}
            options={[{ label: "Male", value: 1 }, { label: "Female", value: 0 }]}
          />
          <Select label="Chest Pain Type" name="cp" value={form.cp} onChange={handleChange}
            options={[
              { label: "Typical Angina", value: 0 },
              { label: "Atypical Angina", value: 1 },
              { label: "Non-anginal", value: 2 },
              { label: "Asymptomatic", value: 3 },
            ]}
          />
          <Input label="Resting BP (mm Hg)" name="trestbps" min="90" max="200" value={form.trestbps} onChange={handleChange} />
          <Input label="Cholesterol (mg/dl)" name="chol" min="100" max="400" value={form.chol} onChange={handleChange} />
          <Select label="Fasting Blood Sugar > 120" name="fbs" value={form.fbs} onChange={handleChange}
            options={[{ label: "False", value: 0 }, { label: "True", value: 1 }]}
          />
          <Select label="Rest ECG" name="restecg" value={form.restecg} onChange={handleChange}
            options={[
              { label: "Normal", value: 0 },
              { label: "ST-T Abnormality", value: 1 },
              { label: "LV Hypertrophy", value: 2 },
            ]}
          />
          <Input label="Max Heart Rate" name="thalach" min="60" max="220" value={form.thalach} onChange={handleChange} />
          <Select label="Exercise Induced Angina" name="exang" value={form.exang} onChange={handleChange}
            options={[{ label: "No", value: 0 }, { label: "Yes", value: 1 }]}
          />
          <Input label="ST Depression (oldpeak)" name="oldpeak" step="0.1" min="0" max="6" value={form.oldpeak} onChange={handleChange} />
          <Select label="Slope of ST Segment" name="slope" value={form.slope} onChange={handleChange}
            options={[
              { label: "Upsloping", value: 0 },
              { label: "Flat", value: 1 },
              { label: "Downsloping", value: 2 },
            ]}
          />
          <Input label="Major Vessels (0–3)" name="ca" min="0" max="3" value={form.ca} onChange={handleChange} />
          <Select label="Thalassemia" name="thal" value={form.thal} onChange={handleChange}
            options={[
              { label: "Normal", value: 0 },
              { label: "Fixed Defect", value: 1 },
              { label: "Reversible Defect", value: 2 },
            ]}
          />
        </div>

        {/* Predict Button */}
        <button
          onClick={predict}
          className={`mt-6 w-full py-3 rounded-xl font-semibold text-white transition-all
            ${
              result === null
                ? "bg-red-600 hover:bg-red-700"
                : result > 0.5
                ? "bg-red-600 hover:bg-red-700"
                : "bg-green-600 hover:bg-green-700"
            }`}
        >
          Predict
        </button>

        {/* Result */}
        {result !== null && (
          <div
            className={`mt-6 p-5 rounded-xl text-center text-white ${
              result > 0.5 ? "bg-red-600" : "bg-green-600"
            }`}
          >
            <h2 className="text-2xl font-bold">
              {result > 0.5 ? "HIGH RISK ⚠️" : "LOW RISK 🙂"}
            </h2>
            <p className="mt-1">Probability: {(result * 100).toFixed(2)}%</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------- Reusable Components ----------
const Input = ({ label, ...props }) => (
  <div>
    <label className="text-sm font-medium text-gray-700">{label}</label>
    <input
      type="number"
      {...props}
      className="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-red-400 outline-none"
    />
  </div>
);

const Select = ({ label, options, ...props }) => (
  <div>
    <label className="text-sm font-medium text-gray-700">{label}</label>
    <select
      {...props}
      className="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-red-400 outline-none"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  </div>
);

