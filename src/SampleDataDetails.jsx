const SampleDataDetails=(props)=>{  //Props - paramater
  const {textName,description}=props; // D-Structuring
  return(
    <li>
      <div>
          <h3>{textName}</h3>
      </div>
      <p>{description}</p>
    </li>
  );
}

export default SampleDataDetails;