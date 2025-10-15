export const Profile = ({ data, setData, errors }) => {
  const { name, age, email } = data;

  const handleChange = (e, name) => {
    setData((prevData) => ({
      ...prevData,
      [name]: e.target.value,
    }));
  };

  return (
    <div>
      <div>
        <label>Name: </label>
        <input
          type="text"
          value={name}
          onChange={(e) => handleChange(e, "name")}
        />
      </div>
      {errors.name && <span className="errors">{errors.name}</span>}
      <div>
        <label>Age: </label>
        <input
          type="number"
          value={age}
          onChange={(e) => handleChange(e, "age")}
        />
      </div>
      {errors.age && <span className="errors">{errors.age}</span>}
      <div>
        <label>Email: </label>
        <input
          type="email"
          value={email}
          onChange={(e) => handleChange(e, "email")}
        />
      </div>
      {errors.email && <span className="errors">{errors.email}</span>}
    </div>
  );
};
