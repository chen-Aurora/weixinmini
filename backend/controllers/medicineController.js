const Medicine = require('../models/Medicine');
const UserRecord = require('../models/UserRecord');
const { analyzeMedicine } = require('../services/aiService');
const { getRedisClient } = require('../config/redis');
const config = require('../config/config');

const convertToString = (value) => {
  if (Array.isArray(value)) {
    return value.join('；');
  }
  return typeof value === 'string' ? value : '';
};

exports.analyzeMedicine = async (req, res) => {
  try {
    const { medicineName, userId } = req.body;

    if (!medicineName) {
      return res.status(400).json({
        code: 400,
        message: '请输入药品名称',
        data: null,
      });
    }

    const redisClient = getRedisClient();
    let medicineInfo = null;

    if (redisClient) {
      try {
        const cachedData = await redisClient.get(`medicine:${medicineName}`);
        if (cachedData) {
          medicineInfo = JSON.parse(cachedData);
        }
      } catch (cacheError) {
        console.error('Redis缓存读取失败:', cacheError.message);
      }
    }

    if (!medicineInfo) {
      let medicine = await Medicine.findOne({ name: medicineName });

      if (!medicine) {
        medicineInfo = await analyzeMedicine(medicineName);

        medicine = new Medicine({
          name: medicineInfo.name || medicineName,
          purpose: convertToString(medicineInfo.purpose),
          dosage: convertToString(medicineInfo.dosage),
          sideEffects: convertToString(medicineInfo.sideEffects),
          搭配建议: convertToString(medicineInfo['搭配建议']),
          contraindications: convertToString(medicineInfo.contraindications),
        });

        await medicine.save();
      } else {
        medicineInfo = medicine;
      }

      if (redisClient) {
        try {
          await redisClient.setEx(
            `medicine:${medicineName}`,
            config.cacheExpireTime,
            JSON.stringify(medicineInfo)
          );
        } catch (cacheError) {
          console.error('Redis缓存写入失败:', cacheError.message);
        }
      }
    }

    if (userId) {
      const record = new UserRecord({
        userId,
        medicineId: medicineInfo._id,
        medicineName: medicineInfo.name,
      });
      await record.save();
    }

    res.json({
      code: 200,
      message: '成功',
      data: { medicine: medicineInfo },
    });
  } catch (error) {
    console.error('药品分析错误:', error.message);
    res.status(500).json({
      code: 500,
      message: error.message || '服务器内部错误',
      data: null,
    });
  }
};
