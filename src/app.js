import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import ApiError from "./utils/ApiError.js";
import errorHandler from "./middleware/error.middleware.js";
import ApiResponse from "./utils/apiResponse.js";
const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/", (req, res) => {
    return res.status(200).json(
        new ApiResponse(
            200,
            "SubFlow API is running 🚀"
        )
    );
});
app.use((req, res, next) => {
    next(
        new ApiError(
            404,
            `Route ${req.originalUrl} not found`
        )
    );
});
app.use(errorHandler);
export default app;
