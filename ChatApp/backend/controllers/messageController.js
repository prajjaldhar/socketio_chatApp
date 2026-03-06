let messages = [];

exports.getMessages = (req, res) => {
  res.json({
    success: true,
    data: messages,
  });
};

exports.createMessage = (req, res) => {
  const { message } = req.body;

  const newMessage = {
    id: Date.now(),
    date: new Date().toISOString().split("T")[0],
    time: new Date().toLocaleString().split(",")[1].trim(),
    message,
  };

  messages.push(newMessage);

  res.json({
    success: true,
    data: newMessage,
  });
};
