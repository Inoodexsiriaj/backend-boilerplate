const express = require("express");
const passport = require("passport");
const swaggerUi = require("swagger-ui-express");
const swaggerDocs = require("./config/swagger");
const connectDB = require("./config/database");
const { errorMiddleware } = require("./middleware/errorHandler");
const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postRoutes");
const userRoutes = require("./routes/userRoutes");
require("dotenv").config();
require("./config/passport");

const app = express();
app.use(express.json());
app.use(passport.initialize());
// Swagger UI
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));
connectDB();

app.use("/auth", authRoutes);
app.use("/posts", postRoutes);
app.use("/users", userRoutes);

app.use(errorMiddleware);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
