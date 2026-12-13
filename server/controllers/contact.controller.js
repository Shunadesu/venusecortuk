const ContactMessage = require('../models/ContactMessage');
const SiteSettings = require('../models/SiteSettings');
const { sendContactNotification } = require('../lib/mailer');

const getChannels = async (req, res) => {
  try {
    const settings = await SiteSettings.findOne().select('contactChannels');
    res.json(settings?.contactChannels || []);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const submitMessage = async (req, res) => {
  try {
    const { name, email, subject, message, channel } = req.body;
    const newMessage = await ContactMessage.create({ name, email, subject, message, channel });

    // Send email notification to channel admin
    const settings = await SiteSettings.findOne().select('contactChannels');
    const channelConfig = settings?.contactChannels?.find((c) => c.channel === channel);
    if (channelConfig?.email) {
      sendContactNotification({
        channelEmail: channelConfig.email,
        channelName: channelConfig.channel || channel,
        clientName: name,
        clientEmail: email,
        subject: subject || '(No subject)',
        message: message,
      });
    }

    res.status(201).json({ message: 'Message received', id: newMessage._id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getChannels, submitMessage };
