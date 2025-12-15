import { useState } from "react";
import model from "../heart_model.json";

export default function HeartPredictor() {
    const [form, setForm] = useState({
        age: 50,
        sex: 1,
        cp: 0,
        trestbps: 120,
        chol: 200,
        thalach: 150,
        exang: 0,
        oldpeak: 1.0,
    });

    const [result, setResult] = useState(null);

    const sigmoid = (z) => 1 / (1 + Math.exp(-z));

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: Number(e.target.value) });
    };

    const predict = () => {
        // Order MUST match training
        const input = [
            form.age,
            form.sex,
            form.cp,
            form.trestbps,
            form.chol,
            0, // fbs default
            0, // restecg default
            form.thalach,
            form.exang,
            form.oldpeak,
            1, // slope default
            0, // ca default
            0, // thal default
        ];

        // Scale input
        const scaled = input.map(
            (v, i) => (v - model.scaler.mean[i]) / model.scaler.scale[i]
        );

        // Linear combination
        let z = model.model.intercept;
        scaled.forEach((v, i) => {
            z += v * model.model.coefficients[i];
        });

        const prob = sigmoid(z);
        setResult(prob);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-100 flex items-center justify-center p-6">
            <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-xl">
                <h1 className="text-2xl font-bold text-center text-red-600 mb-6">
                    ❤️ Heart Disease Predictor
                </h1>

                <div className="grid grid-cols-2 gap-4">
                    <Input label="Age" name="age" value={form.age} onChange={handleChange} />
                    <Select label="Sex" name="sex" value={form.sex} onChange={handleChange}
                        options={[
                            { label: "Male", value: 1 },
                            { label: "Female", value: 0 },
                        ]}
                    />
                    <Select label="Chest Pain" name="cp" value={form.cp} onChange={handleChange}
                        options={[
                            { label: "Typical", value: 0 },
                            { label: "Atypical", value: 1 },
                            { label: "Non-anginal", value: 2 },
                            { label: "Asymptomatic", value: 3 },
                        ]}
                    />
                    <Input label="Resting BP" name="trestbps" value={form.trestbps} onChange={handleChange} />
                    <Input label="Cholesterol" name="chol" value={form.chol} onChange={handleChange} />
                    <Input label="Max Heart Rate" name="thalach" value={form.thalach} onChange={handleChange} />
                    <Select label="Exercise Angina" name="exang" value={form.exang} onChange={handleChange}
                        options={[
                            { label: "No", value: 0 },
                            { label: "Yes", value: 1 },
                        ]}
                    />
                    <Input label="ST Depression" name="oldpeak" value={form.oldpeak} onChange={handleChange} step="0.1" />
                </div>

                <button
                    onClick={predict}
                    className="mt-6 w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold transition"
                >
                    Predict Risk
                </button>

                {result !== null && (
                    <div
                        className={`mt-6 p-4 rounded-xl text-center text-white ${result > 0.5 ? "bg-red-600" : "bg-green-600"
                            }`}
                    >
                        <h2 className="text-xl font-bold">
                            {result > 0.5 ? "HIGH RISK ⚠️" : "Low Risk ✅"}
                        </h2>
                        <p className="mt-1">Probability: {(result * 100).toFixed(1)}%</p>
                    </div>
                )}
            </div>
        </div>
    );
}

// Reusable Components
const Input = ({ label, ...props }) => (
    <div>
        <label className="text-sm font-medium text-gray-600">{label}</label>
        <input
            {...props}
            type="number"
            className="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-red-400 outline-none"
        />
    </div>
);

const Select = ({ label, options, ...props }) => (
    <div>
        <label className="text-sm font-medium text-gray-600">{label}</label>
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
