const formatResponse = (code, message, data) => {
  return {
    code,
    message,
    data,
  };
};

module.exports = { formatResponse };
