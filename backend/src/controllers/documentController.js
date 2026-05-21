const { Document } = require('../models');

exports.createDocument = async (req, res) => {
  try {
    const { projectId, title, type, url } = req.body;
    
    const document = await Document.create({
      projectId,
      title,
      type: type || 'other',
      url,
      addedBy: req.dbUser.id
    });

    res.status(201).json({ success: true, document });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getDocumentsByProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const documents = await Document.findAll({
      where: { projectId },
      order: [['createdAt', 'DESC']]
    });
      
    res.status(200).json({ success: true, documents });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
