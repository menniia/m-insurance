import React, { useEffect, useState } from "react";

import Stepper from "./stepper"
// import { useHistory } from 'react-router-dom';

const Getquote = () => {
  const [currency, setCurrency] = useState([]); // To store the fetched currency data
  const [selectedOption, setSelectedOption] = useState(""); // To store selected option value
  const [inputValue, setInputValue] = useState(""); // For the input field
  const [usageOptions, setUsageOptions] = useState([]); // Options for dropdown
  const [selectedUsage, setSelectedUsage] = useState(null);
  const [error, setError] = useState("");

  const handleGoBack = () => {
    window.history.back(); // Goes back to the previous page in the browser history
  };

 

  return (
    <Stepper />
  );
};

export default Getquote;
