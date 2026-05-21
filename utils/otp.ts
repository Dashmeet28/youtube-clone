export const sendOTP = (state: string) => {

  const southStates = [
    "Tamil Nadu",
    "Kerala",
    "Karnataka",
    "Andhra Pradesh",
    "Telangana",
  ];

  if (southStates.includes(state)) {
    alert("OTP sent to Email");
  } else {
    alert("OTP sent to Mobile");
  }
};