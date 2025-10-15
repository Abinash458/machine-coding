import React, { useState } from "react";
import { Profile } from "./components/Profile";
import { Interested } from "./components/Interested";
import { Settings } from "./components/Settings";

const TabForm = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [data, setData] = useState({
    name: "Abinash",
    age: 28,
    email: "abinash@gmail.com",
    interested: ["coding", "JavaScript"],
    theme: "dark",
  });
  const [errors, setErrors] = useState({});

  const tabs = [
    {
      id: 1,
      name: "Profile",
      component: Profile,
      validate: () => {
        const err = {};
        if (!data.name && data.name.length < 3) {
          err.name = "Name is not valid!";
        }
        if (!data.age && data.age < 18) {
          err.age = "Age is not valid!";
        }
        if (!data.email && data.email.length < 3) {
          err.email = "Email is not valid!";
        }

        setErrors(err);

        return err.name || err.age || err.email ? false : true;
      },
    },
    {
      id: 2,
      name: "Interested",
      component: Interested,
      validate: () => {
        const err = {};
        if (data.interested.length === 0) {
          err.interested = "Select atleat 1 interests!";
        }

        setErrors(err);

        return err.interested ? false : true;
      },
    },
    {
      id: 3,
      name: "Settings",
      component: Settings,
      validate: () => {
        const err = {};
        setErrors(err);

        return err.theme ? false : true;
      },
    },
  ];

  const TabBodyComponent = tabs[activeTab].component;

  const handleNext = () => {
    if (tabs[activeTab].validate()) {
      setActiveTab((prevData) => prevData + 1);
    }
  };

  const handlePrev = () => {
    if (tabs[activeTab].validate()) {
      setActiveTab((prevData) => prevData - 1);
    }
  };

  const handleSubmit = () => {
    setActiveTab(0);
    alert("Success");
  };

  return (
    <div>
      <div className="tab-container">
        {tabs.map((tab, index) => (
          <div
            key={tab.id}
            className="tab-heading"
            onClick={() => tabs[activeTab].validate() && setActiveTab(index)}
          >
            {tab.name}
          </div>
        ))}
      </div>
      <div className="tab-body">
        <TabBodyComponent data={data} setData={setData} errors={errors} />
      </div>
      <div className="tab-footer">
        {activeTab > 0 && <button onClick={handlePrev}>Previous</button>}
        {activeTab < tabs.length - 1 && (
          <button onClick={handleNext}>Next</button>
        )}
        {activeTab === tabs.length - 1 && (
          <button onClick={handleSubmit}>Submit</button>
        )}
      </div>
    </div>
  );
};

export default TabForm;
