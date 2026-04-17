const UserRecord = require('../models/UserRecord');

exports.toggleFavorite = async (req, res) => {
  try {
    const { userId, recordId, isFavorite } = req.body;

    if (!userId || !recordId) {
      return res.status(400).json({
        code: 400,
        message: '缺少必要参数',
        data: null,
      });
    }

    const record = await UserRecord.findOne({ _id: recordId, userId });

    if (!record) {
      return res.status(404).json({
        code: 404,
        message: '记录未找到',
        data: null,
      });
    }

    record.isFavorite = isFavorite !== undefined ? isFavorite : !record.isFavorite;
    await record.save();

    res.json({
      code: 200,
      message: record.isFavorite ? '收藏成功' : '取消收藏成功',
      data: { record },
    });
  } catch (error) {
    console.error('收藏操作错误:', error.message);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误',
      data: null,
    });
  }
};

exports.getFavorites = async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({
        code: 400,
        message: '缺少用户ID',
        data: null,
      });
    }

    const favorites = await UserRecord.find({ userId, isFavorite: true })
      .sort({ queryTime: -1 })
      .lean();

    res.json({
      code: 200,
      message: '成功',
      data: { favorites },
    });
  } catch (error) {
    console.error('获取收藏列表错误:', error.message);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误',
      data: null,
    });
  }
};
