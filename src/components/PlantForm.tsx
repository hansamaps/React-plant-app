// src/components/PlantForm.tsx
import React from "react";
import { type Plant } from "../types";

interface Props {
  plant?: Plant | null;
}

const PlantForm: React.FC<Props> = ({ plant }) => {
  return (
    <form>
      <div className="mb-3">
        <label className="form-label">Plant Name</label>
        <input className="form-control" value={plant?.name ?? ""} disabled />
      </div>

      <div className="mb-3">
        <label className="form-label">Scientific Name</label>
        <input className="form-control" value={plant?.scientific ?? ""} disabled />
      </div>

      <div className="mb-3 row">
        <div className="col">
          <label className="form-label">Difficulty</label>
          <select className="form-select" value={plant?.difficulty ?? ""} disabled>
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
        </div>
        <div className="col">
          <label className="form-label">Light</label>
          <select className="form-select" value={plant?.light ?? ""} disabled>
            <option>Low</option>
            <option>Medium</option>
            <option>Bright</option>
          </select>
        </div>
        <div className="col">
          <label className="form-label">Water</label>
          <select className="form-select" value={plant?.water ?? ""} disabled>
            <option>Low</option>
            <option>Moderate</option>
            <option>Frequent</option>
          </select>
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">Description</label>
        <textarea className="form-control" value={plant?.description ?? ""} rows={3} disabled />
      </div>

      <div className="d-flex gap-2">
        <button type="button" className="btn btn-primary" disabled>Add Plant</button>
        <button type="button" className="btn btn-secondary" disabled>Clear</button>
      </div>
    </form>
  );
};

export default PlantForm;
