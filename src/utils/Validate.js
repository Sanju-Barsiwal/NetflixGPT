

const Validate = (email, password, fullName) => {
  const emailValidate = /^[a-zA-Z0-9_.+\-]+[\x40][a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/.test(email);
  const passwordValidate = /^(?=\S*[a-z])(?=\S*[A-Z])(?=\S*\d)(?=\S*[^\w\s])\S{8,}$/.test(password);
  const fullNameValidate = /^[A-Za-z\s.'-]+$/.test(fullName);

  if(!emailValidate) return "Email ID is not valid";
  if(!passwordValidate) return "Password is not valid";
  if(!fullNameValidate) return "Name is not valid";
 
  return null;
}

export default Validate
