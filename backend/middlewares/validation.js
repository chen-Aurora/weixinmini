const validateMedicineRequest = (req, res, next) => {
  const { medicineName } = req.body;

  if (!medicineName) {
    return res.status(400).json({
      code: 400,
      message: '请输入药品名称',
      data: null,
    });
  }

  if (typeof medicineName !== 'string' || medicineName.trim().length === 0) {
    return res.status(400).json({
      code: 400,
      message: '药品名称格式不正确',
      data: null,
    });
  }

  if (medicineName.length > 100) {
    return res.status(400).json({
      code: 400,
      message: '药品名称过长',
      data: null,
    });
  }

  next();
};

module.exports = { validateMedicineRequest };
