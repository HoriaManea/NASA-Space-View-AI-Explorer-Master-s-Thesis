import React from "react";

function FormField() {
  return (
    <div className="flex justify-center">
      {/* <label htmlFor={name}>{label}</label> */}

      <label htmlFor="">email</label>

      <input
        className="max-w-xs text-center"
        type="text"
        placeholder="Type Email Here"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
    </div>
  );
}

export default FormField;
