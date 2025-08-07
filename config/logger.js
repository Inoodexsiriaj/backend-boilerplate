const winston = require("winston");
const DailyRotateFile = require("winston-daily-rotate-file");
const path = require("path");

const logDir = path.join(__dirname, "../logs"); // logs/ ফোল্ডারে লগ সংরক্ষণ

const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    winston.format.json()
  ),
  transports: [
    // এরর লগ
    new DailyRotateFile({
      filename: path.join(logDir, "error-%DATE%.log"),
      datePattern: "YYYY-MM-DD",
      level: "error",
      maxSize: "20m", // প্রতি ফাইলের সর্বোচ্চ সাইজ
      maxFiles: "30d", // ৩০ দিনের লগ রাখবে
      zippedArchive: true, // পুরানো ফাইল কম্প্রেস করবে
    }),
    // সব লগ
    new DailyRotateFile({
      filename: path.join(logDir, "combined-%DATE%.log"),
      datePattern: "YYYY-MM-DD",
      maxSize: "20m",
      maxFiles: "30d",
      zippedArchive: true,
    }),
    // কনসোল আউটপুট
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      ),
    }),
  ],
});

// লগ ফোল্ডার তৈরি নিশ্চিত করা
const fs = require("fs");
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}

module.exports = logger;
