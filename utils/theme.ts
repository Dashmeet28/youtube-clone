export const getThemeBasedOnLocation = () => {
  const hour = new Date().getHours();

  const southStates = [
    "Tamil Nadu",
    "Kerala",
    "Karnataka",
    "Andhra Pradesh",
    "Telangana",
  ];

  const userState = "Tamil Nadu";

  if (hour >= 10 && hour <= 12 && southStates.includes(userState)) {
    return "light";
  }

  return "dark";
};