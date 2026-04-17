const UserRecord = require('../models/UserRecord');

exports.getHistory = async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({
        code: 400,
        message: '缺少用户ID',
        data: null,
      });
    }

    const records = await UserRecord.find({ userId })
      .sort({ queryTime: -1 })
      .limit(50)
      .lean();

    res.json({
      code: 200,
      message: '成功',
      data: { records },
    });
  } catch (error) {
    console.error('获取历史记录错误:', error.message);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误',
      data: null,
    });
  }
};

exports.deleteHistory = async (req, res) => {
  try {
    const { userId, recordId } = req.body;

    if (!userId || !recordId) {
      return res.status(400).json({
        code: 400,
        message: '缺少必要参数',
        data: null,
      });
    }

    await UserRecord.deleteOne({ _id: recordId, userId });

    res.json({
      code: 200,
      message: '删除成功',
      data: null,
    });
  } catch (error) {
    console.error('删除历史记录错误:', error.message);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误',
      data: null,
    });
  }
};

exports.clearHistory = async (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({
        code: 400,
        message: '缺少用户ID',
        data: null,
      });
    }

    await UserRecord.deleteMany({ userId });

    res.json({
      code: 200,
      message: '清空成功',
      data: null,
    });
  } catch (error) {
    console.error('清空历史记录错误:', error.message);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误',
      data: null,
    });
  }
};
