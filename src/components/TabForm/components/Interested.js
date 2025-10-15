export const Interested = ({ data, setData, errors }) => {
  const { interested } = data;

  const handleChange = (e) => {
    setData((prevData) => ({
      ...prevData,
      interested: e.target.checked
        ? [...prevData.interested, e.target.name]
        : prevData.interested.filter((p) => p !== e.target.name),
    }));
  };

  return (
    <div>
      <div>
        <label>
          <input
            type="checkbox"
            checked={interested.includes("coding")}
            name="coding"
            onChange={handleChange}
          />
          Coding
        </label>
      </div>
      <div>
        <label>
          <input
            type="checkbox"
            checked={interested.includes("music")}
            name="music"
            onChange={handleChange}
          />
          Music
        </label>
      </div>
      <div>
        <label>
          <input
            type="checkbox"
            checked={interested.includes("JavaScript")}
            name="JavaScript"
            onChange={handleChange}
          />
          JavaScript
        </label>
      </div>
      {errors.interested && <span className="errors">{errors.interested}</span>}
    </div>
  );
};
