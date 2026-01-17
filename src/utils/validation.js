export const isEmpty = (value) => {
  return value === null || value === undefined || value === "";
};

export const hasRequiredFields = (data, requiredFields = []) => {
  return requiredFields.every(
    (field) => !isEmpty(data[field])
  );
};
